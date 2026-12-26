import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getCliArg(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith('--')) {
    return process.argv[idx + 1];
  }
  const prefix = `${flag}=`;
  const eqArg = process.argv.find((arg) => arg.startsWith(prefix));
  return eqArg ? eqArg.slice(prefix.length) : undefined;
}

const cliPort = Number(getCliArg('--port'));
const envPort = Number(process.env.PORT);
const PORT =
  Number.isFinite(cliPort) && cliPort > 0
    ? cliPort
    : Number.isFinite(envPort) && envPort > 0
      ? envPort
      : 3000;
const HOST = getCliArg('--host') || process.env.HOST || '0.0.0.0';
const isProduction = process.env.NODE_ENV === 'production';

// Shared server-side Gemini client
function getGeminiClient(apiVersion?: string): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    vertexai: false,
    ...(apiVersion ? { apiVersion } : {}),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// In-memory LRU WAV audio cache so repeated stretching cues respond in <2ms
const MAX_CACHE_ENTRIES = 220;
const ttsCache = new Map<string, Buffer>();

function cacheSet(key: string, value: Buffer) {
  if (ttsCache.has(key)) {
    ttsCache.delete(key);
  } else if (ttsCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, value);
}

type VoiceTone = 'calm' | 'soft' | 'energetic';

function resolveVoiceProfile(gender: string, tone: VoiceTone): {
  voiceName: string;
  style: string;
} {
  const isMale = gender === 'male';
  if (tone === 'soft') {
    return {
      voiceName: isMale ? 'Charon' : 'Zephyr',
      style:
        'Very gentle, soothing, meditative Turkish mobility and breathing coach. Speak softly, unhurriedly, with warm natural Turkish pronunciation and serene pauses.',
    };
  }
  if (tone === 'energetic') {
    return {
      voiceName: isMale ? 'Fenrir' : 'Kore',
      style:
        'Warm, encouraging, clear Turkish physiotherapist and stretching coach. Upbeat yet grounded tone, crisp natural Turkish articulation, motivating without rushing.',
    };
  }
  return {
    voiceName: isMale ? 'Charon' : 'Kore',
    style:
      'Calm, warm, attentive Turkish physiotherapist guiding a daily stretching session. Natural conversational warmth, steady relaxed pacing, clear Turkish diction.',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, ttsReady: Boolean(getGeminiClient()) });
  });

  // Zero-404 auto-discovery for drop-in 3D GLB rigs (public/assets/models) and 60fps videos (public/assets/videos)
  app.get('/api/character-media', (_req, res) => {
    const assetsRoot = isProduction
      ? path.resolve(__dirname, 'dist/assets')
      : path.resolve(__dirname, 'public/assets');
    const modelsDir = path.join(assetsRoot, 'models');
    const videosDir = path.join(assetsRoot, 'videos');

    const models: Record<string, { kind: 'model3d'; url: string }> = {};
    const sharedModels: Record<string, { kind: 'model3d'; url: string; isSharedRig: boolean }> = {};
    const videos: Record<
      string,
      {
        kind: 'video';
        webmUrl?: string;
        movUrl?: string;
        mp4Url?: string;
        chromaKey?: 'none' | 'white' | 'green';
      }
    > = {};

    try {
      if (fs.existsSync(modelsDir)) {
        for (const file of fs.readdirSync(modelsDir)) {
          const sharedMatch = /^(female|male)\.(glb|gltf)$/i.exec(file);
          if (sharedMatch) {
            const gender = sharedMatch[1].toLowerCase();
            if (!sharedModels[gender] || sharedMatch[2].toLowerCase() === 'glb') {
              sharedModels[gender] = {
                kind: 'model3d',
                url: `/assets/models/${file}`,
                isSharedRig: true,
              };
            }
            continue;
          }
          const poseMatch = /^(female|male)-([a-z0-9_]+)\.(glb|gltf)$/i.exec(file);
          if (poseMatch) {
            const key = `${poseMatch[1].toLowerCase()}:${poseMatch[2].toLowerCase()}`;
            if (!models[key] || poseMatch[3].toLowerCase() === 'glb') {
              models[key] = {
                kind: 'model3d',
                url: `/assets/models/${file}`,
              };
            }
          }
        }
      }
    } catch {
      // Ignore missing or unreadable models directory
    }

    try {
      if (fs.existsSync(videosDir)) {
        for (const file of fs.readdirSync(videosDir)) {
          const vidMatch =
            /^(female|male)-([a-z0-9_]+?)(?:__(white|green|none))?\.(webm|mov|mp4)$/i.exec(file);
          if (!vidMatch) continue;
          const key = `${vidMatch[1].toLowerCase()}:${vidMatch[2].toLowerCase()}`;
          const chromaHint = vidMatch[3]?.toLowerCase() as 'white' | 'green' | 'none' | undefined;
          const ext = vidMatch[4].toLowerCase();
          const url = `/assets/videos/${file}`;

          const entry = videos[key] ?? { kind: 'video' as const };
          if (ext === 'webm') entry.webmUrl = url;
          else if (ext === 'mov') entry.movUrl = url;
          else if (ext === 'mp4') entry.mp4Url = url;

          if (chromaHint) {
            entry.chromaKey = chromaHint;
          }
          videos[key] = entry;
        }
      }
    } catch {
      // Ignore missing or unreadable videos directory
    }

    res.setHeader('Cache-Control', 'no-cache');
    res.json({ models, sharedModels, videos });
  });

  app.post('/api/tts', async (req, res) => {
    try {
      const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      const gender = req.body?.gender === 'male' ? 'male' : 'female';
      const voiceTone: VoiceTone =
        req.body?.voiceTone === 'soft' || req.body?.voiceTone === 'energetic'
          ? req.body.voiceTone
          : 'calm';

      if (!rawText) {
        return res.status(400).json({ error: 'Metin boş olamaz.' });
      }

      const cleanText = rawText
        .replace(/·/g, ', ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 420);

      const { voiceName, style } = resolveVoiceProfile(gender, voiceTone);
      const cacheKey = `${voiceName}|${voiceTone}|${cleanText}`;

      const cached = ttsCache.get(cacheKey);
      if (cached) {
        // Refresh LRU position
        cacheSet(cacheKey, cached);
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        return res.status(200).send(cached);
      }

      const ai = getGeminiClient('v1beta');
      if (!ai) {
        return res.status(503).json({
          error: 'Stüdyo ses servisi yapılandırılmadı; yerel ses kullanılacak.',
        });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: cleanText,
                speechMetadata: {
                  style,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        return res.status(502).json({ error: 'Ses verisi üretilemedi.' });
      }

      const wavBuffer = Buffer.from(base64Audio, 'base64');
      cacheSet(cacheKey, wavBuffer);

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.status(200).send(wavBuffer);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Ses oluşturulurken bir hata oluştu.';
      const status =
        typeof (err as { status?: number })?.status === 'number'
          ? (err as { status: number }).status
          : 500;
      return res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  let viteInstance: Awaited<ReturnType<(typeof import('vite'))['createServer']>> | null = null;

  if (!isProduction) {
    // Serve public/assets directly from disk so new sprites never hit Vite's startup publicFiles cache
    app.use(
      '/assets',
      express.static(path.resolve(__dirname, 'public/assets'), {
        maxAge: '1h',
      })
    );

    const disableHmr = process.env.DISABLE_HMR === 'true';
    const viteReady = import('vite').then(({ createServer: createViteServer }) =>
      createViteServer({
        server: {
          middlewareMode: true,
          ...(disableHmr ? { hmr: false, ws: false, watch: null } : {}),
        },
        appType: 'spa',
      }).then((vite) => {
        viteInstance = vite;
        return vite;
      })
    );

    app.use(async (req, res, next) => {
      try {
        const vite = await viteReady;
        vite.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const httpServer = app.listen(PORT, HOST, () => {
    console.log(`Esne server listening on http://${HOST}:${PORT}`);
  });

  const shutdown = async () => {
    httpServer.close();
    if (viteInstance) {
      await viteInstance.close().catch(() => {});
    }
    process.exit(0);
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

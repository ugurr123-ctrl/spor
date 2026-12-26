/**
 * Global decoded image cache backed by `new Image()` + `img.decode()` plus
 * an LRU-capped GPU `ImageBitmap` tier for zero-stall 60/120Hz canvas blitting.
 * Retains strong references to preloaded HTMLImageElement instances so the
 * browser keeps decoded bitmaps warm in memory throughout stretching sessions,
 * preventing mid-movement flicker, pop-in, or layout shifts.
 */

const retainedImages = new Map<string, HTMLImageElement>();
const retainedBitmaps = new Map<string, ImageBitmap>();
const inflightBitmaps = new Map<string, Promise<void>>();
const settledUrls = new Set<string>();
const inflightPromises = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();

const MAX_BITMAP_CACHE = 128;
const MAX_UNPINNED_IMAGES = 96;
const pinnedUrls = new Map<string, number>();

function touchImage(url: string, img: HTMLImageElement): void {
  retainedImages.delete(url);
  retainedImages.set(url, img);
}

function evictDecodes(): void {
  let count = [...retainedImages.keys()].filter((url) => !pinnedUrls.has(url) && !inflightPromises.has(url)).length;
  for (const [url] of retainedImages) {
    if (count <= MAX_UNPINNED_IMAGES) break;
    if (pinnedUrls.has(url) || inflightPromises.has(url)) continue;
    retainedImages.delete(url);
    settledUrls.delete(url);
    count--;
    const bitmap = retainedBitmaps.get(url);
    if (bitmap) {
      retainedBitmaps.delete(url);
      window.setTimeout(() => { try { bitmap.close(); } catch {} }, 250);
    }
  }
}

export function pinImageUrls(urls: string[]): () => void {
  const unique = [...new Set(urls)];
  for (const url of unique) pinnedUrls.set(url, (pinnedUrls.get(url) ?? 0) + 1);
  let released = false;
  return () => {
    if (released) return;
    released = true;
    for (const url of unique) {
      const n = (pinnedUrls.get(url) ?? 1) - 1;
      if (n <= 0) pinnedUrls.delete(url); else pinnedUrls.set(url, n);
    }
    evictDecodes();
    evictExcessBitmaps();
  };
}
const SUPPORTS_IMAGE_BITMAP =
  typeof window !== 'undefined' && typeof window.createImageBitmap === 'function';

let notifyScheduled = false;

function scheduleNotify(): void {
  if (notifyScheduled || listeners.size === 0) return;
  notifyScheduled = true;
  const flush = () => {
    notifyScheduled = false;
    listeners.forEach((cb) => cb());
  };
  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(flush);
  } else {
    setTimeout(flush, 0);
  }
}

function touchBitmapLru(url: string, bitmap: ImageBitmap): void {
  retainedBitmaps.delete(url);
  retainedBitmaps.set(url, bitmap);
}

function evictExcessBitmaps(): void {
  while (retainedBitmaps.size > MAX_BITMAP_CACHE) {
    const oldestKey = [...retainedBitmaps.keys()].find((url) => !pinnedUrls.has(url));
    if (!oldestKey) break;
    const evicted = retainedBitmaps.get(oldestKey);
    retainedBitmaps.delete(oldestKey);
    if (evicted && typeof evicted.close === 'function') {
      // Defer close slightly so any in-flight GPU command buffer finishes safely
      window.setTimeout(() => {
        try {
          evicted.close();
        } catch {
          // Ignore already-closed bitmaps
        }
      }, 250);
    }
  }
}

function promoteImageToBitmap(url: string): Promise<void> {
  if (!SUPPORTS_IMAGE_BITMAP) return Promise.resolve();
  const existingBitmap = retainedBitmaps.get(url);
  if (existingBitmap) {
    touchBitmapLru(url, existingBitmap);
    return Promise.resolve();
  }
  const inflight = inflightBitmaps.get(url);
  if (inflight) return inflight;

  const img = retainedImages.get(url);
  if (!img || !img.complete || img.naturalWidth <= 0) {
    return Promise.resolve();
  }

  const p = window
    .createImageBitmap(img)
    .then((bitmap) => {
      if (!retainedImages.has(url)) { bitmap.close(); return; }
      touchBitmapLru(url, bitmap);
      evictExcessBitmaps();
    })
    .catch(() => {
      // Fall back transparently to HTMLImageElement if bitmap creation fails
    })
    .finally(() => {
      inflightBitmaps.delete(url);
    });

  inflightBitmaps.set(url, p);
  return p;
}

export function isImageUrlReady(url: string): boolean {
  return settledUrls.has(url);
}

export function getCachedImage(url: string): HTMLImageElement | undefined {
  const img = retainedImages.get(url);
  if (img) touchImage(url, img);
  return img;
}

/**
 * Returns a GPU-ready `ImageBitmap` when promoted, or the decoded
 * `HTMLImageElement` immediately while asynchronously promoting it to a bitmap
 * for subsequent animation frames.
 */
export function getCachedDrawable(
  url: string
): ImageBitmap | HTMLImageElement | undefined {
  const bitmap = retainedBitmaps.get(url);
  if (bitmap) {
    touchBitmapLru(url, bitmap);
    const img = retainedImages.get(url);
    if (img) touchImage(url, img);
    return bitmap;
  }
  const img = retainedImages.get(url);
  if (img && img.complete && img.naturalWidth > 0) {
    touchImage(url, img);
    void promoteImageToBitmap(url);
    return img;
  }
  return undefined;
}

export function areImageUrlsReady(urls: string[]): boolean {
  for (let i = 0; i < urls.length; i++) {
    if (!settledUrls.has(urls[i])) return false;
  }
  return true;
}

export function subscribeImageCache(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Preloads and decodes a single image URL using `new Image()`.
 * Deduplicates concurrent requests and resolves cleanly even on network error
 * so UI gates can never stall permanently.
 */
export function preloadImageUrl(url: string): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (settledUrls.has(url)) return Promise.resolve();

  const existing = inflightPromises.get(url);
  if (existing) return existing;

  const promise = new Promise<void>((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    retainedImages.set(url, img);

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      settledUrls.add(url);
      inflightPromises.delete(url);
      evictDecodes();
      scheduleNotify();
      resolve();
    };

    const handleLoaded = () => {
      if (typeof img.decode === 'function') {
        img
          .decode()
          .then(finish)
          .catch(finish);
      } else {
        finish();
      }
    };

    img.onload = handleLoaded;
    img.onerror = finish;
    img.src = url;

    if (img.complete && img.naturalWidth > 0) {
      handleLoaded();
    }
  });

  inflightPromises.set(url, promise);
  return promise;
}

/**
 * Preloads a batch of image URLs with bounded concurrency so background loading
 * never starves visible priority images or main-thread animations.
 */
export function preloadImageUrls(
  urls: string[],
  concurrency = 6,
  isCancelled?: () => boolean
): Promise<void> {
  if (typeof window === 'undefined' || urls.length === 0) {
    return Promise.resolve();
  }
  const pending = urls.filter((u) => !settledUrls.has(u));
  if (pending.length === 0) return Promise.resolve();

  let cursor = 0;
  const workerCount = Math.max(1, Math.min(concurrency, pending.length));

  const runWorker = async () => {
    while (cursor < pending.length) {
      if (isCancelled?.()) return;
      const url = pending[cursor++];
      await preloadImageUrl(url);
    }
  };

  return Promise.all(Array.from({ length: workerCount }, () => runWorker())).then(
    () => undefined
  );
}

/**
 * Ensures all active-sequence frames are preloaded AND promoted to GPU-resident
 * `ImageBitmap` instances for zero-stall 60/120Hz canvas compositing.
 */
export function warmImageBitmaps(
  urls: string[],
  concurrency = 8,
  isCancelled?: () => boolean
): Promise<void> {
  if (typeof window === 'undefined' || urls.length === 0) {
    return Promise.resolve();
  }

  let cursor = 0;
  const workerCount = Math.max(1, Math.min(concurrency, urls.length));

  const runWorker = async () => {
    while (cursor < urls.length) {
      if (isCancelled?.()) return;
      const url = urls[cursor++];
      await preloadImageUrl(url);
      if (isCancelled?.()) return;
      await promoteImageToBitmap(url);
    }
  };

  return Promise.all(Array.from({ length: workerCount }, () => runWorker())).then(
    () => undefined
  );
}

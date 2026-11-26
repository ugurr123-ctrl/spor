/**
 * Global decoded image cache backed by `new Image()` + `img.decode()`.
 * Retains strong references to preloaded HTMLImageElement instances so the
 * browser keeps decoded bitmaps warm in memory throughout stretching sessions,
 * preventing mid-movement flicker, pop-in, or layout shifts.
 */

const retainedImages = new Map<string, HTMLImageElement>();
const settledUrls = new Set<string>();
const inflightPromises = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();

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

export function isImageUrlReady(url: string): boolean {
  return settledUrls.has(url);
}

export function getCachedImage(url: string): HTMLImageElement | undefined {
  return retainedImages.get(url);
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

import assert from 'node:assert/strict';
import { reminderNotifications } from '../src/utils/reminders';
import { EXERCISES } from '../src/data/exercises';
import { isPoseVerifiedFor3D } from '../src/three/esneRigRetarget';

assert.equal(EXERCISES.length, 22);
assert.ok(EXERCISES.every(e => isPoseVerifiedFor3D(e.poseId)));
assert.deepEqual(reminderNotifications({enabled: true, days: ['Pzt','Paz','Pzt'], time: '08:30'}).map(x => [x.id,x.schedule?.on?.weekday,x.schedule?.on?.hour]), [[8302,2,8],[8301,1,8]]);
assert.equal(reminderNotifications({enabled:false, days:[], time:''}).length, 0);
assert.throws(() => reminderNotifications({enabled:true, days:[], time:'08:30'}));
assert.throws(() => reminderNotifications({enabled:true, days:['Pzt'], time:'30:30'}));

class MockImage {
  complete = false;
  naturalWidth = 512;
  decoding = '';
  onload?: () => void;
  onerror?: () => void;
  set src(_value: string) { this.complete = true; queueMicrotask(() => this.onload?.()); }
  async decode() {}
}
Object.assign(globalThis, {window: {setTimeout, requestAnimationFrame: (cb: () => void) => setTimeout(cb,0)}, Image: MockImage});
const cache = await import('../src/utils/imageCache');
const pinned = Array.from({length: 104}, (_, i) => 'pinned-'+i);
const release = cache.pinImageUrls(pinned);
await cache.preloadImageUrls(pinned,4);
await cache.preloadImageUrls(Array.from({length: 180}, (_,i)=>'idle-'+i),4);
assert.ok(pinned.every(url => cache.isImageUrlReady(url)));
assert.ok(!cache.isImageUrlReady('idle-0'));
assert.ok(cache.isImageUrlReady('idle-179'));
release();
assert.ok(!cache.isImageUrlReady('pinned-0'));
await cache.preloadImageUrl('pinned-0');
assert.ok(cache.isImageUrlReady('pinned-0'));
console.log('PASS: 22 pose mappings, 4 reminder checks, pinned/lru cache behavior');

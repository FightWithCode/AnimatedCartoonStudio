// Painted background plates (library/backgrounds/*.jpg) used as whole-scene backdrops. The image is preloaded by engine/loader.js
// (scene.images) and drawn in world pixels: origin = top-left of the plate, o.w x o.h = its size in the world.
import { defineProp, LIB } from '../../engine/registry.js';
defineProp('photo', (ctx, t, o) => { const im = LIB.images[o.src]; if (!im) throw new Error('background not loaded: ' + o.src); ctx.drawImage(im, 0, 0, o.w, o.h); });

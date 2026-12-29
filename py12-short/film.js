// How to build a complete Python program — detailed lesson (short). Content: shared/py12-topic.js, engine: shared/lesson.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makePy12 } from '../shared/py12-topic.js';
const K = makeKinetic(M);
window.FILM = kineticFilm(M, K, makePy12(M, K).cfg);

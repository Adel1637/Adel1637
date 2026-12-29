// How to handle errors without crashing — detailed lesson (short). Content: shared/py09-topic.js, engine: shared/lesson.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makePy09 } from '../shared/py09-topic.js';
const K = makeKinetic(M);
window.FILM = kineticFilm(M, K, makePy09(M, K).cfg);

// How to write your first Python program — detailed lesson (short). Content: shared/py01-topic.js, engine: shared/lesson.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makePy01 } from '../shared/py01-topic.js';
const K = makeKinetic(M);
window.FILM = kineticFilm(M, K, makePy01(M, K).cfg);

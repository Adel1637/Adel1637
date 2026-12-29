// How to use lists in Python — detailed lesson (short). Content: shared/py06-topic.js, engine: shared/lesson.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makePy06 } from '../shared/py06-topic.js';
const K = makeKinetic(M);
window.FILM = kineticFilm(M, K, makePy06(M, K).cfg);

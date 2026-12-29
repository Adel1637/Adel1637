// How to use variables in Python — detailed lesson (short). Content: shared/py02-topic.js, engine: shared/lesson.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makePy02 } from '../shared/py02-topic.js';
const K = makeKinetic(M);
window.FILM = kineticFilm(M, K, makePy02(M, K).cfg);

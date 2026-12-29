// How to save data to a file — detailed lesson (short). Content: shared/py10-topic.js, engine: shared/lesson.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makePy10 } from '../shared/py10-topic.js';
const K = makeKinetic(M);
window.FILM = kineticFilm(M, K, makePy10(M, K).cfg);

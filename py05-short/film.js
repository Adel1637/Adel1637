// How to repeat code without copying it — detailed lesson (short). Content: shared/py05-topic.js, engine: shared/lesson.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makePy05 } from '../shared/py05-topic.js';
const K = makeKinetic(M);
window.FILM = kineticFilm(M, K, makePy05(M, K).cfg);

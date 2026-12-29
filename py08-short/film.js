// How to write your own functions — detailed lesson (short). Content: shared/py08-topic.js, engine: shared/lesson.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makePy08 } from '../shared/py08-topic.js';
const K = makeKinetic(M);
window.FILM = kineticFilm(M, K, makePy08(M, K).cfg);

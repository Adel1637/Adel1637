// How to make your program decide — detailed lesson (short). Content: shared/py04-topic.js, engine: shared/lesson.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makePy04 } from '../shared/py04-topic.js';
const K = makeKinetic(M);
window.FILM = kineticFilm(M, K, makePy04(M, K).cfg);

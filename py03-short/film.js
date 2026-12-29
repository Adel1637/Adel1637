// How to ask the user a question in Python — detailed lesson (short). Content: shared/py03-topic.js, engine: shared/lesson.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makePy03 } from '../shared/py03-topic.js';
const K = makeKinetic(M);
window.FILM = kineticFilm(M, K, makePy03(M, K).cfg);

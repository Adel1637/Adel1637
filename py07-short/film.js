// How to use dictionaries in Python — detailed lesson (short). Content: shared/py07-topic.js, engine: shared/lesson.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makePy07 } from '../shared/py07-topic.js';
const K = makeKinetic(M);
window.FILM = kineticFilm(M, K, makePy07(M, K).cfg);

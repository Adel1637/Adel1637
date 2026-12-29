// How to learn Python from zero — teaser of the Python series (vertical). Content: shared/pyteaser-topic.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makePyTeaser } from '../shared/pyteaser-topic.js';
const K = makeKinetic(M);
window.FILM = kineticFilm(M, K, makePyTeaser(M, K).cfg);

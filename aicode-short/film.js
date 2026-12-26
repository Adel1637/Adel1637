// How to code with AI without getting lost — kinetic dark-software style (short). Content and vignettes: shared/aicode-topic.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeAicode, topicAicode } from '../shared/aicode-topic.js';
const K = makeKinetic(M), D = makeAicode(M, K);
window.FILM = kineticFilm(M, K, topicAicode(D, false));

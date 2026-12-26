// How to design a sign-up form the right way — kinetic dark-software style (short). Content and vignettes: shared/signup-topic.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeSignup, topicSignup } from '../shared/signup-topic.js';
const K = makeKinetic(M), D = makeSignup(M, K);
window.FILM = kineticFilm(M, K, topicSignup(D, false));

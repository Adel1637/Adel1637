// How to design a card the right way — kinetic dark style. Content: shared/cardhow-topic.js (checked online on 5 Dec 2026).
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeCardHow, cardHowTopic } from '../shared/cardhow-topic.js';
const K = makeKinetic(M), Q = makeCardHow(M, K);
kineticFilm(M, K, cardHowTopic(K, Q, false));

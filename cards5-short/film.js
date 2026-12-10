// The 5 best cards (5 card styles) — kinetic dark style. Content: shared/cards5-topic.js (checked online on 5 Dec 2026).
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeCards5, cards5Topic } from '../shared/cards5-topic.js';
const K = makeKinetic(M), Q = makeCards5(M, K);
kineticFilm(M, K, cards5Topic(K, Q, false));

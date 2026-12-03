// The 5 best buttons (5 button styles) — kinetic dark style. Content: shared/buttons5-topic.js (checked online on 3 Dec 2026).
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeButtons5, buttons5Topic } from '../shared/buttons5-topic.js';
const K = makeKinetic(M), Q = makeButtons5(M, K);
kineticFilm(M, K, buttons5Topic(K, Q, false));

// How to design a login page — kinetic dark style. Content: shared/login5-topic.js (checked online on 3 Dec 2026).
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeLogin5, login5Topic } from '../shared/login5-topic.js';
const K = makeKinetic(M), Q = makeLogin5(M, K);
kineticFilm(M, K, login5Topic(K, Q, false));

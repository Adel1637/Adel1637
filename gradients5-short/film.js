// The 5 best gradients in UI design — kinetic dark style. Content: shared/gradients5-topic.js (checked online on 3 Dec 2026).
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeGradients5, gradients5Topic } from '../shared/gradients5-topic.js';
const K = makeKinetic(M), Q = makeGradients5(M, K);
kineticFilm(M, K, gradients5Topic(K, Q, false));

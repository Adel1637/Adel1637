// How to pick a color combo — kinetic dark style. Content: shared/colors5-topic.js (checked online on 4 Dec 2026).
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeColors5, colors5Topic } from '../shared/colors5-topic.js';
const K = makeKinetic(M), Q = makeColors5(M, K);
kineticFilm(M, K, colors5Topic(K, Q, false));

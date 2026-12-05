// How to set up your beginner dev kit — kinetic dark style. Content: shared/devkit-topic.js (checked online on 5 Dec 2026).
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeDevkit, devkitTopic } from '../shared/devkit-topic.js';
const K = makeKinetic(M), Q = makeDevkit(M, K);
kineticFilm(M, K, devkitTopic(K, Q, false));

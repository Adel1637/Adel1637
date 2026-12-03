// The 5 best login page styles — kinetic dark style. Content: shared/loginstyles5-topic.js (checked online on 3 Dec 2026).
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeLoginStyles5, loginStyles5Topic } from '../shared/loginstyles5-topic.js';
const K = makeKinetic(M), Q = makeLoginStyles5(M, K);
kineticFilm(M, K, loginStyles5Topic(K, Q, false));

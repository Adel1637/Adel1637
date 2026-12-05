// How to start a website the right way — kinetic dark style. Content: shared/website-topic.js (checked online on 5 Dec 2026).
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeWebsite, websiteTopic } from '../shared/website-topic.js';
const K = makeKinetic(M), Q = makeWebsite(M, K);
kineticFilm(M, K, websiteTopic(K, Q, false));

// How to build your first portfolio website — kinetic dark style. Content: shared/portfolio-topic.js (checked online on 5 Dec 2026).
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makePortfolio, portfolioTopic } from '../shared/portfolio-topic.js';
const K = makeKinetic(M), Q = makePortfolio(M, K);
kineticFilm(M, K, portfolioTopic(K, Q, false));

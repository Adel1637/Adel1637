// How to learn to code for free: 6 sites, in order — kinetic dark-software style, fictional pages.
// Content: shared/devsites-topic.js (checked online on 23 Dec 2026).
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeSites, sitesTopic } from '../shared/devsites-topic.js';
const K = makeKinetic(M), D = makeSites(M, K);
const R = kineticFilm(M, K, sitesTopic(K, D, false));
window.TOTAL_BEATS = R.TOTAL;

// How to make your first app the right way — kinetic dark-software style, fictional plant-watering app.
// Content: shared/appfirst-topic.js (checked online on 13 Dec 2026).
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeApp, appTopic } from '../shared/appfirst-topic.js';
const K = makeKinetic(M), D = makeApp(M, K);
kineticFilm(M, K, appTopic(K, D, false));

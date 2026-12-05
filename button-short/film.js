// How to design a button the right way — kinetic dark style. Content: shared/button-topic.js (checked online on 3 Dec 2026).
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { makeButton, buttonTopic } from '../shared/button-topic.js';
const K = makeKinetic(M), B = makeButton(M, K);
kineticFilm(M, K, buttonTopic(K, B, false));

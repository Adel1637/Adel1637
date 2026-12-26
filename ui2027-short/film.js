// UI in 2027: what's in, what's out — kinetic dark-software style (short). Content and vignettes: shared/ui2027-topic.js
import * as M from './lib/motion.js';
import { makeKinetic } from '../shared/kinetic.js';
import { kineticFilm } from '../shared/kinetic-film.js';
import { make2027, topic2027 } from '../shared/ui2027-topic.js';
const K = makeKinetic(M), D = make2027(M, K);
window.FILM = kineticFilm(M, K, topic2027(D, false));

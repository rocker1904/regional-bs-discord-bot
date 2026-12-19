import {ScoreSaberClient} from 'scoresaber.js';
import userAgent from './userAgent';

/**
 * Single shared ScoreSaber client for the whole bot.
 *
 * The client owns the rate-limiter state, so every caller (slash commands, the
 * role updater and the score feed) must share one instance — otherwise each
 * would track the limit independently and they could collectively overshoot the
 * API's buckets.
 *
 * Pinned to the PPv3 realm (id 2), the ranking scoresaber.com shows. Unscoped
 * requests get the API's default realm (Default, id 1), which still accepts scores
 * and so silently diverges from the site. When ScoreSaber opens a new realm, check
 * `/api/v2/realms` and update this.
 */
const PPV3_REALM_ID = 2;

const scoreSaber = new ScoreSaberClient({userAgent, realmId: PPV3_REALM_ID});

export default scoreSaber;

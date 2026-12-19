import {test} from 'node:test';
import assert from 'node:assert/strict';
import scoreSaber from '../src/util/scoreSaber';

// ScoreSaber's site ranks players in the PPv3 realm (id 2); the API's unscoped
// default is the Default realm (id 1), so an unscoped client assigns roles from a
// ranking players don't see. Every call through the shared client must carry it.
test('shared client scopes every request to the PPv3 realm', async () => {
    const urls: string[] = [];
    const realFetch = globalThis.fetch;
    // The client resolves globalThis.fetch per request, so stubbing after import works.
    globalThis.fetch = async (input: string | URL | Request) => {
        urls.push(input instanceof Request ? input.url : String(input));
        return new Response(JSON.stringify({}), {status: 200, headers: {'content-type': 'application/json'}});
    };
    try {
        await scoreSaber.players.getBasic('76561198166289091');
    } finally {
        globalThis.fetch = realFetch;
    }
    assert.equal(urls.length, 1);
    assert.equal(new URL(urls[0]).searchParams.get('realmId'), '2');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { susScore, readResponses, averageSus, countBy } = require('../TP_3/user_questionnaire/scripts/stats.js');

function storage(items) {
    const keys = Object.keys(items);
    return { length: keys.length, key: (i) => keys[i], getItem: (key) => items[key] };
}

test('SUS score goes from 0 to 100', () => {
    assert.equal(susScore([5, 1, 5, 1, 5, 1, 5, 1, 5, 1]), 100);
    assert.equal(susScore([1, 5, 1, 5, 1, 5, 1, 5, 1, 5]), 0);
    assert.equal(susScore(Array(10).fill('3')), 50);
    assert.equal(susScore([9, 1, 5, 1, 5, 1, 5, 1, 5, 1]), null);
    assert.equal(susScore(undefined), null);
});

test('reads only the questionnaire responses', () => {
    const answer = (gender) => JSON.stringify({ gender, susResponses: Array(10).fill('3') });
    const responses = readResponses(storage({ a: answer('F'), b: answer('F'), blackjack_scoreboard: '{"player":1}', c: '%' }));

    assert.equal(responses.length, 2);
    assert.equal(averageSus(responses), 50);
    assert.deepEqual(countBy(responses, 'gender'), { F: 2 });
});

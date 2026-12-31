import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { susScore, readResponses, averageSus, countBy } = require('../scripts/stats.js');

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

test('every SUS question has the values 1 to 5, in order', () => {
    const html = readFileSync(new URL('../questionnaire_p3.html', import.meta.url), 'utf8');

    for (let i = 1; i <= 10; i++) {
        const options = html.match(new RegExp(`<input[^>]*name="RadioP3p${i}"[^>]*>`, 'g'));
        const values = options.map((option) => (option.match(/value\s*=\s*"(\d)"/) || [])[1]);
        assert.deepEqual(values, ['1', '2', '3', '4', '5'], `question ${i}`);
    }
});

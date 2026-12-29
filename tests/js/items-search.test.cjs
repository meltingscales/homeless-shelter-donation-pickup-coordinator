const test = require('node:test');
const assert = require('node:assert/strict');

const ItemsSearch = require(
    '../../old-code/server/donationcoordinator/static/js/items-search.js'
);

test('normalizeQuery lowercases and turns spaces into underscores', () => {
    assert.equal(ItemsSearch.normalizeQuery('Canned Meat'), 'canned_meat');
    assert.equal(ItemsSearch.normalizeQuery('CANNED  MEAT'), 'canned__meat');
    assert.equal(ItemsSearch.normalizeQuery(''), '');
    assert.equal(ItemsSearch.normalizeQuery(undefined), '');
    assert.equal(ItemsSearch.normalizeQuery(null), '');
});

test('matches ignores capitals in the search text', () => {
    assert.equal(ItemsSearch.matches('canned_meat', 'Canned Meat'), true);
    assert.equal(ItemsSearch.matches('canned_meat', 'CANNED_MEAT'), true);
    assert.equal(ItemsSearch.matches('canned_meat', 'canned meat'), true);
    assert.equal(ItemsSearch.matches('canned_meat', 'Meat'), true);
});

test('matches finds categories and hyphenated classes', () => {
    assert.equal(ItemsSearch.matches('food', 'FOOD'), true);
    assert.equal(ItemsSearch.matches('produce', 'Pro'), true);
    assert.equal(ItemsSearch.matches('non-perishable', 'Non-Perishable'), true);
    assert.equal(ItemsSearch.matches('non-perishable', 'Perishable'), true);
});

test('matches is false for non-matching, empty, or missing values', () => {
    assert.equal(ItemsSearch.matches('canned_meat', 'bread'), false);
    assert.equal(ItemsSearch.matches('canned_meat', ''), false);
    assert.equal(ItemsSearch.matches('canned_meat', '   '), false);
    assert.equal(ItemsSearch.matches(undefined, 'meat'), false);
    assert.equal(ItemsSearch.matches('canned_meat', undefined), false);
});

import test from 'ava'
import { formatNumber, normalizeNumber, isValidNumber, parseLetters } from '../../src/phoneUtils.js'

test('formatNumber - operator', t => {
    t.is(formatNumber('0'), '0 (Operator)');
});

test('formatNumber - 7 digit number', t => {
    t.is(formatNumber('5551234'), '555-1234');
});

test('formatNumber - 10 digit number', t => {
    t.is(formatNumber('5555551234'), '555-5551234');
});

test('formatNumber - other lengths return as-is', t => {
    t.is(formatNumber('12345'), '12345');
});

test('normalizeNumber - removes non-digits', t => {
    t.is(normalizeNumber('555-1234'), '5551234');
    t.is(normalizeNumber('(555) 123-4567'), '5551234567');
    t.is(normalizeNumber('abc-123-def'), '123');
});

test('isValidNumber - operator is valid', t => {
    t.true(isValidNumber('0'));
});

test('isValidNumber - 7 digits valid', t => {
    t.true(isValidNumber('5551234'));
});

test('isValidNumber - 10 digits valid', t => {
    t.true(isValidNumber('5555551234'));
});

test('isValidNumber - formatted numbers valid', t => {
    t.true(isValidNumber('555-1234'));
    t.true(isValidNumber('(555) 555-1234'));
});

test('isValidNumber - too short invalid', t => {
    t.false(isValidNumber('123'));
});

test('isValidNumber - too long invalid', t => {
    t.false(isValidNumber('12345678901'));
});

test('parseLetters - HELP to digits', t => {
    t.is(parseLetters('HELP'), '4357');
});

test('parseLetters - mixed case', t => {
    t.is(parseLetters('Help'), '4357');
});

test('parseLetters - preserves digits', t => {
    t.is(parseLetters('555-HELP'), '555-4357');
});

test('parseLetters - VETS to digits', t => {
    t.is(parseLetters('VETS'), '8387');
});

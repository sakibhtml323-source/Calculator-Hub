const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const context = {
  window: {},
  document: { readyState: 'loading', addEventListener() {} },
  URLSearchParams,
  console,
  Math,
  Date,
  Number,
  String,
  Map,
  Set,
  Error,
  BigInt,
  localStorage: { getItem() { return null; }, setItem() {} }
};
vm.createContext(context);
vm.runInContext(fs.readFileSync('assets/js/app.js', 'utf8'), context);
const catalog = context.window.CalculatorHubCatalog;
const calc = context.window.CalculatorHubCalculate;
const close = (actual, expected, tolerance = 1e-6) => assert.ok(Math.abs(Number(actual) - expected) <= tolerance, String(actual) + ' != ' + expected);

test('catalog has 200 unique calculators in 20 categories', () => {
  assert.equal(catalog.length, 200);
  assert.equal(new Set(catalog.map(x => x.id)).size, 200);
  assert.equal(new Set(catalog.map(x => x.slug)).size, 200);
  assert.equal(new Set(catalog.map(x => x.category)).size, 20);
  assert.ok(catalog.every(x => x.title && x.slug && x.category));
});

test('basic mathematics', () => {
  close(calc(1, {a: 2, b: 3}).value, 5);
  close(calc(3, {a: 25, b: 100}).value, 25);
  close(calc(4, {a: 1, b: 2, c: 1, d: 4}).value, .75);
  close(calc(8, {aRaw: '1,2,3'}).value, 2);
});

test('finance and business arithmetic', () => {
  close(calc(11, {a: 1000, b: 5, c: 2, d: 12}).value, 104.941335);
  close(calc(12, {a: 1000, b: 5, c: 2}).value, 100);
  close(calc(29, {a: 100, b: 80}).value, -20);
  close(calc(25, {a: 1000, b: 10}).value, 1100);
});

test('health calculations', () => {
  close(calc(41, {a: 70, b: 175}).value, 70 / (1.75 ** 2));
  close(calc(42, {a: 70, b: 175, c: 30, d: 1, e: 1}).value, 10*70 + 6.25*175 - 5*30 + 5);
});

test('date input parsing rejects impossible dates', () => {
  assert.throws(() => calc(51, {aRaw: '2025-02-30', bRaw: '2025-03-01'}), /valid date/);
  close(calc(52, {aRaw: '2025-01-01', bRaw: '2025-01-11'}).value, 10);
});

test('unit conversions preserve text unit identifiers', () => {
  close(calc(61, {a: 1000, bRaw: 'm', cRaw: 'km'}).value, 1);
  close(calc(63, {a: 0, bRaw: 'C', cRaw: 'F'}).value, 32);
  close(calc(158, {a: 10, bRaw: 'L/100km'}).value, 10);
});

test('education and statistics support list and numeric inputs', () => {
  close(calc(81, {aRaw: '4,3', bRaw: '3,1'}).value, 3.75);
  close(calc(91, {aRaw: '2,4,6'}).value, 4);
  close(calc(96, {a: 1, b: 4}).value, .25);
  close(calc(100, {aRaw: '2,4,6'}).value, 4);
});

test('geometry and physics', () => {
  close(calc(101, {a: 1}).value, Math.PI);
  close(calc(102, {a: 3, b: 4, c: 5}).value, 6);
  close(calc(111, {a: 2, b: 3}).value, 6);
  close(calc(118, {a: 2, b: 3}).value, 9);
});

test('electrical series and parallel circuit inputs remain strings', () => {
  close(calc(129, {aRaw: '10,20,30'}).value, 60);
  close(calc(130, {aRaw: '10,20'}).value, 6.666667);
});

test('digital arithmetic validates digits and performs requested operation', () => {
  assert.equal(calc(131, {aRaw: '101', bRaw: '11', cRaw: '+'}).value, '1000');
  assert.equal(calc(131, {aRaw: '101', bRaw: '11', cRaw: '-'}).value, '10');
  assert.equal(calc(131, {aRaw: '101', bRaw: '11', cRaw: '*'}).value, '1111');
  assert.equal(calc(131, {aRaw: '1100', bRaw: '11', cRaw: '/'}).value, '100');
  assert.throws(() => calc(131, {aRaw: '102', bRaw: '1', cRaw: '+'}), /valid non-negative/);
  assert.throws(() => calc(131, {aRaw: '10', bRaw: '0', cRaw: '/'}), /zero/);
  assert.equal(calc(132, {aRaw: 'A', bRaw: '1', cRaw: '+'}).value, 'B');
  assert.equal(calc(133, {aRaw: '10', bRaw: '7', cRaw: '+'}).value, '17');
});

test('network, marketing, travel and food examples', () => {
  assert.equal(calc(135, {aRaw: '192.168.1.10', bRaw: '24'}).value, '192.168.1.0 /24');
  close(calc(141, {a: 5, b: 100}).value, 5);
  close(calc(152, {a: 300, b: 30}).value, 10);
  close(calc(162, {a: 1, bRaw: 'cup', cRaw: 'ml'}).value, 236.588);
  close(calc(165, {a: 100, bRaw: 'C', cRaw: 'F'}).value, 212);
  close(calc(169, {a: 1, bRaw: 'cup', cRaw: 'ml'}).value, 240);
});

test('advanced polynomial calculations use descending-power coefficients', () => {
  close(calc(187, {aRaw: '1,2', b: 3}).value, 1);
  close(calc(188, {aRaw: '1,0', b: 0, c: 2, d: 10}).value, 2);
});

test('matrix input and quadratic equation', () => {
  assert.equal(calc(186, {aRaw: '1,2,3,4', bRaw: '5,6,7,8'}).value, '6, 8, 10, 12');
  close(calc(183, {a: 1, b: 0, c: -4}).value, 2);
});

test('invalid inputs do not silently produce invalid network results', () => {
  assert.throws(() => calc(135, {aRaw: '999.1.1.1', bRaw: '24'}), /valid IPv4/);
});

// lib\idl.test.js

const idl = require('../lib/idl');

describe('IDL Interface', () => {
  test('exports.interface should create a new interface', () => {
    // Happy path
    expect(idl.interface('Interface1', {})).toBeDefined();

    // Edge case
    expect(idl.interface('', {})).toBeDefined();
  });

  test('exports.method should define a new method', () => {
    // Happy path
    expect(idl.method()).toBeDefined();
  });

  test('exports.signal should define a new signal', () => {
    // Happy path
    expect(idl.signal()).toBeDefined();
  });

  test('exports.in should define an input parameter', () => {
    // Happy path
    expect(idl.in('param1', {})).toBeDefined();

    // Edge case
    expect(idl.in('', {})).toBeDefined();
  });

  test('exports.out should define an output parameter', () => {
    // Happy path
    expect(idl.out('result', {})).toBeDefined();

    // Edge case
    expect(idl.out('', {})).toBeDefined();
  });

  test('exports.double should define a double value', () => {
    // Happy path
    expect(idl.double('value', 10.5)).toBeDefined();
  });
});
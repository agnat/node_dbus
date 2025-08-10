const signatureParser = require('../lib/signature_parser');

describe('Signature Parser', () => {
  test('Parse basic type', () => {
    const input = 'y';
    const result = signatureParser.parse(input);
    expect(result).toEqual([{ type: 'basic', code: 'y' }]);
  });

  test('Parse struct type', () => {
    const input = '(yy)';
    const result = signatureParser.parse(input);
    expect(result).toEqual([{ type: 'struct', members: [{ type: 'basic', code: 'y' }, { type: 'basic', code: 'y' }] });
  });

  test('Parse array type', () => {
    const input = 'ay';
    const result = signatureParser.parse(input);
    expect(result).toEqual([{ type: 'array', el_type: { type: 'basic', code: 'y' } }]);
  });

  test('Parse dictionary entry type', () => {
    const input = '{ys}';
    const result = signatureParser.parse(input);
    expect(result).toEqual([{ type: 'dict_entry', key: { type: 'basic', code: 'y' }, value: { type: 'basic', code: 's' } }]);
  });

  test('Parse variant type', () => {
    const input = 'vy';
    const result = signatureParser.parse(input);
    expect(result).toEqual([{ type: 'variant', t: { type: 'basic', code: 'y' } }]);
  });
});
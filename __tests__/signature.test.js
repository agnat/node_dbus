const signature = require('../lib/signature');

describe('Basic', () => {
  test('Create Basic instance', () => {
    const basic = new signature.Basic('u');
    expect(basic.code).toBe(117);
  });

  test('Calculate padding', () => {
    const basic = new signature.Basic('u');
    expect(basic.padding(5, 10)).toBe(1);
  });

  test('Calculate padded size', () => {
    const basic = new signature.Basic('u');
    expect(basic.paddedSize(5, 'test')).toBe(9);
  });

  test('Calculate size', () => {
    const basic = new signature.Basic('u');
    expect(basic.size('test')).toBe(4);
  });

  test('Check if fixed size', () => {
    const basic = new signature.Basic('u');
    expect(basic.isFixedSize()).toBe(true);
  });
});

describe('Array_', () => {
  test('Create Array_ instance', () => {
    const array = new signature.Array_('u');
    expect(array.element_type.code).toBe(117);
  });

  test('Calculate padded size for fixed size element type', () => {
    const array = new signature.Array_('u');
    const pos = 5;
    const v = [10, 20, 30];
    expect(array.paddedSize(pos, v)).toBe(17);
  });

  test('Calculate padded size for variable size element type', () => {
    const array = new signature.Array_('s');
    const pos = 5;
    const v = ['test1', 'test2', 'test3'];
    expect(array.paddedSize(pos, v)).toBe(23);
  });
});

describe('DictEntry', () => {
  test('Create DictEntry instance', () => {
    const dictEntry = new signature.DictEntry('u', 's');
    expect(dictEntry.key_type).toBe('u');
    expect(dictEntry.value_type).toBe('s');
  });
});

describe('Variant', () => {
  test('Create Variant instance', () => {
    const variant = new signature.Variant('u');
    expect(variant.type).toBe('u');
  });
});

describe('Create functions', () => {
  test('Create Basic instance', () => {
    const basic = signature.createBasic('u');
    expect(basic.code).toBe(117);
  });

  test('Create Struct instance', () => {
    const struct = signature.createStruct(['u', 's']);
    expect(struct.members).toEqual(['u', 's']);
  });

  test('Create Array_ instance', () => {
    const array = signature.createArray('u');
    expect(array.element_type.code).toBe(117);
  });

  test('Create DictEntry instance', () => {
    const dictEntry = signature.createDictEntry('u', 's');
    expect(dictEntry.key_type).toBe('u');
    expect(dictEntry.value_type).toBe('s');
  });

  test('Create Variant instance', () => {
    const variant = signature.createVariant('u');
    expect(variant.type).toBe('u');
  });
});
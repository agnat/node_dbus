const valid = require('../../lib/detail/valid');

describe('object_path', () => {
  test('valid object path', () => {
    expect(() => {
      valid.object_path('/valid/path');
    }).not.toThrow();
  });

  test('invalid object path: empty path', () => {
    expect(() => {
      valid.object_path('');
    }).toThrow();
  });

  test('invalid object path: path does not start with a slash', () => {
    expect(() => {
      valid.object_path('invalid/path');
    }).toThrow();
  });

  test('invalid object path: path contains illegal characters', () => {
    expect(() => {
      valid.object_path('/invalid/path@');
    }).toThrow();
  });

  test('invalid object path: path contains empty elements', () => {
    expect(() => {
      valid.object_path('/invalid//path');
    }).toThrow();
  });
});

describe('interface_name', () => {
  test('valid interface name', () => {
    expect(() => {
      valid.interface_name('valid.interface.name');
    }).not.toThrow();
  });

  test('invalid interface name: empty name', () => {
    expect(() => {
      valid.interface_name('');
    }).toThrow();
  });

  test('invalid interface name: length exceeds 255 characters', () => {
    expect(() => {
      valid.interface_name('a'.repeat(256));
    }).toThrow();
  });

  test('invalid interface name: contains illegal characters', () => {
    expect(() => {
      valid.interface_name('invalid.interface.@name');
    }).toThrow();
  });

  test('invalid interface name: elements may not start with a digit', () => {
    expect(() => {
      valid.interface_name('1invalid.interface.name');
    }).toThrow();
  });

  test('invalid interface name: must have at least two elements', () => {
    expect(() => {
      valid.interface_name('invalid');
    }).toThrow();
  });
});
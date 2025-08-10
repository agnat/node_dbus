const { Address } = require('../lib/address');

describe('Address', () => {
  describe('toString', () => {
    test('should return a string representation of the address with escaped attributes', () => {
      const address = new Address('http', { key1: 'value1', key2: 'value2' });
      expect(address.toString()).toBe('http:key1=value1key2=value2');
    });

    test('should handle empty attributes', () => {
      const address = new Address('http', {});
      expect(address.toString()).toBe('http:');
    });
  });

  describe('parse', () => {
    test('should parse a string representation of the address and return an Address object', () => {
      const addressString = 'http:key1=value1,key2=value2';
      const address = Address.parse(addressString);
      expect(address.transport).toBe('http');
      expect(address.attributes).toEqual({ key1: 'value1', key2: 'value2' });
    });

    test('should handle special characters in attribute values', () => {
      const addressString = 'http:key1=%20value1,key2=%2Fvalue2';
      const address = Address.parse(addressString);
      expect(address.transport).toBe('http');
      expect(address.attributes).toEqual({ key1: ' value1', key2: '/value2' });
    });
  });
});
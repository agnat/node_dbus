test('ServerAddress happy path', () => {
  const serverAddress = new ServerAddress('http:address.com?key1=value1,key2=value2');
  expect(serverAddress.transport).toBe('http');
  expect(serverAddress.attributes.key1).toBe('value1');
  expect(serverAddress.attributes.key2).toBe('value2');
});

test('ServerAddress edge case: empty attributes', () => {
  const serverAddress = new ServerAddress('http:address.com');
  expect(serverAddress.transport).toBe('http');
  expect(serverAddress.attributes).toEqual({});
});

test('dbus_unescape happy path', () => {
  const unescapedString = dbus_unescape('%20%3D%3D');
  expect(unescapedString).toBe(' ==');
});

test('dbus_unescape edge case: no escape sequence', () => {
  const unescapedString = dbus_unescape('no%20escape');
  expect(unescapedString).toBe('no%20escape');
});
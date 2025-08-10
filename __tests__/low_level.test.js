test('Message class should be defined', () => {
  expect(Message).toBeDefined();
});

test('createMethodCall function should return a method call object', () => {
  expect(createMethodCall("method")).toEqual({ type: 'methodCall', method: 'method' });
});

test('createMethodReturn function should return a method return object', () => {
  expect(createMethodReturn("result")).toEqual({ type: 'methodReturn', result: 'result' });
});

test('createError function should return an error object', () => {
  expect(createError("error")).toEqual({ type: 'error', error: 'error' });
});

test('createSignal function should return a signal object', () => {
  expect(createSignal("signal")).toEqual({ type: 'signal', signal: 'signal' });
});
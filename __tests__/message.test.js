const { Message, createMethodCall, createMethodReturn, createError, createSignal } = require("../lib/message");

describe("Message", () => {
  test("Message constructor initializes correctly", () => {
    const msg = new Message(1);
    expect(msg.type).toBe(1);
    expect(msg.flags).toBe(0);
    expect(msg.headers).toEqual([]);
    expect(msg.serial).toBe(1);
  });

  test("Message addHeader adds header correctly", () => {
    const msg = new Message(1);
    msg.addHeader(1, "value");
    expect(msg.headers).toEqual([[1, "value"]]);
  });

  test("createMethodCall creates method call message", () => {
    const msg = createMethodCall("destination", "/path", "method", "interface");
    expect(msg.type).toBe(1);
    expect(msg.headers).toEqual([
      [6, "destination"],
      [1, "/path"],
      [3, "method"],
      [2, "interface"],
    ]);
  });

  test("createMethodReturn creates method return message", () => {
    const methodCall = new Message(1);
    methodCall.serial = 123;
    const msg = createMethodReturn(methodCall);
    expect(msg.type).toBe(2);
    expect(msg.headers).toEqual([[5, 123]]);
  });

  test("createError creates error message", () => {
    const msg = createError();
    expect(msg.type).toBe(3);
  });

  test("createSignal creates signal message", () => {
    const msg = createSignal();
    expect(msg.type).toBe(4);
  });
});
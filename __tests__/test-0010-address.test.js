const Address = require("../lib/address").Address;

describe("Address", () => {
  test("parse - happy path", () => {
    let a = Address.parse("unix:path=/some/path");
    expect(a.transport).toBe("unix");
    expect(a.attributes.path).toBe("/some/path");
  });

  test("parse - edge case with escaped equal sign", () => {
    let a = Address.parse("unix:path=escaped_equal%3d");
    expect(a.transport).toBe("unix");
    expect(a.attributes.path).toBe("escaped_equal=");
  });
});
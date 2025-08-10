const hex = require("../lib/hex");

describe("Hex Encoding and Decoding Functions", () => {
  test("Encode string to hex", () => {
    expect(hex.encode("hello")).toBe("68656c6c6f");
  });

  test("Encode buffer to hex", () => {
    const buf = Buffer.from("hello");
    expect(hex.encodeBuffer(buf)).toBe("68656c6c6f");
  });

  test("Decode hex to buffer", () => {
    const hexString = "68656c6c6f";
    const buf = Buffer.from("hello");
    expect(hex.decode(hexString)).toEqual(buf);
  });

  test("Check if string is in hex format", () => {
    expect(hex.isHex("68656c6c6f")).toBe(true);
    expect(hex.isHex("12345")).toBe(false);
  });
});
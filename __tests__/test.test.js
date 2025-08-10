const dbus = require("../lib/dbus");

describe("dbus Connection", () => {
  test("sessionBus open with SESSION_BUS", () => {
    const sessionBus = new dbus.Connection();
    sessionBus.open(dbus.SESSION_BUS, (error, address) => {
      expect(error).toBeNull();
      expect(address).toBeDefined();
    });
  });

  test("sessionBus open with invalid bus type", () => {
    const sessionBus = new dbus.Connection();
    sessionBus.open("INVALID_BUS_TYPE", (error, address) => {
      expect(error).toBeDefined();
      expect(address).toBeUndefined();
    });
  });
});
const dbus = require("../lib/dbus");
const Address = require("../lib/address").Address;

describe("dbus", () => {
  describe("address", () => {
    test("should return address in callback", (done) => {
      dbus.address("test")(function (err, adr) {
        expect(err).toBeNull();
        expect(adr).toBe("test");
        done();
      });
    });
  });

  describe("SESSION_BUS", () => {
    test("should return address from DBUS_SESSION_BUS_ADDRESS in callback", (done) => {
      process.env["DBUS_SESSION_BUS_ADDRESS"] = "test_address";
      dbus.SESSION_BUS(function (err, adr) {
        expect(err).toBeUndefined();
        expect(adr).toEqual(Address.parse("test_address"));
        done();
      });
    });

    test("should return address from launchctl in callback", (done) => {
      delete process.env["DBUS_SESSION_BUS_ADDRESS"];
      const mockSpawn = jest.spyOn(childproc, "spawn").mockReturnValue({
        stdout: { on: jest.fn() },
        on: jest.fn(),
      });
      dbus.SESSION_BUS(function (err, adr) {
        expect(err).toBeUndefined();
        expect(adr).toEqual(Address.parse("unix:path=mock_socket_path"));
        done();
      });
      mockSpawn.mock.calls[0][1][1] = "mock_socket_path";
      mockSpawn.mock.calls[0][1][2]();
    });

    test("should handle error from launchctl in callback", (done) => {
      delete process.env["DBUS_SESSION_BUS_ADDRESS"];
      const mockSpawn = jest.spyOn(childproc, "spawn").mockReturnValue({
        on: jest.fn(),
      });
      dbus.SESSION_BUS(function (err, adr) {
        expect(err).toBeDefined();
        expect(adr).toBeUndefined();
        done();
      });
      mockSpawn.mock.calls[0][2]("mock_error");
    });
  });
});
describe("Connection", () => {
  let connection;

  beforeEach(() => {
    connection = new Connection("127.0.0.1");
  });

  test("constructor initializes address correctly", () => {
    expect(connection.address).toBe("127.0.0.1");
  });

  test("open method calls transport.create with correct address", () => {
    const mockAddressCallback = jest.fn();
    const mockTransportCreate = jest.fn();

    connection.transport = { create: mockTransportCreate };

    connection.open(mockAddressCallback);

    expect(mockTransportCreate).toHaveBeenCalledWith("127.0.0.1", mockAddressCallback);
  });

  test("process SIGPIPE event logs message", () => {
    const consoleLogSpy = jest.spyOn(console, "log");

    process.emit("SIGPIPE");

    expect(consoleLogSpy).toHaveBeenCalledWith("broken pipe: water in drive /dev/sda");
  });
});
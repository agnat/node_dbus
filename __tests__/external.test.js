describe("external auth", () => {
  const external = require("../../lib/auth/external");
  
  test("name is set to EXTERNAL", () => {
    expect(external.name).toBe("EXTERNAL");
  });

  test("client initial_response returns ok response with uid as string", () => {
    const auth = "test";
    const response = external.client.initial_response(auth);
    expect(response.status).toBe("ok");
    expect(typeof response.data).toBe("string");
  });

  test("server is undefined", () => {
    expect(external.server).toBeUndefined();
  });
});
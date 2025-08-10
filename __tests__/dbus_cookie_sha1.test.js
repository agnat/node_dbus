const dbus_cookie_sha1 = require("../lib/auth/dbus_cookie_sha1");
const resp = require("../lib/response");

describe("DBUS_COOKIE_SHA1", () => {
  test("initial_response - happy path", () => {
    const response = dbus_cookie_sha1.client.initial_response();
    expect(response).toEqual(resp.continue(process.getuid().toString()));
  });

  test("data - happy path", (done) => {
    const input = "context cookie_id server_challenge";
    dbus_cookie_sha1.client.data(input, (response) => {
      expect(response.status).toBe("OK");
      done();
    });
  });

  test("data - edge case: invalid input length", (done) => {
    const input = "context cookie_id"; // invalid input length
    dbus_cookie_sha1.client.data(input, (response) => {
      expect(response.status).toBe("ERROR");
      done();
    });
  });

  test("sha1_compute_hash - happy path", () => {
    const hash = dbus_cookie_sha1.sha1_compute_hash("cookie", "server_challenge", "client_challenge");
    expect(hash).toHaveLength(40); // SHA-1 hash length
  });

  test("get_cookie_and_random_bytes - happy path", (done) => {
    const context = "context";
    const cookie_id = "cookie_id";
    dbus_cookie_sha1.get_cookie_and_random_bytes(context, cookie_id, (error, cookie, random_bytes) => {
      expect(error).toBeNull();
      expect(cookie).toBeDefined();
      expect(random_bytes).toBeDefined();
      done();
    });
  });

  test("get_keyring - happy path", (done) => {
    const context = "context";
    dbus_cookie_sha1.get_keyring(context, (error, keyring) => {
      expect(error).toBeNull();
      expect(keyring).toBeDefined();
      done();
    });
  });

  test("get_random_bytes - happy path", (done) => {
    const num_bytes = 16;
    dbus_cookie_sha1.get_random_bytes(num_bytes, (error, rand) => {
      expect(error).toBeNull();
      expect(rand).toHaveLength(num_bytes);
      done();
    });
  });
});
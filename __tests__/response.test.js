describe("response.js", () => {
  test("ok - happy path", () => {
    expect(ok("Success")).toEqual({ state: "OK", response: "Success" });
  });

  test("ok - edge case: empty response", () => {
    expect(ok("")).toEqual({ state: "OK", response: "" });
  });

  test("continue - happy path", () => {
    expect(continue("Continue")).toEqual({ state: "CONTINUE", response: "Continue" });
  });

  test("continue - edge case: null response", () => {
    expect(continue(null)).toEqual({ state: "CONTINUE", response: null });
  });

  test("error - happy path", () => {
    expect(error()).toEqual({ state: "ERROR" });
  });

  test("error - edge case: undefined response", () => {
    expect(error(undefined)).toEqual({ state: "ERROR" });
  });
});
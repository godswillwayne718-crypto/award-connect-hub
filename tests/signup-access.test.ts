import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { hasSignupAccess } from "../src/lib/signup-access";

describe("immediate signup access", () => {
  test("requires a signed-in session rather than successful account creation alone", () => {
    assert.equal(hasSignupAccess(null), false);
    assert.equal(
      hasSignupAccess({ access_token: "", user: { id: "member" } } as Parameters<
        typeof hasSignupAccess
      >[0]),
      false);
    assert.equal(
      hasSignupAccess({ access_token: "session-token", user: { id: "member" } } as Parameters<
        typeof hasSignupAccess
      >[0]),
      true);
  });
});

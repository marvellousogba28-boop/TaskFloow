const test = require("node:test");
const assert = require("node:assert/strict");
const { getMonth } = require("./Quiz");

test("returns January for 1", () => {
  assert.equal(getMonth(1), "January");
});

test("returns May for 5", () => {
  assert.equal(getMonth(5), "May");
});

test("returns December for 12", () => {
  assert.equal(getMonth(12), "December");
});

test("returns all 12 months in order", () => {
  const expected = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  expected.forEach((name, i) => {
    assert.equal(getMonth(i + 1), name);
  });
});

test("returns invalid message for 13", () => {
  assert.equal(getMonth(13), "Invalid month number");
});

test("returns invalid message for 0", () => {
  assert.equal(getMonth(0), "Invalid month number");
});

test("returns invalid message for negative numbers", () => {
  assert.equal(getMonth(-3), "Invalid month number");
});


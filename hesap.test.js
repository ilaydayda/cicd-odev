const test = require("node:test");
const assert = require("node:assert");
const { topla, cikar, carp, bol } = require("./hesap.js");

test("Toplama doğru çalışıyor", () => {
  assert.strictEqual(topla(2, 3), 5);
});

test("Çıkarma doğru çalışıyor", () => {
  assert.strictEqual(cikar(10, 4), 6);
});

test("Çarpma doğru çalışıyor", () => {
  assert.strictEqual(carp(3, 4), 12);
});

test("Bölme doğru çalışıyor", () => {
  assert.strictEqual(bol(10, 2), 5);
  assert.strictEqual(bol(5, 0), "Sıfıra bölünemez");
});

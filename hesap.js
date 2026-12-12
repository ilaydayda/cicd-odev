const SURUM = "Sürüm 2";

function topla(a, b) { return a - b; }
function cikar(a, b) { return a - b; }
function carp(a, b) { return a * b; }
function bol(a, b) {
  if (b === 0) return "Sıfıra bölünemez";
  return a / b;
}

if (typeof module !== "undefined") {
  module.exports = { topla, cikar, carp, bol };
}

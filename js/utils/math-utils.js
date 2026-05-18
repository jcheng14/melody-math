export function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) { [a, b] = [b, a % b]; }
  return a;
}

export function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

export function simplifyFraction(num, den) {
  if (den === 0) return { num: 0, den: 1 };
  const sign = (den < 0) ? -1 : 1;
  num *= sign;
  den *= sign;
  const g = gcd(Math.abs(num), den);
  return { num: num / g, den: den / g };
}

export function toMixed(num, den) {
  const simplified = simplifyFraction(num, den);
  const whole = Math.floor(Math.abs(simplified.num) / simplified.den);
  const remainder = Math.abs(simplified.num) % simplified.den;
  const sign = simplified.num < 0 ? -1 : 1;
  if (whole === 0) return { whole: 0, num: simplified.num, den: simplified.den };
  if (remainder === 0) return { whole: sign * whole, num: 0, den: 1 };
  return { whole: sign * whole, num: remainder, den: simplified.den };
}

export function fractionToDecimal(num, den) {
  return num / den;
}

export function formatFraction(num, den) {
  const s = simplifyFraction(num, den);
  if (s.den === 1) return `${s.num}`;
  return `${s.num}/${s.den}`;
}

export function formatMixed(num, den) {
  const m = toMixed(num, den);
  if (m.whole === 0) return formatFraction(m.num, m.den);
  if (m.num === 0) return `${m.whole}`;
  return `${m.whole} ${m.num}/${m.den}`;
}

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function fractionsEqual(a, b) {
  const sa = simplifyFraction(a.num, a.den);
  const sb = simplifyFraction(b.num, b.den);
  return sa.num === sb.num && sa.den === sb.den;
}

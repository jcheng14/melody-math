import { randomInt, randomChoice } from '../utils/math-utils.js';

const CAT_DEC_ADD = [
  (a, b) => `Kitty needs ${a} grams of vitamins and ${b} grams of minerals. Total grams?`,
  (a, b) => `Pour ${a} liters of milk and ${b} liters of broth into the bowl. Total liters?`,
  (a, b) => `Kitty drank ${a} ml in the morning and ${b} ml in the evening. Total ml?`,
];

const CAT_DEC_SUB = [
  (a, b) => `Bottle has ${a} ml of medicine. Kitty needs ${b} ml. How much will remain?`,
  (a, b) => `${a} kg of food in storage. Kitty ate ${b} kg this week. How much left?`,
];

const CAT_PCT = [
  (pct, of) => `Kitty needs ${pct}% of ${of} grams of food today. How many grams is that?`,
  (pct, of) => `${pct}% of the ${of} treats are kitty's favorite. How many treats is that?`,
];

const ROCKET_DEC_ADD = [
  (a, b) => `Stage 1 burns ${a} tons of fuel. Stage 2 burns ${b} tons. Total fuel needed?`,
  (a, b) => `Cargo bay A: ${a} kg. Cargo bay B: ${b} kg. Combined weight?`,
];

const ROCKET_DEC_SUB = [
  (a, b) => `Mission budget: ${a} million dollars. Spent ${b} million. How much left?`,
  (a, b) => `Tank capacity: ${a} liters. Used ${b} liters. Remaining capacity?`,
];

const ROCKET_PCT = [
  (pct, of) => `${pct}% of the ${of} kg payload is scientific equipment. How many kg is that?`,
  (pct, of) => `Battery is ${pct}% charged. Full capacity is ${of} kWh. Current charge?`,
];

function randomDecimal(intMin, intMax, places) {
  const mult = Math.pow(10, places);
  return randomInt(intMin * mult, intMax * mult) / mult;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

function decimalToFraction(d, places = 2) {
  const den = Math.pow(10, places);
  const num = Math.round(d * den);
  return { num, den };
}

function generateDecimalAdd(grade, scenario) {
  const places = grade >= 5 ? 2 : 1;
  const a = randomDecimal(1, grade >= 6 ? 25 : 10, places);
  const b = randomDecimal(1, grade >= 6 ? 25 : 10, places);
  const sum = round2(a + b);
  const template = randomChoice(scenario === 'cat' ? CAT_DEC_ADD : ROCKET_DEC_ADD);
  return {
    type: 'decimal-addition',
    context: template(a, b),
    question: `${a} + ${b} = ?`,
    answer: decimalToFraction(sum, places),
    operation: '+',
    difficulty: 3,
  };
}

function generateDecimalSub(grade, scenario) {
  const places = grade >= 5 ? 2 : 1;
  let a = randomDecimal(5, grade >= 6 ? 50 : 20, places);
  let b = randomDecimal(1, 10, places);
  if (b > a) [a, b] = [b, a];
  const diff = round2(a - b);
  const template = randomChoice(scenario === 'cat' ? CAT_DEC_SUB : ROCKET_DEC_SUB);
  return {
    type: 'decimal-subtraction',
    context: template(a, b),
    question: `${a} - ${b} = ?`,
    answer: decimalToFraction(diff, places),
    operation: '-',
    difficulty: 3,
  };
}

function generatePercentage(grade, scenario) {
  const niceP = [10, 20, 25, 50, 75];
  const pct = randomChoice(niceP);
  const baseMult = pct === 25 || pct === 75 ? 4 : (pct === 50 || pct === 10 ? 10 : 5);
  const of = baseMult * randomInt(2, 12);
  const result = (pct / 100) * of;
  const template = randomChoice(scenario === 'cat' ? CAT_PCT : ROCKET_PCT);
  return {
    type: 'percentage',
    context: template(pct, of),
    question: `${pct}% of ${of} = ?`,
    answer: { num: result, den: 1 },
    operation: '%',
    difficulty: 3,
  };
}

export function generateDecimalProblem(grade, difficulty, scenario) {
  const types = ['add', 'sub'];
  if (grade >= 6) types.push('percent');
  const t = randomChoice(types);
  if (t === 'add') return generateDecimalAdd(grade, scenario);
  if (t === 'sub') return generateDecimalSub(grade, scenario);
  return generatePercentage(grade, scenario);
}

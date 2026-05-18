import { randomInt, randomChoice } from '../utils/math-utils.js';

const CAT_ADD_TEMPLATES = [
  (a, b) => ({ text: `Kitty has ${a} fish treats. You give her ${b} more. How many treats now?`, items: 'fish', counts: [a, b] }),
  (a, b) => ({ text: `Morning: ${a} kibbles in the bowl. Evening: ${b} more. Total kibbles?`, items: 'kibble', counts: [a, b] }),
  (a, b) => ({ text: `Kitty caught ${a} mice. Her friend brought ${b} more. How many mice altogether?`, items: 'mouse', counts: [a, b] }),
  (a, b) => ({ text: `${a} catnip toys plus ${b} ball toys. How many toys in total?`, items: 'toy', counts: [a, b] }),
];

const CAT_SUB_TEMPLATES = [
  (a, b) => ({ text: `Kitty had ${a} treats. She ate ${b}. How many treats left?`, items: 'treat', counts: [a, b] }),
  (a, b) => ({ text: `${a} fish in the bowl. Kitty ate ${b}. How many fish remain?`, items: 'fish', counts: [a, b] }),
  (a, b) => ({ text: `Bag had ${a} kibbles. ${b} fell on the floor. How many in the bag?`, items: 'kibble', counts: [a, b] }),
];

const CAT_MULT_TEMPLATES = [
  (a, b) => ({ text: `Kitty eats ${a} treats every day. How many treats in ${b} days?`, items: 'treat', counts: [a, b] }),
  (a, b) => ({ text: `${a} cats each get ${b} fish. How many fish needed total?`, items: 'fish', counts: [a, b] }),
  (a, b) => ({ text: `Each meal has ${a} kibbles. Kitty eats ${b} meals. Total kibbles?`, items: 'kibble', counts: [a, b] }),
];

const CAT_DIV_TEMPLATES = [
  (a, b) => ({ text: `${a} treats shared equally among ${b} cats. How many treats per cat?`, items: 'treat', counts: [a, b] }),
  (a, b) => ({ text: `${a} fish to feed kitty over ${b} days. How many fish per day?`, items: 'fish', counts: [a, b] }),
];

const ROCKET_ADD_TEMPLATES = [
  (a, b) => ({ text: `Tank A holds ${a} liters of fuel. Tank B holds ${b} liters. Total fuel?`, items: 'liter', counts: [a, b] }),
  (a, b) => ({ text: `${a} crew members plus ${b} robots aboard. Total souls onboard?`, items: 'crew', counts: [a, b] }),
  (a, b) => ({ text: `Engine A: ${a} kilonewtons. Engine B: ${b} kilonewtons. Combined thrust?`, items: 'thrust', counts: [a, b] }),
  (a, b) => ({ text: `${a} satellites already in orbit. Launching ${b} more. Total satellites?`, items: 'satellite', counts: [a, b] }),
];

const ROCKET_SUB_TEMPLATES = [
  (a, b) => ({ text: `Cargo capacity: ${a} kg. Equipment weighs ${b} kg. Free space for supplies?`, items: 'kg', counts: [a, b] }),
  (a, b) => ({ text: `${a} cables in storage. Used ${b} during assembly. How many cables left?`, items: 'cable', counts: [a, b] }),
  (a, b) => ({ text: `Mission takes ${a} hours. ${b} hours elapsed. Hours remaining?`, items: 'hour', counts: [a, b] }),
];

const ROCKET_MULT_TEMPLATES = [
  (a, b) => ({ text: `Each thruster burns ${a} liters per second. With ${b} thrusters firing, total per second?`, items: 'liter', counts: [a, b] }),
  (a, b) => ({ text: `Each solar panel makes ${a} watts. ${b} panels deployed. Total power?`, items: 'watt', counts: [a, b] }),
  (a, b) => ({ text: `${a} crew per pod. ${b} pods. Total crew capacity?`, items: 'crew', counts: [a, b] }),
];

const ROCKET_DIV_TEMPLATES = [
  (a, b) => ({ text: `${a} liters of fuel split equally between ${b} engines. Fuel per engine?`, items: 'liter', counts: [a, b] }),
  (a, b) => ({ text: `${a} packages to deliver over ${b} missions. Packages per mission?`, items: 'package', counts: [a, b] }),
];

function rangeForAdd(grade, difficulty) {
  if (grade === 2) {
    if (difficulty <= 2) return [1, 20];
    if (difficulty <= 3) return [10, 50];
    return [20, 99];
  }
  if (grade === 3) return [10, 99];
  return [50, 500];
}

function rangeForMult(grade, difficulty) {
  if (grade === 3) {
    if (difficulty <= 2) return [[2, 5], [2, 5]];
    return [[2, 9], [2, 9]];
  }
  if (grade === 4) {
    return [[2, 12], [2, 12]];
  }
  return [[2, 25], [2, 12]];
}

function generateAddition(grade, difficulty, scenario) {
  const [min, max] = rangeForAdd(grade, difficulty);
  const a = randomInt(min, max);
  const b = randomInt(min, max);
  const template = randomChoice(scenario === 'cat' ? CAT_ADD_TEMPLATES : ROCKET_ADD_TEMPLATES);
  const built = template(a, b);
  return {
    type: 'whole-addition',
    context: built.text,
    question: `${a} + ${b} = ?`,
    operands: { a: { num: a, den: 1 }, b: { num: b, den: 1 } },
    answer: { num: a + b, den: 1 },
    visual: { kind: 'count', items: built.items, counts: built.counts, op: '+' },
    operation: '+',
    difficulty,
  };
}

function generateSubtraction(grade, difficulty, scenario) {
  const [min, max] = rangeForAdd(grade, difficulty);
  let a = randomInt(min, max);
  let b = randomInt(min, max);
  if (a < b) [a, b] = [b, a];
  if (a === b) a += 1;
  const template = randomChoice(scenario === 'cat' ? CAT_SUB_TEMPLATES : ROCKET_SUB_TEMPLATES);
  const built = template(a, b);
  return {
    type: 'whole-subtraction',
    context: built.text,
    question: `${a} - ${b} = ?`,
    operands: { a: { num: a, den: 1 }, b: { num: b, den: 1 } },
    answer: { num: a - b, den: 1 },
    visual: { kind: 'count', items: built.items, counts: [a, b], op: '-' },
    operation: '-',
    difficulty,
  };
}

function generateMultiplication(grade, difficulty, scenario) {
  const [[minA, maxA], [minB, maxB]] = rangeForMult(grade, difficulty);
  const a = randomInt(minA, maxA);
  const b = randomInt(minB, maxB);
  const template = randomChoice(scenario === 'cat' ? CAT_MULT_TEMPLATES : ROCKET_MULT_TEMPLATES);
  const built = template(a, b);
  return {
    type: 'whole-multiplication',
    context: built.text,
    question: `${a} × ${b} = ?`,
    operands: { a: { num: a, den: 1 }, b: { num: b, den: 1 } },
    answer: { num: a * b, den: 1 },
    visual: { kind: 'count', items: built.items, counts: [a, b], op: '×' },
    operation: '×',
    difficulty,
  };
}

function generateDivision(grade, difficulty, scenario) {
  const divisor = randomInt(2, grade >= 4 ? 12 : 9);
  const quotient = randomInt(2, grade >= 4 ? 12 : 9);
  const dividend = divisor * quotient;
  const template = randomChoice(scenario === 'cat' ? CAT_DIV_TEMPLATES : ROCKET_DIV_TEMPLATES);
  const built = template(dividend, divisor);
  return {
    type: 'whole-division',
    context: built.text,
    question: `${dividend} ÷ ${divisor} = ?`,
    operands: { a: { num: dividend, den: 1 }, b: { num: divisor, den: 1 } },
    answer: { num: quotient, den: 1 },
    visual: { kind: 'count', items: built.items, counts: [dividend, divisor], op: '÷' },
    operation: '÷',
    difficulty,
  };
}

export function generateWholeProblem(grade, difficulty, scenario) {
  const types = ['addition', 'subtraction'];
  if (grade >= 3) {
    types.push('multiplication');
    if (difficulty >= 2) types.push('division');
  }
  const type = randomChoice(types);
  switch (type) {
    case 'addition': return generateAddition(grade, difficulty, scenario);
    case 'subtraction': return generateSubtraction(grade, difficulty, scenario);
    case 'multiplication': return generateMultiplication(grade, difficulty, scenario);
    case 'division': return generateDivision(grade, difficulty, scenario);
  }
}

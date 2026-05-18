import { randomInt, randomChoice, simplifyFraction, formatMixed, lcm } from '../utils/math-utils.js';

const DENOMINATORS_BY_DIFFICULTY = {
  1: [2, 4],
  2: [2, 3, 4, 6],
  3: [2, 3, 4, 5, 6, 8],
  4: [2, 3, 4, 5, 6, 8, 10, 12],
  5: [2, 3, 4, 5, 6, 7, 8, 9, 10, 12],
};

const CAT_ADD_TEMPLATES = [
  (a, b) => `Your kitten needs ${a} cup of tuna mixed with ${b} cup of chicken. How much food in total?`,
  (a, b) => `Mix ${a} teaspoon of medicine with ${b} teaspoon of water for kitty's dose. What's the total?`,
  (a, b) => `Kitty ate ${a} of her breakfast and ${b} of her lunch. How much did she eat altogether?`,
  (a, b) => `Pour ${a} cup of milk and ${b} cup of broth into kitty's bowl. How much liquid total?`,
  (a, b) => `Your cat needs ${a} scoop of dry food and ${b} scoop of wet food. How much food altogether?`,
];

const CAT_SUB_TEMPLATES = [
  (a, b) => `Kitty had ${a} cup of food but only ate ${b} cup. How much is left?`,
  (a, b) => `You prepared ${a} cup of milk but kitty spilled ${b} cup. How much milk remains?`,
  (a, b) => `The medicine bottle has ${a} teaspoon left. Kitty needs ${b} teaspoon per dose. How much will remain after one dose?`,
  (a, b) => `You bought ${a} pound of cat treats. Kitty ate ${b} pound today. How much is left?`,
];

const CAT_MULT_TEMPLATES = [
  (a, b) => `Each meal needs ${a} cup of food. Kitty eats ${b} meals today. How much food total?`,
  (a, b) => `The recipe calls for ${a} teaspoon of supplement. You need to make ${b} batches. How much supplement in total?`,
  (a, b) => `Kitty drinks ${a} cup of water each time. She drank ${b} times today. Total water?`,
];

const ROCKET_ADD_TEMPLATES = [
  (a, b) => `Tank A has ${a} gallons of fuel and Tank B has ${b} gallons. What's the total fuel supply?`,
  (a, b) => `Circuit A needs ${a} amps and Circuit B needs ${b} amps. Total power required?`,
  (a, b) => `Cable section A is ${a} meters and section B is ${b} meters. Total cable length needed?`,
  (a, b) => `The payload weighs ${a} tons and the equipment adds ${b} tons. Total weight?`,
  (a, b) => `You loaded ${a} kilograms of supplies and ${b} kilograms of instruments. Total cargo weight?`,
];

const ROCKET_SUB_TEMPLATES = [
  (a, b) => `The fuel tank holds ${a} gallons but ${b} gallons leaked. How much fuel remains?`,
  (a, b) => `You have ${a} meters of cable but used ${b} meters already. How much is left?`,
  (a, b) => `The battery was at ${a} charge units. Launch prep used ${b} units. Remaining charge?`,
  (a, b) => `Maximum payload is ${a} tons. Equipment weighs ${b} tons. How much room for cargo?`,
];

const ROCKET_MULT_TEMPLATES = [
  (a, b) => `Each thruster needs ${a} gallons of fuel. The rocket has ${b} thrusters. Total fuel needed?`,
  (a, b) => `Each wire bundle uses ${a} meters of cable. You need ${b} bundles. Total cable?`,
  (a, b) => `Each solar panel generates ${a} kilowatts. The rocket has ${b} panels. Total power?`,
];

function getDenominators(difficulty) {
  return DENOMINATORS_BY_DIFFICULTY[difficulty] || DENOMINATORS_BY_DIFFICULTY[3];
}

function generateAddition(grade, difficulty, scenario) {
  const denoms = getDenominators(difficulty);
  let den1 = randomChoice(denoms);
  let den2 = randomChoice(denoms);

  if (grade === 4) {
    den2 = den1;
  }

  let num1 = randomInt(1, den1 - 1);
  let num2 = randomInt(1, den2 - 1);

  const commonDen = lcm(den1, den2);
  const ansNum = num1 * (commonDen / den1) + num2 * (commonDen / den2);
  const answer = simplifyFraction(ansNum, commonDen);

  const a = formatMixed(num1, den1);
  const b = formatMixed(num2, den2);

  const templates = scenario === 'cat' ? CAT_ADD_TEMPLATES : ROCKET_ADD_TEMPLATES;

  return {
    type: 'fraction-addition',
    context: randomChoice(templates)(a, b),
    question: `${a} + ${b} = ?`,
    operands: { a: { num: num1, den: den1 }, b: { num: num2, den: den2 } },
    answer,
    operation: '+',
    difficulty,
  };
}

function generateSubtraction(grade, difficulty, scenario) {
  const denoms = getDenominators(difficulty);
  let den1 = randomChoice(denoms);
  let den2 = randomChoice(denoms);

  if (grade === 4) {
    den2 = den1;
  }

  let num1 = randomInt(1, den1 - 1);
  let num2 = randomInt(1, den2 - 1);

  const commonDen = lcm(den1, den2);
  let val1 = num1 * (commonDen / den1);
  let val2 = num2 * (commonDen / den2);

  if (val1 < val2) {
    [num1, num2] = [num2, num1];
    [den1, den2] = [den2, den1];
    [val1, val2] = [val2, val1];
  }

  if (val1 === val2) {
    num1 = Math.min(num1 + 1, den1);
    val1 = num1 * (commonDen / den1);
  }

  const ansNum = val1 - val2;
  const answer = simplifyFraction(ansNum, commonDen);

  const a = formatMixed(num1, den1);
  const b = formatMixed(num2, den2);

  const templates = scenario === 'cat' ? CAT_SUB_TEMPLATES : ROCKET_SUB_TEMPLATES;

  return {
    type: 'fraction-subtraction',
    context: randomChoice(templates)(a, b),
    question: `${a} - ${b} = ?`,
    operands: { a: { num: num1, den: den1 }, b: { num: num2, den: den2 } },
    answer,
    operation: '-',
    difficulty,
  };
}

function generateMultiplication(grade, difficulty, scenario) {
  const denoms = getDenominators(Math.max(1, difficulty - 1));
  const den1 = randomChoice(denoms);
  const num1 = randomInt(1, den1 - 1);

  let wholeNum;
  if (difficulty <= 2) {
    wholeNum = randomInt(2, 5);
  } else {
    wholeNum = randomInt(2, 8);
  }

  const ansNum = num1 * wholeNum;
  const answer = simplifyFraction(ansNum, den1);

  const a = formatMixed(num1, den1);
  const b = `${wholeNum}`;

  const templates = scenario === 'cat' ? CAT_MULT_TEMPLATES : ROCKET_MULT_TEMPLATES;

  return {
    type: 'fraction-multiplication',
    context: randomChoice(templates)(a, b),
    question: `${a} × ${b} = ?`,
    operands: { a: { num: num1, den: den1 }, b: { num: wholeNum, den: 1 } },
    answer,
    operation: '×',
    difficulty,
  };
}

export function generateFractionProblem(grade, difficulty, scenario) {
  const types = ['addition', 'subtraction'];
  if (grade >= 5 && difficulty >= 2) {
    types.push('multiplication');
  }

  const type = randomChoice(types);

  switch (type) {
    case 'addition': return generateAddition(grade, difficulty, scenario);
    case 'subtraction': return generateSubtraction(grade, difficulty, scenario);
    case 'multiplication': return generateMultiplication(grade, difficulty, scenario);
  }
}

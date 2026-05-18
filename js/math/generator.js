import { generateFractionProblem } from './fractions.js';
import { generateWholeProblem } from './whole-numbers.js';
import { generateDecimalProblem } from './decimals.js';

export function generateProblem(topic, grade, difficulty, scenario) {
  switch (topic) {
    case 'whole': return generateWholeProblem(grade, difficulty, scenario);
    case 'fractions': return generateFractionProblem(grade, difficulty, scenario);
    case 'decimals': return generateDecimalProblem(grade, difficulty, scenario);
    case 'mixed': {
      const pool = ['whole'];
      if (grade >= 3) pool.push('whole');
      if (grade >= 4) pool.push('fractions');
      if (grade >= 5) pool.push('fractions', 'decimals');
      if (grade >= 6) pool.push('decimals');
      const pick = pool[Math.floor(Math.random() * pool.length)];
      return generateProblem(pick, grade, difficulty, scenario);
    }
    default:
      return generateWholeProblem(grade, difficulty, scenario);
  }
}

export const TOPICS_BY_GRADE = {
  2: [
    { id: 'whole', name: 'Numbers', icon: '🔢', description: 'Add and subtract within 100' },
    { id: 'mixed', name: 'Mixed Practice', icon: '🎯', description: 'A bit of everything' },
  ],
  3: [
    { id: 'whole', name: 'Numbers', icon: '🔢', description: 'Add, subtract, multiply, divide' },
    { id: 'mixed', name: 'Mixed Practice', icon: '🎯', description: 'A bit of everything' },
  ],
  4: [
    { id: 'whole', name: 'Numbers', icon: '🔢', description: 'Multi-digit math' },
    { id: 'fractions', name: 'Fractions', icon: '🍕', description: 'Add and subtract fractions' },
    { id: 'mixed', name: 'Mixed Practice', icon: '🎯', description: 'A bit of everything' },
  ],
  5: [
    { id: 'whole', name: 'Numbers', icon: '🔢', description: 'Large numbers and division' },
    { id: 'fractions', name: 'Fractions', icon: '🍕', description: 'Unlike denominators and multiply' },
    { id: 'decimals', name: 'Decimals', icon: '💧', description: 'Decimal operations' },
    { id: 'mixed', name: 'Mixed Practice', icon: '🎯', description: 'A bit of everything' },
  ],
  6: [
    { id: 'whole', name: 'Numbers', icon: '🔢', description: 'Multi-digit, large numbers' },
    { id: 'fractions', name: 'Fractions', icon: '🍕', description: 'All fraction operations' },
    { id: 'decimals', name: 'Decimals & %', icon: '💧', description: 'Decimals and percentages' },
    { id: 'mixed', name: 'Mixed Practice', icon: '🎯', description: 'A bit of everything' },
  ],
};

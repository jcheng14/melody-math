import { simplifyFraction } from '../utils/math-utils.js';

export function parseAnswer(input) {
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Try "whole num/den" (mixed number like "1 3/4")
  const mixedMatch = trimmed.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (mixedMatch) {
    const whole = parseInt(mixedMatch[1]);
    const num = parseInt(mixedMatch[2]);
    const den = parseInt(mixedMatch[3]);
    if (den === 0) return null;
    const sign = whole < 0 ? -1 : 1;
    return { num: sign * (Math.abs(whole) * den + num), den };
  }

  // Try "num/den" (fraction like "3/4")
  const fracMatch = trimmed.match(/^(-?\d+)\s*\/\s*(\d+)$/);
  if (fracMatch) {
    const num = parseInt(fracMatch[1]);
    const den = parseInt(fracMatch[2]);
    if (den === 0) return null;
    return { num, den };
  }

  // Try whole number
  const wholeMatch = trimmed.match(/^(-?\d+)$/);
  if (wholeMatch) {
    return { num: parseInt(wholeMatch[1]), den: 1 };
  }

  // Try decimal
  const decMatch = trimmed.match(/^(-?\d*\.?\d+)$/);
  if (decMatch) {
    const decimal = parseFloat(decMatch[1]);
    const precision = (decMatch[1].split('.')[1] || '').length;
    const den = Math.pow(10, precision);
    const num = Math.round(decimal * den);
    return { num, den };
  }

  return null;
}

export function checkFractionAnswer(userInput, correctAnswer) {
  const parsed = typeof userInput === 'string' ? parseAnswer(userInput) : userInput;
  if (!parsed) return false;

  const userSimplified = simplifyFraction(parsed.num, parsed.den);
  const correctSimplified = simplifyFraction(correctAnswer.num, correctAnswer.den);

  return userSimplified.num === correctSimplified.num &&
         userSimplified.den === correctSimplified.den;
}

export function checkFractionParts(numInput, denInput, correctAnswer) {
  const num = parseInt(numInput);
  const den = parseInt(denInput);
  if (isNaN(num) || isNaN(den) || den === 0) return false;
  return checkFractionAnswer({ num, den }, correctAnswer);
}

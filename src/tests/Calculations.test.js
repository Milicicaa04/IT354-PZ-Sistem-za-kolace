import { describe, it, expect } from 'vitest';

const calculateNutrition = (sastojciIds, allIngredients) => {
  let totalCalories = 0;
  let totalWeight = 0;
  
  if (!sastojciIds) return { totalCalories: 0, totalWeight: 0 };
  
  sastojciIds.forEach(id => {
    const ing = allIngredients.find(i => i.id == id); 
    if (ing) {
      totalCalories += ing.kalorije;
      const grams = parseInt(ing.gramaza) || 0; 
      totalWeight += grams;
    }
  });
  return { totalCalories, totalWeight };
};

describe('Kalkulator Nutrijenata', () => {
  const mockSastojci = [
    { id: 1, naziv: 'Šećer', gramaza: '100g', kalorije: 400 },
    { id: 2, naziv: 'Jaja', gramaza: '50g', kalorije: 70 },
  ];

  it('treba tačno da sabere kalorije i gramažu', () => {
    const result = calculateNutrition([1, 2], mockSastojci);
    expect(result.totalCalories).toBe(470); 
    expect(result.totalWeight).toBe(150);  
  });

  it('treba da vrati nulu ako nema sastojaka', () => {
    const result = calculateNutrition([], mockSastojci);
    expect(result.totalCalories).toBe(0);
  });
});
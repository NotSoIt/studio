export type Gender = 'male' | 'female';

export interface UserProfile {
  weight: number; // kg
  height: number; // cm
  age: number;
  gender: Gender;
  activityLevel: number; // multiplier
}

export interface MacroNutrients {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface FoodEntry extends MacroNutrients {
  id: string;
  name: string;
  quantity: string;
  timestamp: number;
}

// Mifflin-St Jeor Equation
export function calculateBMR(profile: UserProfile): number {
  const { weight, height, age, gender } = profile;
  const s = gender === 'male' ? 5 : -161;
  return 10 * weight + 6.25 * height - 5 * age + s;
}

export function calculateDailyBudget(bmr: number, activityLevel: number = 1.2): number {
  return Math.round(bmr * activityLevel);
}

// Mock function to "estimate" nutrition based on food name/quantity
// In a real app, this would query a database like USDA or Nutritionix
export function estimateNutrition(name: string, quantity: string): MacroNutrients {
  const lowercaseName = name.toLowerCase();
  
  // Very crude heuristic for demo purposes
  let baseCalories = 150;
  let protein = 5;
  let carbs = 20;
  let fats = 5;

  if (lowercaseName.includes('oatmeal')) {
    baseCalories = 160; protein = 6; carbs = 28; fats = 3;
  } else if (lowercaseName.includes('milk')) {
    baseCalories = 120; protein = 8; carbs = 12; fats = 5;
  } else if (lowercaseName.includes('blueberries')) {
    baseCalories = 80; protein = 1; carbs = 21; fats = 0.5;
  } else if (lowercaseName.includes('chicken')) {
    baseCalories = 230; protein = 31; carbs = 0; fats = 12;
  } else if (lowercaseName.includes('egg')) {
    baseCalories = 70; protein = 6; carbs = 0.5; fats = 5;
  } else if (lowercaseName.includes('salad')) {
    baseCalories = 50; protein = 2; carbs = 10; fats = 0;
  } else if (lowercaseName.includes('pizza')) {
    baseCalories = 285; protein = 12; carbs = 36; fats = 10;
  }

  // Multiply by quantity factor (very rough)
  let factor = 1;
  const q = quantity.toLowerCase();
  if (q.includes('large') || q.includes('big') || q.includes('bowl')) factor = 1.5;
  if (q.includes('small') || q.includes('handful') || q.includes('splash')) factor = 0.5;
  if (q.includes('cup')) factor = 1.2;

  return {
    calories: Math.round(baseCalories * factor),
    protein: Math.round(protein * factor),
    carbs: Math.round(carbs * factor),
    fats: Math.round(fats * factor),
  };
}

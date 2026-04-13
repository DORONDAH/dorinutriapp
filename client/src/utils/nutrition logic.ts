export const calculateTDEE = (
  weight: number,
  height: number,
  age: number,
  gender: 'male' | 'female',
  activityLevel: number
) => {
  // Mifflin-St Jeor Equation
  let bmr = 10 * weight + 6.25 * height - 5 * age;
  if (gender === 'male') {
    bmr += 5;
  } else {
    bmr -= 161;
  }
  return Math.round(bmr * activityLevel);
};

export const calculateMacros = (targetCalories: number, goal: 'lose' | 'maintain' | 'gain') => {
  let calories = targetCalories;
  if (goal === 'lose') calories -= 500;
  if (goal === 'gain') calories += 500;

  // Standard high-protein split: 30% P, 40% C, 30% F
  return {
    calories,
    protein: Math.round((calories * 0.3) / 4),
    carbs: Math.round((calories * 0.4) / 4),
    fat: Math.round((calories * 0.3) / 9),
  };
};

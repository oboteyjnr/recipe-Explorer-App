const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const fetchRecipes = async (firstLetter = 'a') => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/search.php?f=${firstLetter}`
    );
    const data = await response.json();
    return data.meals || [];
  } catch (error) {
    console.error('Error fetching recipes:', error);
    return [];
  }
};

export const getRecipeDetails = async (idMeal) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/lookup.php?i=${idMeal}`
    );
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
  } catch (error) {
    console.error('Error fetching recipe details:', error);
    return null;
  }
};

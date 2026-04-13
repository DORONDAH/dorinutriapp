import axios from 'axios';

export const searchFood = async (query: string) => {
  const response = await axios.get(`https://world.openfoodfacts.org/cgi/search.pl`, {
    params: {
      search_terms: query,
      search_simple: 1,
      action: 'process',
      json: 1,
      page_size: 20,
    },
  });

export const getProductByBarcode = async (barcode: string) => {
  const response = await axios.get(`https://world.openfoodfacts.org/api/v0/product/${barcode}.json`);
  if (response.data.status === 0) return null;

  const p = response.data.product;
  return {
    id: p._id,
    name: p.product_name || 'Unknown Food',
    brand: p.brands,
    calories: p.nutriments['energy-kcal_100g'] || 0,
    protein: p.nutriments.proteins_100g || 0,
    carbs: p.nutriments.carbohydrates_100g || 0,
    fat: p.nutriments.fat_100g || 0,
    image: p.image_url,
  };
};


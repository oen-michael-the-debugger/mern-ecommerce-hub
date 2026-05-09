const categories = ['Laptops', 'Phones', 'Wearables', 'Audio'];
const brands = ['Apple', 'Samsung', 'Sony', 'Dell', 'Logitech', 'Asus'];

export const gadgets = Array.from({ length: 60 }, (_, i) => {
  const category = categories[i % categories.length];
  const brand = brands[i % brands.length];
  
  // Dynamic Unsplash IDs based on category for variety
  const imageIds = {
    Laptops: 'photo-1496181133206-80ce9b88a853',
    Phones: 'photo-1511707171634-5f897ff02aa9',
    Wearables: 'photo-1523275335684-37898b6baf30',
    Audio: 'photo-1505740420928-5e560c06d30e'
  };

  return {
    id: i + 1,
    name: `${brand} ${category.slice(0, -1)} Gen-${i + 1}`,
    price: Math.floor(Math.random() * (1500 - 50) + 50),
    category: category,
    featured: i < 6, // First 6 items are featured
    image: `https://images.unsplash.com/${imageIds[category]}?auto=format&fit=crop&w=800&q=80`,
    desc: `High-performance ${brand} device with latest features and 2-year warranty.`
  };
});
const Product = require('../models/productModel');

const categoryGalleries = {
  Laptops: [
    "https://images.unsplash.com/photo-1517336714460-4573295c067d",
    "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9",
    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef",
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
  ],
  Phones: [
    "https://images.unsplash.com/photo-1696446701796-da61225697cc",
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd",
    "https://images.unsplash.com/photo-1523206489230-c012c64b2b48"
  ],
  Audio: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944",
    "https://images.unsplash.com/photo-1546435770-a3e426da471b"
  ],
  Wearables: [
    "https://images.unsplash.com/photo-1434493907317-a46b53b81882",
    "https://images.unsplash.com/photo-1551816230-ef5deaed4a26",
    "https://images.unsplash.com/photo-1508685096489-7aac291ba59e",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  ]
};

const stores = ["Circuit City", "ElectroHub", "TechNova", "Audio Direct", "Future Systems", "Digital Den", "The Spec Sheet", "Silicon Valley Store", "Power Up", "Byte Me"];
const categories = ["Laptops", "Phones", "Audio", "Wearables"];

const generateOneHundredFiftyGadgets = (userId) => {
  let finalGadgets = [];

  for (let i = 0; i < 150; i++) {
    const category = categories[i % categories.length];
    const store = stores[i % stores.length];
    const gallery = categoryGalleries[category]; // Pick the right photos for the category

    finalGadgets.push({
      user: userId,
      name: `Omni Gear ${category} ${i + 1}`,
      description: `Premium high-performance ${category} unit from the ElectroHub signature collection. Engineered for elite users.`,
      price: Math.floor(Math.random() * (2500 - 200) + 200),
      category: category,
      image: gallery[0], // Main image is the first one in the gallery
      gallery: gallery,  // THIS UPDATES THE ARRAY IN DB
      stock: Math.floor(Math.random() * 40) + 5,
      storeName: store,
      rating: (Math.random() * (5.0 - 4.0) + 4.0).toFixed(1),
      numReviews: Math.floor(Math.random() * 100),
      specs: [
        { label: "Model Year", value: "2026" },
        { label: "Build Material", value: "Aerospace Grade" },
        { label: "Connectivity", value: "Hub-Sync Wireless" }
      ]
    });
  }
  return finalGadgets;
};

const seedProducts = async (userId) => {
  try {
    await Product.deleteMany();
    const gadgets = generateOneHundredFiftyGadgets(userId);
    await Product.insertMany(gadgets);
    return { success: true, count: gadgets.length };
  } catch (error) {
    throw new Error(error.message);
  }
};

module.exports = { seedProducts };
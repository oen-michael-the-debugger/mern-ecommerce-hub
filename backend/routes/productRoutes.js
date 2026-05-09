const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect } = require('../middleware/authMiddleware');

// @desc Get all products (Filtered by Store AND/OR Category)
router.get('/', async (req, res) => {
  try {
    const { category, store } = req.query;
    let query = {};
    
    // Logic: If both are provided, MongoDB finds products that match BOTH criteria.
    if (category && category !== 'null') query.category = category;
    if (store && store !== 'null') query.storeName = store;

    const products = await Product.find(query).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server Error: Could not fetch products." });
  }
});

// @desc    Get unique list of all Mini Stores (Rooms)
router.get('/stores', async (req, res) => {
  try {
    const stores = await Product.distinct('storeName');
    res.json(stores);
  } catch (err) {
    res.status(500).json({ message: "Error fetching stores" });
  }
});

// @desc    Get products for the logged-in seller
router.get('/mystore', protect, async (req, res) => {
  const products = await Product.find({ user: req.user._id });
  res.json(products);
});


const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
router.get("/:id",getProductById)

// @desc    Create a new product with "Room" name
const createProduct = async (req, res) => {
  try {
    const { 
      name, price, description, category, 
      stock, storeName, image, gallery, specs 
    } = req.body;

    const product = new Product({
      user: req.user._id, // Assumes you have auth middleware
      name,
      price,
      description,
      category,
      stock,
      storeName,
      image,
      gallery, // Should be array of strings
      specs    // Should be array of objects {label, value}
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
router.post('/', protect, createProduct);


// @desc    SEEDER: Create 10 stores with 15 products each
router.post('/seed-marketplace', async (req, res) => {
  const storeNames = [
    "Titan Tech", "Nova Audio", "Silicon Mini", "Apex Laptops", 
    "Pixel Perfect", "Circuit City", "Future Wear", "Gadget Grove", 
    "Neural Nets", "Omni Gear"
  ];
  const categories = ['Laptops', 'Phones', 'Wearables', 'Audio'];
  
  try {
    // Note: Replace the ID below with your actual User ID from MongoDB
    const userId = "65f1234567890abcdef12345"; 
    let seededProducts = [];

    storeNames.forEach(store => {
      for (let i = 1; i <= 15; i++) {
        seededProducts.push({
          user: userId,
          name: `${store} ${categories[i % 4]} ${i}`,
          price: Math.floor(Math.random() * 900) + 100,
          description: `Premium gadget from the ${store} collection.`,
          image: `https://picsum.photos/seed/${store}${i}/600/400`,
          category: categories[i % 4],
          storeName: store,
          stock: 15
        });
      }
    });

    await Product.deleteMany({}); // Optional: Clear old data first
    await Product.insertMany(seededProducts);
    res.json({ message: "150 products across 10 stores created successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Optional: Check if the user deleting it is the one who created it
    if (product.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized to delete this gear' });
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product removed from the Hub' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error: Could not delete product' });
  }
});

module.exports = router;
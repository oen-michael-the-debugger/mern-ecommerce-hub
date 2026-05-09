const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  // The Seller (User who created the product)
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  name: { 
    type: String, 
    required: true,
    trim: true 
  },
  image: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String, 
    required: true 
  },
  category: { 
    type: String, 
    required: true 
  },
  price: { 
    type: Number, 
    required: true,
    default: 0 
  },
  stock: { 
    type: Number, 
    required: true, 
    default: 0 
  },
  storeName: { 
    type: String, 
    required: true 
  },
  
  // --- NEW FIELDS FOR PRODUCT DETAILS PAGE ---
  
  // Technical Blueprint Table
  // Example: [{ label: "Processor", value: "M2 Max" }]
  specs: [
    {
      label: { type: String },
      value: { type: String }
    }
  ],

  // Social Proof & Metrics
  rating: { 
    type: Number, 
    default: 0 
  },
  numReviews: { 
    type: Number, 
    default: 0 
  },

  // Optional: For handling multiple images in the gallery later
  gallery: [String], 

}, { 
  timestamps: true 
});

// Create an index for searching products by name or category
productSchema.index({ name: 'text', category: 'text' });

module.exports = mongoose.model('Product', productSchema);
// backend/routes/products.js
const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

const products = [
  { 
    id: 1, 
    name: 'Classic Denim Jacket', 
    price: 89.99, 
    category: 'men', 
    imageFilename: 'Classic-Denim-Jacket.jpg', // ✓ Correct
    description: 'Classic black denim jacket - timeless style'
  },


  { 
    id: 2, 
    name: 'Leather Boots', 
    price: 149.99, 
    category: 'men', 
    imageFilename: 'Leather-Boots.jpg', // ✓ Changed from leather-boots.jpg
    description: 'Genuine leather boots - durable and stylish'
  },
  { 
    id: 3, 
    name: 'Floral Dress', 
    price: 69.99, 
    category: 'women', 
    imageFilename: 'Floral-Dress.jpg', // ✓ Changed from floral-dress.jpg
    description: 'Beautiful floral print dress - perfect for summer'
  },
  { 
    id: 4, 
    name: 'Cashmere Sweater', 
    price: 129.99, 
    category: 'women', 
    imageFilename: 'Cashmere-Sweater.jpg', // ✓ Changed from cashmere-sweater.jpg
    description: 'Soft cashmere sweater - luxurious and warm'
  },
  
  { 
    id: 5, 
    name: 'Hoodie', 
    price: 59.99, 
    category: 'men', 
    imageFilename: 'Hoodie.jpg', // ✓ Changed from hoodie.jpg
    description: 'Comfortable cotton hoodie - casual wear'
  },

{ 
    id: 6, 
    name: 'Slim-Fit-T-Shirt', 
    price: 19.99, 
    category: 'men', 
    imageFilename: 'Slim-Fit-T-Shirt.jpg', // ✓ Changed from hoodie.jpg
    description: 'Comfortable T-shirt - casual wear'
  },


  { 
    id: 7, 
    name: 'Formal-Blazer', 
    price: 64.99, 
    category: 'men', 
    imageFilename: 'Formal-Blazer.jpg', // ✓ Changed from hoodie.jpg
    description: 'Comfortable office wears - casual wear'
  },


  { 
    id: 8, 
    name: 'Cargo Trousers', 
    price: 34.99, 
    category: 'men', 
    imageFilename: 'Cargo-Trousers.jpg', // ✓ Changed from hoodie.jpg
    description: 'Stylish and practical trousers with multiple pockets - casual wear'
  },

  { 
    id: 9, 
    name: 'Polo Shirt', 
    price: 24.99, 
    category: 'men', 
    imageFilename: 'Polo-Shirt.jpg', // ✓ Changed from hoodie.jpg
    description: 'A Smart shirt suitable for both casual and semi-formal events - casual wear'
  },

  { 
    id: 10, 
    name: 'Chinos Trousers', 
    price: 39.99, 
    category: 'men', 
    imageFilename: 'Chinos-Trousers.jpg', // ✓ Changed from hoodie.jpg
    description: 'Fashionable trousers that pair well with shirts and T-shirts - casual wear'
  },

  { 
    id: 11, 
    name: 'Sneakers', 
    price: 45.99, 
    category: 'men', 
    imageFilename: 'Sneakers.jpg', // ✓ Changed from hoodie.jpg
    description: 'Trendy footwear for everyday comfort and style - casual wear'
  },

  { 
    id: 12, 
    name: 'Silk Blouse', 
    price: 79.99, 
    category: 'women', 
    imageFilename: 'Silk-Blouse.jpg', // ✓ Changed from silk-blouse.jpg
    description: 'Elegant silk blouse - professional and chic'
  },


  { 
    id: 13, 
    name: 'High Waist Jeans', 
    price: 42.95, 
    category: 'women', 
    imageFilename: 'High-Waist-Jeans.jpg', // ✓ Changed from silk-blouse.jpg
    description: 'Stylish and comfortable jeans - casual wear'
  },

  { 
    id: 14, 
    name: 'Leather Handbag', 
    price: 58.75, 
    category: 'women', 
    imageFilename: 'Leather-Handbag.jpg', // ✓ Changed from silk-blouse.jpg
    description: 'A fashionable handbag with ample space for daily essentials - Casual bag'
  },

  { 
    id: 15, 
    name: 'Pleated Midi Skirt', 
    price: 36.50, 
    category: 'women', 
    imageFilename: 'Pleated-Midi-Skirt.jpg', // ✓ Changed from silk-blouse.jpg
    description: 'An elegant skirt suitable for both formal and casual events'
  },

  { 
    id: 16, 
    name: 'Women Blazer', 
    price: 64.25, 
    category: 'women', 
    imageFilename: 'Women-Blazer.jpg', // ✓ Changed from silk-blouse.jpg
    description: 'A  tailored blazer that adds a sophisticated touch to office and smart - casual outfits'
  },

  { 
    id: 17, 
    name: 'Ankle Boots', 
    price: 72.80, 
    category: 'women', 
    imageFilename: 'Ankle-Boots.jpg', // ✓ Changed from silk-blouse.jpg
    description: 'Trendy and durable boots that pair well with dresses, skirts, and jeans'
  }, 

  { 
    id: 18, 
    name: 'Knit Cardigan', 
    price: 33.45, 
    category: 'women', 
    imageFilename: 'Knit-Cardigan.jpg', // ✓ Changed from silk-blouse.jpg
    description: 'A cozy and versatile cardigan ideal for layering during cool wather'
  },

  { 
    id: 19, 
    name: 'Sunglasses', 
    price: 49.99, 
    category: 'Accessories', 
    imageFilename: 'Sun-Glasses.jpg', // ✓ Changed from sunglasses.jpg
    description: 'Polarized sunglasses - UV protection'
  },
  { 
    id: 20, 
    name: 'Leather Bag', 
    price: 199.99, 
    category: 'Accessories', 
    imageFilename: 'Leather-Bag.jpg', // ✓ Changed from leather-bag.jpg
    description: 'Genuine leather handbag - spacious and elegant'
  },

  { 
    id: 21, 
    name: 'Wrist Watch', 
    price: 48.95, 
    category: 'Accessories', 
    imageFilename: 'Wrist-Watch.jpg', // ✓ Changed from silk-blouse.jpg
    description: 'A stylish and durable watch that compliments both casual and formal outfits'
  }, 

  { 
    id: 22, 
    name: 'Gold Plated Necklace', 
    price: 29.75, 
    category: 'Accessories', 
    imageFilename: 'Gold-Plated-Necklace.jpg', // ✓ Changed from silk-blouse.jpg
    description: 'An elegant necklace designed to add a touch of sophistication to any look'
  }, 

{ 
    id: 23, 
    name: 'Leather Belt', 
    price: 24.50, 
    category: 'Accessories', 
    imageFilename: 'Leather-Belt.jpg', // ✓ Changed from silk-blouse.jpg
    description: 'A premium quality belt suitable for jeans, trousers, and formal wear.'
  }, 

  { 
    id: 24, 
    name: 'Baseball Cap', 
    price: 18.99, 
    category: 'Accessories', 
    imageFilename: 'Baseball-Caps.jpg', // ✓ Changed from silk-blouse.jpg
    description: 'A trendy and comfortable cap that provides both style and sun protection.'
  }, 

  { 
    id: 25, 
    name: 'Hoop Earrings', 
    price: 22.45, 
    category: 'Accessories', 
    imageFilename: 'Hoop-Earrings.jpg', // ✓ Changed from silk-blouse.jpg
    description: 'Classic hoop earrings crafted to enhance everyday and special occassions outfits.'
  }, 

{ 
    id: 26, 
    name: 'Silk Scarf', 
    price: 26.80, 
    category: 'Accessories', 
    imageFilename: 'Silk-Scarf.jpg', // ✓ Changed from silk-blouse.jpg
    description: 'A lightweight and fashionable scarf that can be styled in multiple ways.'
  }, 

{ 
    id: 27, 
    name: 'Wallet', 
    price: 31.25, 
    category: 'Accessories', 
    imageFilename: 'Wallet.jpg', // ✓ Changed from silk-blouse.jpg
    description: 'A compact and stylish wallet with multiple compartments for cards and cash.'
  }, 


];

const getFullImageUrl = (req, imageFilename) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  return `${baseUrl}/images/${imageFilename}`;
};

router.get('/', (req, res) => {
  const productsWithImages = products.map(product => ({
    id: product.id,
    name: product.name,
    price: product.price,
    category: product.category,
    description: product.description,
    colors: product.colors,
    sizes: product.sizes,
    image: getFullImageUrl(req, product.imageFilename)
  }));
  
  console.log('Sending products with images:', productsWithImages.map(p => p.image));
  res.json(productsWithImages);
});

router.get('/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);
  
  if (product) {
    res.json({
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description,
      colors: product.colors,
      sizes: product.sizes,
      image: getFullImageUrl(req, product.imageFilename)
    });
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

router.get('/category/:category', (req, res) => {
  const category = req.params.category;
  const filteredProducts = products.filter(p => p.category === category);
  
  const productsWithImages = filteredProducts.map(product => ({
    id: product.id,
    name: product.name,
    price: product.price,
    category: product.category,
    description: product.description,
    colors: product.colors,
    sizes: product.sizes,
    image: getFullImageUrl(req, product.imageFilename)
  }));
  
  res.json(productsWithImages);
});

module.exports = router;
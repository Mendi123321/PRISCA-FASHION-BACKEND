const express = require('express');
const cors = require('cors');
const dotenv= require('dotenv');

dotenv.config();



const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
console.log("Stripe key loaded:", process.env.STRIPE_SECRET_KEY?.slice(0, 10));
const nodemailer = require('nodemailer');

const path = require('path'); // For handling file paths
const fs = require('fs'); // For file system operations

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// IMPORTANT: Serve static images from the 'public/images' folder
// This makes images accessible at: http://localhost:5000/images/your-image.jpg
app.use('/images', express.static(path.join(__dirname, 'public/images')));

// Email configuration - REPLACE WITH YOUR APP PASSWORD
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS  // <-- MUST BE APP PASSWORD
  }
});

// Verify email on startup
transporter.verify((error, success) => {
  if (error) {
    console.log(' Email error:', error.message);
  } else {
    console.log(' Email ready');
  }
});

// ==================== PRODUCT DATA WITH IMAGES ====================
// Product data - Now includes image filenames instead of emojis
const products = [
  { 
    id: 1, 
    name: 'Classic Denim Jacket', 
    price: 89.99, 
    category: 'men', 
    imageFilename: 'Classic-Denim-Jacket.jpg', // ← Add your image file name
    description: 'Classic blue denim jacket - timeless style'
  },

  { 
    id: 2, 
    name: 'Leather Boots', 
    price: 149.99, 
    category: 'men', 
    imageFilename: 'Leather-Boots.jpg', // ← Add your image file name
    description: 'Genuine leather boots - durable and stylish'
  },

  { 
    id: 3, 
    name: 'Hoodie', 
    price: 59.99, 
    category: 'men', 
    imageFilename: 'Hoodie.jpg', // ✓ Changed from hoodie.jpg
    description: 'Comfortable cotton hoodie - casual wear'
  },

{ 
    id: 4, 
    name: 'Slim-Fit-T-Shirt', 
    price: 19.99, 
    category: 'men', 
    imageFilename: 'Slim-Fit-T-Shirt.jpg', // ✓ Changed from hoodie.jpg
    description: 'Comfortable T-shirt - casual wear'
  },


  { 
    id: 5, 
    name: 'Formal-Blazer', 
    price: 64.99, 
    category: 'men', 
    imageFilename: 'Formal-Blazer.jpg', // ✓ Changed from hoodie.jpg
    description: 'Comfortable office wears - casual wear'
  },


  { 
    id: 6, 
    name: 'Cargo Trousers', 
    price: 34.99, 
    category: 'men', 
    imageFilename: 'Cargo-Trousers.jpg', // ✓ Changed from hoodie.jpg
    description: 'Stylish and practical trousers with multiple pockets - casual wear'
  },

  { 
    id: 7, 
    name: 'Polo Shirt', 
    price: 24.99, 
    category: 'men', 
    imageFilename: 'Polo-Shirt.jpg', // ✓ Changed from hoodie.jpg
    description: 'A Smart shirt suitable for both casual and semi-formal events - casual wear'
  },

  { 
    id: 8, 
    name: 'Chinos Trousers', 
    price: 39.99, 
    category: 'men', 
    imageFilename: 'Chinos-Trousers.jpg', // ✓ Changed from hoodie.jpg
    description: 'Fashionable trousers that pair well with shirts and T-shirts - casual wear'
  },

  { 
    id: 9, 
    name: 'Sneakers', 
    price: 45.99, 
    category: 'men', 
    imageFilename: 'Sneakers.jpg', // ✓ Changed from hoodie.jpg
    description: 'Trendy footwear for everyday comfort and style - casual wear'
  },

  { 
    id: 10, 
    name: 'Floral Dress', 
    price: 69.99, 
    category: 'women', 
    imageFilename: 'Floral-Dress.jpg', // ← Add your image file name
    description: 'Beautiful floral print dress - perfect for summer'
  },

  { 
    id: 11, 
    name: 'Cashmere Sweater', 
    price: 129.99, 
    category: 'women', 
    imageFilename: 'Cashmere-Sweater.jpg', // ← Add your image file name
    description: 'Soft cashmere sweater - luxurious and warm'
  },

  { 
    id: 12, 
    name: 'Silk Blouse', 
    price: 79.99, 
    category: 'women', 
    imageFilename: 'Silk-Blouse.jpg', // ← Add your image file name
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
    imageFilename: 'Sun-Glasses.jpg', // ← Add your image file name
    description: 'Polarized sunglasses - UV protection'
  },

  { 
    id: 20, 
    name: 'Leather Bag', 
    price: 199.99, 
    category: 'Accessories', 
    imageFilename: 'Leather-Bag.jpg', // ← Add your image file name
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
    description: 'A compact and stylish wallet with multiple compartments for cards and cash.', 
  },


];

// Helper function to get full image URL
const getImageUrl = (req, imageFilename) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  return `${baseUrl}/images/${imageFilename}`;
};

const users = [];

// Register
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = users.find(u => u.email === email);

  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: 'User already exists'
    });
  }

  const user = {
    id: Date.now(),
    name,
    email,
    password
  };

  users.push(user);

  res.status(201).json({
    success: true,
    message: 'Registration successful',
    user
  });
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password'
    });
  }

  res.json({
    success: true,
    user
  });
});

// ==================== GET CURRENT USER ====================

app.get('/api/auth/me', (req, res) => {
  res.json({
    success: true,
    user: null
  });
});






// ==================== PRODUCT ROUTES ====================

// GET all products - Returns products with image URLs
app.get('/products', (req, res) => {
  console.log(' Products requested - sending', products.length, 'products with images');
  
  // Transform products to include full image URLs
  const productsWithImages = products.map(product => ({
    id: product.id,
    name: product.name,
    price: product.price,
    category: product.category,
    description: product.description,
    colors: product.colors,
    sizes: product.sizes,
    image: getImageUrl(req, product.imageFilename) // Add full image URL
  }));
  
  res.json(productsWithImages);
});

// GET product by ID
app.get('/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);
  
  if (product) {
    const productWithImage = {
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description,
      colors: product.colors,
      sizes: product.sizes,
      image: getImageUrl(req, product.imageFilename)
    };
    res.json(productWithImage);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// GET products by category
app.get('/products/category/:category', (req, res) => {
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
    image: getImageUrl(req, product.imageFilename)
  }));
  
  res.json(productsWithImages);
});






// ==================== CONTACT/EMAIL ROUTE ====================

// Contact route with email

app.post('/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Missing fields'
    });
  }

  try {
    await transporter.sendMail({
      from: `"Fashion Store" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `New Contact: ${subject || `Message from ${name}`}`,
      html: `
        <h3>New Contact Message</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject || 'No subject'}</p>
        <p>${message}</p>
      `
    });

    res.json({
      success: true,
      message: 'Message sent successfully'
    });

  } catch (error) {
    console.error('Email error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to send email'
    });
  }
});



  
  
// ==================== NEWSLETTER ROUTE (FIXED POSITION) ====================

app.post('/newsletter/subscribe', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Email is required'
    });
  }

  try {
    console.log('Newsletter subscription:', email);

    res.json({
      success: true,
      message: 'Subscribed successfully'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Subscription failed'
    });
  }
});



// ==================== IMAGE UPLOAD ROUTE (Optional) ====================

// If you want to upload images via API
const multer = require('multer');

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(__dirname, 'public/images');
    // Create directory if it doesn't exist
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    // Keep original filename or generate unique name
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// Upload product image endpoint
app.post('/upload-image', upload.single('productImage'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  
  const imageUrl = `${req.protocol}://${req.get('host')}/images/${req.file.filename}`;
  res.json({ 
    success: true, 
    message: 'Image uploaded successfully',
    filename: req.file.filename,
    imageUrl: imageUrl
  });
});

// ==================== HELPER ENDPOINTS ====================

// Get all available image files (for admin/debugging)
app.get('/images-list', (req, res) => {
  const imagesDir = path.join(__dirname, 'public/images');
  
  if (!fs.existsSync(imagesDir)) {
    return res.json({ images: [] });
  }
  
  const files = fs.readdirSync(imagesDir);
  const images = files.filter(file => {
    const ext = path.extname(file).toLowerCase();
    return ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext);
  });
  
  res.json({ 
    images: images,
    imageUrls: images.map(img => `${req.protocol}://${req.get('host')}/images/${img}`)
  });
});

// ==================== ROOT ROUTE ====================

app.get('/', (req, res) => {
  res.json({ 
    message: 'Fashion Store API is running! 🚀',
    endpoints: {
      products: 'GET /products - Get all products with images',
      productById: 'GET /products/:id - Get single product',
      productsByCategory: 'GET /products/category/:category - Get products by category',
      contact: 'POST /contact - Send contact message',
      uploadImage: 'POST /upload-image - Upload product image (admin)',
      imagesList: 'GET /images-list - List all uploaded images',
      staticImages: 'GET /images/:filename - Access static images'
    },
    example: {
      productImage: 'http://localhost:5000/images/denim-jacket.jpg',
      apiProducts: 'http://localhost:5000/products'
    }
  });
});


// Add this to your server.js - Debug endpoint to check images
app.get('/debug-images', (req, res) => {
  const fs = require('fs');
  const path = require('path');
  const imagesDir = path.join(__dirname, 'public/images');
  
  // Check if directory exists
  if (!fs.existsSync(imagesDir)) {
    return res.json({ 
      error: 'Images directory does NOT exist',
      expectedPath: imagesDir,
      solution: 'Create folder: mkdir -p ' + imagesDir
    });
  }
  
  // Get all files in directory
  const files = fs.readdirSync(imagesDir);
  
  // Filter for image files
  const imageFiles = files.filter(file => {
    const ext = path.extname(file).toLowerCase();
    return ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext);
  });
  
  // Check if specific required images exist
  const requiredImages = [
    'men-category.jpg', 'women-category.jpg', 'accessories-category.jpg', 'all-category.jpg',
    'denim-jacket.jpg', 'leather-boots.jpg', 'cashmere-sweater.jpg', 'sunglasses.jpg'
  ];
  
  const missingImages = requiredImages.filter(img => !imageFiles.includes(img));
  const foundImages = requiredImages.filter(img => imageFiles.includes(img));
  
  res.json({
    success: true,
    imagesDirectory: imagesDir,
    totalFiles: files.length,
    imageFiles: imageFiles,
    requiredImages: {
      found: foundImages,
      missing: missingImages
    },
    testUrls: foundImages.map(img => `http://localhost:5000/images/${img}`)
  });
});

// ==================== START SERVER ====================

// Create images directory on startup
const imagesDir = path.join(__dirname, 'public/images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
  console.log(' Created images directory:', imagesDir);
}

// Update your server.js payment route
app.post('/api/payment/create-payment-intent', async (req, res) => {
  try {
    console.log(' Payment request received:', req.body);
    
    let { amount } = req.body;

    // Validate amount
    amount = Number(amount);
    console.log(' Amount received:', amount);

    if (Number.isNaN(amount) || amount <= 0) {
      console.log(' Invalid amount:', amount);
      return res.status(400).json({
        error: "Invalid amount sent to server",
      });
    }

    // Ensure Stripe is initialized
    if (!stripe) {
      console.error(' Stripe not initialized');
      return res.status(500).json({
        error: "Payment service not configured"
      });
    }

    // Convert to cents and ensure it's an integer
    const amountInCents = Math.round(amount * 100);
    console.log(' Amount in cents:', amountInCents);

    // Create PaymentIntent with more options
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
      // Add these for better error handling
      metadata: {
        integration_check: 'accept_a_payment',
      },
    });

    console.log(' PaymentIntent created:', paymentIntent.id);
    console.log('   Status:', paymentIntent.status);

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });

  } catch (error) {
    console.error(' Stripe error details:', {
      message: error.message,
      type: error.type,
      code: error.code,
      statusCode: error.statusCode,
      stack: error.stack
    });

    // Send appropriate error response
    if (error.type === 'StripeCardError') {
      return res.status(400).json({
        error: error.message
      });
    } else if (error.type === 'StripeInvalidRequestError') {
      return res.status(400).json({
        error: 'Invalid request: ' + error.message
      });
    } else {
      return res.status(500).json({
        error: 'Payment processing failed: ' + error.message
      });
    }
  }
});


app.post('/api/payment/confirm-payment', async (req, res) => {
  try {
    const { paymentIntentId, paymentMethodId } = req.body;

    if (!paymentIntentId) {
      return res.status(400).json({
        error: 'PaymentIntent ID is required'
      });
    }

    // Retrieve the PaymentIntent first to check its status
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    
    console.log('PaymentIntent status:', paymentIntent.status);

    // Only confirm if it's in a confirmable state
    if (paymentIntent.status === 'requires_confirmation') {
      const confirmedIntent = await stripe.paymentIntents.confirm(
        paymentIntentId,
        paymentMethodId ? { payment_method: paymentMethodId } : {}
      );
      
      return res.json({
        success: true,
        paymentIntent: confirmedIntent
      });
    } else if (paymentIntent.status === 'succeeded') {
      return res.json({
        success: true,
        message: 'Payment already succeeded',
        paymentIntent
      });
    } else {
      return res.status(400).json({
        error: `Cannot confirm PaymentIntent with status: ${paymentIntent.status}`
      });
    }

  } catch (error) {
    console.error('Confirmation error:', error);
    res.status(500).json({
      error: error.message
    });
  }
});

// Add this to your server.js after the payment route

// ==================== ORDER MANAGEMENT ====================

// In-memory order storage (replace with database in production)
let orders = [];
let orderIdCounter = 1;

// Save order after successful payment
app.post('/api/orders/create', (req, res) => {
  try {
    const { userId, items, total, shipping, paymentIntentId } = req.body;

    if (!userId || !items || !total) {
      return res.status(400).json({
        success: false,
        message: 'Missing required order data'
      });
    }

    const order = {
      id: orderIdCounter++,
      userId: userId,
      items: items,
      total: total,
      shipping: shipping,
      paymentIntentId: paymentIntentId,
      status: 'completed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    orders.push(order);
    console.log(' Order created:', order.id);

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order: order
    });

  } catch (error) {
    console.error(' Error creating order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create order'
    });
  }
});

// Get all orders for a user
app.get('/api/orders/user/:userId', (req, res) => {
  try {
    const userId = parseInt(req.params.userId);
    
    const userOrders = orders
      .filter(order => order.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      orders: userOrders,
      totalOrders: userOrders.length
    });

  } catch (error) {
    console.error(' Error fetching orders:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders'
    });
  }
});

// Get a single order by ID
app.get('/api/orders/:orderId', (req, res) => {
  try {
    const orderId = parseInt(req.params.orderId);
    const order = orders.find(o => o.id === orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.json({
      success: true,
      order: order
    });

  } catch (error) {
    console.error(' Error fetching order:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order'
    });
  }
});


// Get order statistics for a user
app.get('/api/orders/stats/:userId', (req, res) => {
  try {
    const userId = parseInt(req.params.userId);
    
    const userOrders = orders.filter(order => order.userId === userId);
    const totalOrders = userOrders.length;
    const totalSpent = userOrders.reduce((sum, order) => sum + order.total, 0);
    const averageOrderValue = totalOrders > 0 ? totalSpent / totalOrders : 0;

    res.json({
      success: true,
      stats: {
        totalOrders,
        totalSpent,
        averageOrderValue,
        recentOrders: userOrders.slice(0, 5) // Last 5 orders
      }
    });

  } catch (error) {
    console.error(' Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch stats'
    });
  }
});

// Debug endpoint to view all orders (for development)
app.get('/api/orders/debug/all', (req, res) => {
  res.json({
    totalOrders: orders.length,
    orders: orders
  });
});








app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Image URL example: http://localhost:${PORT}/images/denim-jacket.jpg`);
  console.log(` Products API: http://localhost:${PORT}/products`);
  console.log(`Contact endpoint: POST http://localhost:${PORT}/contact`);
  console.log(`Image upload: POST http://localhost:${PORT}/upload-image`);
  console.log(`To add product images:`);
  console.log(`   1. Create folder: backend/public/images/`);
  console.log(`   2. Add images with these names:`);
  products.forEach(p => console.log(`      - ${p.imageFilename}`));
  console.log(`\n✅ Server ready!\n`);
});
// Newsletter Routes - Handles newsletter subscriptions
const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

// Path to subscribers data file
const SUBSCRIBERS_FILE = path.join(__dirname, '../data/subscribers.json');

// Helper function to read subscribers
const getSubscribers = () => {
  try {
    if (fs.existsSync(SUBSCRIBERS_FILE)) {
      return JSON.parse(fs.readFileSync(SUBSCRIBERS_FILE, 'utf8'));
    }
  } catch (error) {
    console.error('Error reading subscribers file:', error);
  }
  return [];
};

// Helper function to save subscribers
const saveSubscribers = (subscribers) => {
  try {
    const dataDir = path.join(__dirname, '../data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify(subscribers, null, 2));
  } catch (error) {
    console.error('Error saving subscribers:', error);
  }
};

// POST /newsletter/subscribe - Subscribe to newsletter
router.post('/subscribe', (req, res) => {
  console.log('📧 Newsletter subscription:', req.body.email);
  const { email } = req.body;
  
  if (!email) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email is required' 
    });
  }
  
  // Basic email validation
  if (!email.includes('@') || !email.includes('.')) {
    return res.status(400).json({ 
      success: false, 
      message: 'Invalid email format' 
    });
  }
  
  let subscribers = getSubscribers();
  
  // Check if already subscribed
  if (subscribers.find(s => s.email === email)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Already subscribed to our newsletter!' 
    });
  }
  
  // Add new subscriber
  subscribers.push({ 
    id: Date.now(), 
    email, 
    subscribedAt: new Date().toISOString() 
  });
  saveSubscribers(subscribers);
  
  console.log(`✅ New subscriber: ${email} (Total: ${subscribers.length})`);
  res.json({ 
    success: true, 
    message: 'Successfully subscribed to newsletter!' 
  });
});

// GET /newsletter/count - Get subscriber count
router.get('/count', (req, res) => {
  const subscribers = getSubscribers();
  res.json({ 
    success: true, 
    count: subscribers.length 
  });
});

module.exports = router;
const Product = require('../models/Product');
const User = require('../models/User');

const seedProducts = [
  // Tea Category
  { name: 'Regular Tea', category: 'Tea', price: 15, isAvailable: true },
  { name: 'Special Tea', category: 'Tea', price: 20, isAvailable: true },
  { name: 'Ginger Tea', category: 'Tea', price: 20, isAvailable: true },
  { name: 'Masala Tea', category: 'Tea', price: 25, isAvailable: true },
  { name: 'Cardamom Tea', category: 'Tea', price: 25, isAvailable: true },
  { name: 'Lemon Tea', category: 'Tea', price: 20, isAvailable: true },
  { name: 'Green Tea', category: 'Tea', price: 30, isAvailable: true },
  { name: 'Black Tea', category: 'Tea', price: 20, isAvailable: true },
  
  // Coffee Category
  { name: 'Regular Coffee', category: 'Coffee', price: 20, isAvailable: true },
  { name: 'Special Coffee', category: 'Coffee', price: 30, isAvailable: true },
  { name: 'Black Coffee', category: 'Coffee', price: 25, isAvailable: true },
  { name: 'Cold Coffee', category: 'Coffee', price: 40, isAvailable: true },
  { name: 'Filter Coffee', category: 'Coffee', price: 35, isAvailable: true },
  { name: 'Cappuccino', category: 'Coffee', price: 50, isAvailable: true },
  { name: 'Espresso', category: 'Coffee', price: 45, isAvailable: true },
  
  // Snacks Category
  { name: 'Samosa', category: 'Snacks', price: 15, isAvailable: true },
  { name: 'Vada', category: 'Snacks', price: 15, isAvailable: true },
  { name: 'Bread Omelette', category: 'Snacks', price: 35, isAvailable: true },
  { name: 'Bun Butter', category: 'Snacks', price: 20, isAvailable: true },
  { name: 'Biscuits', category: 'Snacks', price: 10, isAvailable: true },
  { name: 'Puff', category: 'Snacks', price: 20, isAvailable: true },
  { name: 'Sandwich', category: 'Snacks', price: 40, isAvailable: true },
  { name: 'Cake Slice', category: 'Snacks', price: 30, isAvailable: true },
  { name: 'Banana Fry', category: 'Snacks', price: 25, isAvailable: true },
];

const seedAdmin = {
  name: 'Admin',
  email: 'admin@selvicoffeebar.com',
  password: 'admin123',
  role: 'admin'
};

const seedDatabase = async () => {
  try {
    // Check if admin exists
    const existingAdmin = await User.findOne({ email: seedAdmin.email });
    if (!existingAdmin) {
      await User.create(seedAdmin);
      console.log('✅ Admin user created');
    } else {
      console.log('ℹ️ Admin user already exists');
    }

    // Check if products exist
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      await Product.insertMany(seedProducts);
      console.log('✅ Sample products created');
    } else {
      console.log('ℹ️ Products already exist');
    }
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
  }
};

module.exports = seedDatabase;

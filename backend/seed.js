const mongoose = require('mongoose');
require('dotenv').config();

const Category = require('./models/Category');
const Product = require('./models/Product');

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/grocerydb';
    await mongoose.connect(mongoUri);

    // Clear existing data
    await Category.deleteMany({});
    await Product.deleteMany({});

    // Create categories
    const fruits = await Category.create({ name: 'Fruits', description: 'Fresh fruits' });
    const vegetables = await Category.create({ name: 'Vegetables', description: 'Fresh vegetables' });
    const dairy = await Category.create({ name: 'Dairy', description: 'Dairy products' });
    const beverages = await Category.create({ name: 'Beverages', description: 'Drinks and beverages' });

    // Create products
    await Product.create([
      { name: 'Apple', price: 2.5, category: fruits._id, description: 'Red apple', image: '' },
      { name: 'Banana', price: 1.2, category: fruits._id, description: 'Yellow banana', image: '' },
      { name: 'Carrot', price: 1.0, category: vegetables._id, description: 'Orange carrot', image: '' },
      { name: 'Broccoli', price: 2.0, category: vegetables._id, description: 'Green broccoli', image: '' },
      { name: 'Milk', price: 3.5, category: dairy._id, description: 'Fresh milk', image: '' },
      { name: 'Cheese', price: 5.0, category: dairy._id, description: 'Cheddar cheese', image: '' },
      { name: 'Orange Juice', price: 4.0, category: beverages._id, description: 'Fresh juice', image: '' },
      { name: 'Water', price: 1.0, category: beverages._id, description: 'Bottled water', image: '' },
    ]);

    console.log('Data seeded successfully');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();

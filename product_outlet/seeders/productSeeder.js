// seeders/productSeeder.js

import { v4 as uuidv4 } from 'uuid';
import { Product, ProductCategory } from '../src/modules/product/models/index.js';

const categories = [
  { id: uuidv4(), name: 'Organic Grains' },
  { id: uuidv4(), name: 'Fresh Vegetables' },
  { id: uuidv4(), name: 'Dairy Products' },
  { id: uuidv4(), name: 'Fruits' },
  { id: uuidv4(), name: 'Herbs & Spices' }
];

const products = [
  {
    id: uuidv4(),
    name: 'Organic Quinoa',
    description: 'Premium organic quinoa from Peru',
    short_description: 'High-protein superfood grain',
    certification_status: 'certified',
    certification_body: 'USDA Organic',
    certification_id: 'USDA-ORG-2024-001',
    certification_valid_until: new Date('2025-12-31'),
    is_featured: true,
    created_by: uuidv4()
  },
  {
    id: uuidv4(),
    name: 'Organic Brown Rice',
    description: 'Whole grain brown rice',
    certification_status: 'certified',
    certification_body: 'Kenya Organic',
    is_featured: false,
    created_by: uuidv4()
  },
  {
    id: uuidv4(),
    name: 'Fresh Kale',
    description: 'Locally grown organic kale',
    certification_status: 'pending',
    is_featured: true,
    created_by: uuidv4()
  },
  {
    id: uuidv4(),
    name: 'Organic Milk',
    description: 'Fresh organic milk from local farms',
    certification_status: 'certified',
    certification_body: 'Kenya Organic',
    is_featured: true,
    created_by: uuidv4()
  },
  {
    id: uuidv4(),
    name: 'Organic Bananas',
    description: 'Sweet organic bananas',
    certification_status: 'certified',
    is_featured: false,
    created_by: uuidv4()
  }
];

export const seedProducts = async () => {
  console.log('🌱 Seeding product categories...');
  await ProductCategory.bulkCreate(categories);
  
  console.log('🌱 Seeding products...');
  await Product.bulkCreate(products);
  
  console.log('✅ Products seeded successfully');
  return { categories, products };
};
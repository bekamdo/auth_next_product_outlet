// seeders/index.js

import sequelize from '../bootstrap/db.connection.js';
import '../src/modules/outlet/models/index.js';
import '../src/modules/product/models/index.js';
import { seedProducts } from './productSeeder.js';
import { seedOutlets } from './outletSeeder.js';
import { seedProductOutletRelationships } from './relationshipSeeder.js';

const runSeeders = async () => {
  try {
    console.log('🚀 Starting database seeding...');
    
    // Sync database
    console.log('📊 Syncing database...');
    await sequelize.sync({ force: true, logging: console.log }); // WARNING: This drops all tables
    
    // Seed products and categories
    const { products } = await seedProducts();
    
    // Seed outlets with related data
    const outlets = await seedOutlets();
    
    // Seed product-outlet relationships
    await seedProductOutletRelationships(outlets, products);
    
    console.log('🎉 Database seeding completed successfully!');
    console.log(`📊 Summary:`);
    console.log(`   - Products: ${products.length}`);
    console.log(`   - Outlets: ${outlets.length}`);
    console.log(`   - Relationships: Created`);
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    throw error;
  } finally {
    await sequelize.close();
  }
};

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runSeeders()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}

export default runSeeders;
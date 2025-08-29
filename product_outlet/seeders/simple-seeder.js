// seeders/simple-seeder.js

import { v4 as uuidv4 } from 'uuid';
import sequelize from '../bootstrap/db.connection.js';

const runSimpleSeeder = async () => {
  try {
    console.log('🚀 Starting simple seeder...');
    
    // Test database connection
    await sequelize.authenticate();
    console.log('✅ Database connected');
    
    // Create tables
    await sequelize.sync({ force: true });
    console.log('✅ Tables created');
    
    // Insert data directly with raw SQL
    console.log('📊 Inserting categories...');
    const categoryId = uuidv4();
    await sequelize.query(`
      INSERT INTO "tbl_product_categories" (id, name, "createdAt", "updatedAt") 
      VALUES ('${categoryId}', 'Organic Grains', NOW(), NOW())
    `);
    
    console.log('📦 Inserting products...');
    const productId = uuidv4();
    await sequelize.query(`
      INSERT INTO "tbl_products" (id, name, description, certification_status, "createdAt", "updatedAt") 
      VALUES ('${productId}', 'Organic Quinoa', 'Premium organic quinoa', 'certified', NOW(), NOW())
    `);
    
    console.log('🏪 Inserting outlets...');
    const outletId = uuidv4();
    await sequelize.query(`
      INSERT INTO "tbl_outlets" (id, name, description, outlet_type, is_verified, "createdAt", "updatedAt") 
      VALUES ('${outletId}', 'Green Valley Store', 'Organic store', 'retail', true, NOW(), NOW())
    `);
    
    console.log('🔗 Inserting product availability...');
    await sequelize.query(`
      INSERT INTO "tbl_outlet_product_availability" (id, outlet_id, product_id, price, stock_status, "createdAt", "updatedAt") 
      VALUES ('${uuidv4()}', '${outletId}', '${productId}', 25.99, 'in_stock', NOW(), NOW())
    `);
    
    console.log('✅ Simple seeder completed successfully!');
    
    // Verify data
    const [categories] = await sequelize.query('SELECT COUNT(*) as count FROM "tbl_product_categories"');
    const [products] = await sequelize.query('SELECT COUNT(*) as count FROM "tbl_products"');
    const [outlets] = await sequelize.query('SELECT COUNT(*) as count FROM "tbl_outlets"');
    
    console.log('📊 Data verification:');
    console.log(`   Categories: ${categories[0].count}`);
    console.log(`   Products: ${products[0].count}`);
    console.log(`   Outlets: ${outlets[0].count}`);
    
  } catch (error) {
    console.error('❌ Seeder failed:', error.message);
    throw error;
  } finally {
    await sequelize.close();
  }
};

runSimpleSeeder()
  .then(() => process.exit(0))
  .catch(() => process.exit(1));
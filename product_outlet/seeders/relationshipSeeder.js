// seeders/relationshipSeeder.js

import { v4 as uuidv4 } from 'uuid';
import { OutletProductAvailability } from '../src/modules/outlet/models/index.js';

export const seedProductOutletRelationships = async (outlets, products) => {
  console.log('🔗 Seeding product-outlet relationships...');
  
  const relationships = [];
  
  outlets.forEach(outlet => {
    // Each outlet has 2-4 random products
    const numProducts = Math.floor(Math.random() * 3) + 2;
    const shuffledProducts = [...products].sort(() => 0.5 - Math.random());
    
    for (let i = 0; i < numProducts; i++) {
      const product = shuffledProducts[i];
      relationships.push({
        id: uuidv4(),
        outlet_id: outlet.id,
        product_id: product.id,
        price: (Math.random() * 50 + 10).toFixed(2), // Random price between 10-60
        stock_status: Math.random() > 0.2 ? 'in_stock' : 'out_of_stock'
      });
    }
  });
  
  await OutletProductAvailability.bulkCreate(relationships);
  console.log(`✅ Created ${relationships.length} product-outlet relationships`);
  
  return relationships;
};
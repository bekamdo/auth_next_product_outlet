// seeders/outletSeeder.js

import { v4 as uuidv4 } from 'uuid';
import { 
  Outlet, 
  OutletContacts, 
  OutletLocation, 
  OutletOperatingHour,
  OutletReview,
  OutletProductAvailability 
} from '../src/modules/outlet/models/index.js';

const outlets = [
  {
    id: uuidv4(),
    name: 'Green Valley Organic Store',
    description: 'Premium organic products store in Nairobi',
    outlet_type: 'retail',
    is_verified: true,
    verification_date: new Date(),
    created_by: uuidv4()
  },
  {
    id: uuidv4(),
    name: 'Fresh Farm Market',
    description: 'Local organic farm market',
    outlet_type: 'market',
    is_verified: true,
    created_by: uuidv4()
  },
  {
    id: uuidv4(),
    name: 'Organic Corner Shop',
    description: 'Small organic corner shop',
    outlet_type: 'retail',
    is_verified: false,
    created_by: uuidv4()
  },
  {
    id: uuidv4(),
    name: 'Healthy Living Store',
    description: 'Complete health and organic store',
    outlet_type: 'retail',
    is_verified: true,
    created_by: uuidv4()
  },
  {
    id: uuidv4(),
    name: 'Farm Direct Outlet',
    description: 'Direct from farm organic products',
    outlet_type: 'wholesale',
    is_verified: true,
    created_by: uuidv4()
  }
];

export const seedOutlets = async () => {
  console.log('🏪 Seeding outlets...');
  const createdOutlets = await Outlet.bulkCreate(outlets);
  
  console.log('📞 Seeding outlet contacts...');
  const contacts = createdOutlets.map(outlet => ({
    id: uuidv4(),
    outlet_id: outlet.id,
    contact_type: 'email',
    contact_value: `info@${outlet.name.toLowerCase().replace(/\s+/g, '')}.com`
  }));
  await OutletContacts.bulkCreate(contacts);
  
  console.log('📍 Seeding outlet locations...');
  const locations = createdOutlets.map((outlet, index) => ({
    id: uuidv4(),
    outlet_id: outlet.id,
    address_line_1: `${100 + index} Main Street`,
    city: 'Nairobi',
    postal_code: `0010${index}`,
    country: 'Kenya'
  }));
  await OutletLocation.bulkCreate(locations);
  
  console.log('⏰ Seeding operating hours...');
  const operatingHours = [];
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  createdOutlets.forEach(outlet => {
    days.forEach(day => {
      operatingHours.push({
        id: uuidv4(),
        outlet_id: outlet.id,
        day_of_week: day,
        opening_time: '09:00',
        closing_time: '18:00'
      });
    });
  });
  await OutletOperatingHour.bulkCreate(operatingHours);
  
  console.log('⭐ Seeding outlet reviews...');
  const reviews = createdOutlets.map(outlet => ({
    id: uuidv4(),
    outlet_id: outlet.id,
    user_id: uuidv4(),
    rating: Math.floor(Math.random() * 5) + 1,
    title: 'Great service',
    comment: 'Excellent organic products and friendly staff',
    status: 'approved'
  }));
  await OutletReview.bulkCreate(reviews);
  
  console.log('✅ Outlets seeded successfully');
  return createdOutlets;
};
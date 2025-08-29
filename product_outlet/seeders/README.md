# Database Seeders

## 🌱 Overview

Complete database seeding solution for the Product-Outlet system with realistic dummy data.

## 📊 What Gets Seeded

### **Products & Categories**
- **5 Product Categories**: Organic Grains, Fresh Vegetables, Dairy Products, Fruits, Herbs & Spices
- **5 Products**: Organic Quinoa, Brown Rice, Fresh Kale, Organic Milk, Organic Bananas
- **Certifications**: USDA Organic, Kenya Organic certifications

### **Outlets & Relations**
- **5 Outlets**: Various types (retail, market, wholesale)
- **Contact Information**: Email contacts for each outlet
- **Locations**: Nairobi addresses with postal codes
- **Operating Hours**: Monday-Saturday, 9 AM - 6 PM
- **Reviews**: Sample customer reviews with ratings

### **Product-Outlet Relationships**
- **Random Assignments**: Each outlet stocks 2-4 random products
- **Pricing**: Random prices between $10-60
- **Stock Status**: Realistic in_stock/out_of_stock distribution

## 🚀 How to Run

### **Method 1: NPM Scripts**
```bash
# Run seeder
npm run seed

# Run seeder in development mode
npm run seed:dev
```

### **Method 2: Direct Execution**
```bash
node seeders/index.js
```

## ⚠️ **Important Notes**

- **Destructive Operation**: Uses `sequelize.sync({ force: true })` which **DROPS ALL TABLES**
- **Development Only**: Only run in development environment
- **Database Connection**: Ensure PostgreSQL is running and accessible

## 📁 **Seeder Files**

- `productSeeder.js` - Seeds products and categories
- `outletSeeder.js` - Seeds outlets with all related data
- `relationshipSeeder.js` - Creates product-outlet relationships
- `index.js` - Main seeder runner

## 🎯 **Sample Data Generated**

### **Outlets**
- Green Valley Organic Store (verified retail)
- Fresh Farm Market (verified market)
- Organic Corner Shop (unverified retail)
- Healthy Living Store (verified retail)
- Farm Direct Outlet (verified wholesale)

### **Products**
- Organic Quinoa (certified, featured)
- Organic Brown Rice (certified)
- Fresh Kale (pending certification, featured)
- Organic Milk (certified, featured)
- Organic Bananas (certified)

### **Relationships**
- Random product availability across outlets
- Realistic pricing and stock status
- Complete relationship mapping for testing

## ✅ **Post-Seeding Verification**

After running seeders, verify data:
```bash
# Check products
GET /api/v1/products-integrated/products

# Check outlets
GET /api/v1/outlets-integrated/outlets

# Check relationships
GET /api/v1/outlets-integrated/outlets/{id}/with-products
```

Perfect for testing all integrated APIs with realistic data!
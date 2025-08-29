# Postman Collections for Product-Outlet API

## 📁 Collections Overview

### 1. **Outlet-Integrated-API.postman_collection.json**
Complete outlet management with all relationships and business operations.

**Endpoints Included:**
- ✅ Outlet CRUD operations
- ✅ Outlets with full relations (contacts, locations, reviews)
- ✅ Spatial operations (nearby, bounds, clusters, geocoding)
- ✅ Product availability management
- ✅ Individual relation management
- ✅ Business operations (analytics, search)

### 2. **Product-Integrated-API.postman_collection.json**
Complete product management with categories, attributes, and variants.

**Endpoints Included:**
- ✅ Product CRUD operations
- ✅ Category management
- ✅ Attribute & attribute value management
- ✅ Product variant management
- ✅ Product-outlet relationships

### 3. **Legacy-APIs.postman_collection.json**
Original API endpoints for backward compatibility testing.

### 4. **Environment.postman_environment.json**
Environment variables for easy testing across all collections.

## 🚀 Quick Setup

1. **Import Collections:**
   - Open Postman
   - Click "Import" → "Files"
   - Select all `.json` files from this folder

2. **Set Environment:**
   - Import `Environment.postman_environment.json`
   - Select "Product-Outlet Development" environment
   - Update `baseUrl` if needed (default: http://localhost:3000)

3. **Start Testing:**
   - Run collections in order: Products → Outlets → Relationships
   - Use generated IDs in subsequent requests

## 📋 Test Sequence

### **Step 1: Create Base Data**
1. Create Product → Save `productId`
2. Create Outlet → Save `outletId`
3. Create Category → Save `categoryId`

### **Step 2: Test Relationships**
1. Link Product to Outlet
2. Get Product with Outlets
3. Get Outlet with Products

### **Step 3: Test Advanced Features**
1. Spatial operations (nearby outlets)
2. Analytics endpoints
3. Search functionality

## 🔧 Sample Data Included

All requests include realistic sample data:
- **Products**: Organic food items with certifications
- **Outlets**: Retail stores with complete information
- **Relationships**: Price and stock data
- **Locations**: Real addresses and coordinates

## 🎯 Key Features Tested

- ✅ **CRUD Operations**: All basic operations
- ✅ **Relationships**: Bidirectional product-outlet links
- ✅ **Spatial Queries**: Location-based searches
- ✅ **Business Logic**: Analytics and reporting
- ✅ **Data Validation**: Proper error handling
- ✅ **Pagination**: List endpoints with pagination

## 📊 Expected Responses

All successful requests return:
```json
{
  "success": true,
  "data": { ... }
}
```

Error responses return:
```json
{
  "success": false,
  "message": "Error description"
}
```

## 🔍 Variables Used

- `{{baseUrl}}` - API base URL
- `{{outletId}}` - Created outlet ID
- `{{productId}}` - Created product ID
- `{{categoryId}}` - Created category ID
- `{{attributeId}}` - Created attribute ID

**Note:** Update these variables after creating resources to test dependent endpoints.
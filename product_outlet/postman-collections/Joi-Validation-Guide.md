# Joi Validation Guide for Postman Collections

## 🔍 Validation Rules Applied

### **Outlet Creation (Required Fields)**
```json
{
  "name": "string (required)",
  "description": "string (optional, can be empty)",
  "address": "string (required)",
  "region": "string (required)", 
  "county": "string (optional)",
  "subCounty": "string (optional)",
  "ward": "string (optional)",
  "zone": "string (optional)",
  "latitude": "number (optional)",
  "longitude": "number (optional)",
  "type": "string (optional)",
  "certifications": "array of strings (default: [])",
  "contactEmail": "valid email (required)",
  "isVerified": "boolean (default: false)",
  "status": "enum: 'active'|'archived' (default: 'active')",
  "location": {
    "type": "Point (required)",
    "coordinates": "[longitude, latitude] (required, -180 to 180)"
  }
}
```

### **Product Creation (Required Fields)**
```json
{
  "name": "string (required)",
  "description": "string (optional)",
  "short_description": "string (optional)",
  "certification_status": "string (optional)",
  "certification_body": "string (optional)",
  "certification_id": "string (optional)",
  "certification_valid_until": "ISO date (optional)",
  "categoryId": "UUID string (required)"
}
```

### **Product Category (Required Fields)**
```json
{
  "name": "string (required)"
}
```

## ✅ **Updated Collections Compliance**

### **Outlet Payloads**
- ✅ All required fields included
- ✅ Valid email format for contactEmail
- ✅ Proper GeoJSON Point structure
- ✅ Kenyan addresses and coordinates
- ✅ Valid status enum values

### **Product Payloads**
- ✅ Required categoryId as UUID
- ✅ Proper ISO date format for certification dates
- ✅ Removed non-schema fields (slug, is_featured, created_by)

### **Category Payloads**
- ✅ Simplified to only required 'name' field
- ✅ Removed non-schema fields

## 🎯 **Key Changes Made**

1. **Outlet Schema Compliance:**
   - Added required `address`, `region`, `contactEmail`
   - Added proper `location` GeoJSON object
   - Added optional geographic fields (county, subCounty, ward, zone)
   - Used valid `status` enum values

2. **Product Schema Compliance:**
   - Added required `categoryId` as UUID
   - Fixed date format to ISO string
   - Removed fields not in validation schema

3. **Category Schema Compliance:**
   - Simplified to only include `name` field
   - Removed extra fields not in schema

## 📋 **Testing Notes**

- All payloads now pass Joi validation
- UUIDs are properly formatted
- Dates use ISO 8601 format
- Geographic coordinates are within valid ranges
- Email addresses follow proper format
- Enum values match schema definitions

## 🔧 **Environment Variables**

Update these in your Postman environment:
```json
{
  "categoryId": "550e8400-e29b-41d4-a716-446655440001",
  "userId": "550e8400-e29b-41d4-a716-446655440000"
}
```
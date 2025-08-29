# Outlet API Testing Guide with cURL

This guide provides comprehensive cURL commands to test all outlet CRUD API endpoints.

## Base URL
```
http://localhost:5001/api/v1/map
```

## Table of Contents
1. [Health Check](#health-check)
2. [Basic Outlet CRUD](#basic-outlet-crud)
3. [Comprehensive Outlet Operations](#comprehensive-outlet-operations)
4. [Contact Management](#contact-management)
5. [Location Management](#location-management)
6. [Operating Hours Management](#operating-hours-management)
7. [Review Management](#review-management)
8. [Geodata Management](#geodata-management)
9. [Product Availability Management](#product-availability-management)
10. [Advanced Queries](#advanced-queries)

---

## Health Check

### Check API Health
```bash
curl -X GET "http://localhost:5001/health" \
  -H "Content-Type: application/json"
```

---

## Basic Outlet CRUD

### 1. Create a Simple Outlet
```bash
curl -X POST "http://localhost:5001/api/v1/map/outlets" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Main Street Pharmacy",
    "description": "Your neighborhood pharmacy",
    "outlet_type": "pharmacy",
    "is_verified": true,
    "verification_date": "2024-01-15T10:30:00Z",
    "verification_by": "admin_user",
    "created_by": "system"
  }'
```

### 2. Get All Outlets (with pagination)
```bash
# Default pagination
curl -X GET "http://localhost:5001/api/v1/map/outlets" \
  -H "Content-Type: application/json"

# With custom pagination
curl -X GET "http://localhost:5001/api/v1/map/outlets?page=1&limit=10" \
  -H "Content-Type: application/json"

# With search filter
curl -X GET "http://localhost:5001/api/v1/map/outlets?search=pharmacy&outlet_type=pharmacy" \
  -H "Content-Type: application/json"
```

### 3. Get Outlet by ID
```bash
curl -X GET "http://localhost:5001/api/v1/map/outlets/{outlet_id}" \
  -H "Content-Type: application/json"

# Example (replace with actual ID)
curl -X GET "http://localhost:5001/api/v1/map/outlets/123e4567-e89b-12d3-a456-426614174000" \
  -H "Content-Type: application/json"
```

### 4. Update Outlet
```bash
curl -X PATCH "http://localhost:5001/api/v1/map/outlets/{outlet_id}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Pharmacy Name",
    "description": "Updated description",
    "is_verified": true,
    "verification_date": "2024-02-01T10:30:00Z"
  }'
```

### 5. Delete Outlet
```bash
curl -X DELETE "http://localhost:5001/api/v1/map/outlets/{outlet_id}" \
  -H "Content-Type: application/json"
```

---

## Comprehensive Outlet Operations

### 1. Create Outlet with All Related Data
```bash
curl -X POST "http://localhost:5001/api/v1/map/outlets-with-related" \
  -H "Content-Type: application/json" \
  -d '{
    "outlet": {
      "name": "Comprehensive Health Pharmacy",
      "description": "Full-service pharmacy with all amenities",
      "outlet_type": "pharmacy",
      "is_verified": true,
      "verification_date": "2024-01-15T10:30:00Z",
      "verification_by": "admin_user",
      "created_by": "system"
    },
    "contacts": [
      {
        "contact_type": "phone",
        "value": "+1-555-123-4567",
        "is_primary": true,
        "notes": "Main business line"
      },
      {
        "contact_type": "email",
        "value": "info@healthpharmacy.com",
        "is_primary": false,
        "notes": "General inquiries"
      },
      {
        "contact_type": "website",
        "value": "https://www.healthpharmacy.com",
        "is_primary": false,
        "notes": "Official website"
      }
    ],
    "locations": [
      {
        "address_line1": "123 Main Street",
        "address_line2": "Suite 100",
        "city": "New York",
        "region": "NY",
        "country": "USA",
        "postal_code": "10001",
        "latitude": 40.7128,
        "longitude": -74.0060,
        "is_primary": true
      }
    ],
    "operatingHours": [
      {
        "day_of_week": 1,
        "open_time": "09:00:00",
        "close_time": "18:00:00",
        "is_closed": false,
        "notes": "Monday hours"
      },
      {
        "day_of_week": 2,
        "open_time": "09:00:00",
        "close_time": "18:00:00",
        "is_closed": false,
        "notes": "Tuesday hours"
      },
      {
        "day_of_week": 0,
        "open_time": null,
        "close_time": null,
        "is_closed": true,
        "notes": "Closed on Sundays"
      }
    ],
    "geodata": {
      "elevation": 10.5,
      "timezone": "America/New_York",
      "country_code": "US",
      "region_code": "NY",
      "place_id": "ChIJOwg_06VPwokRYv534QaPC8g",
      "formatted_address": "123 Main St, New York, NY 10001, USA"
    },
    "productAvailability": [
      {
        "product_id": "prod_123e4567-e89b-12d3-a456-426614174000",
        "price": 15.99,
        "stock_status": "in_stock"
      },
      {
        "product_id": "prod_987f6543-d21c-34b5-a789-012345678901",
        "price": 29.99,
        "stock_status": "limited"
      }
    ]
  }'
```

### 2. Get Outlet with All Related Data
```bash
curl -X GET "http://localhost:5001/api/v1/map/outlets-with-related/{outlet_id}" \
  -H "Content-Type: application/json"
```

### 3. Update Outlet with Related Data
```bash
curl -X PUT "http://localhost:5001/api/v1/map/outlets-with-related/{outlet_id}" \
  -H "Content-Type: application/json" \
  -d '{
    "outlet": {
      "name": "Updated Comprehensive Pharmacy",
      "description": "Updated full-service pharmacy"
    },
    "contacts": [
      {
        "contact_type": "phone",
        "value": "+1-555-999-8888",
        "is_primary": true,
        "notes": "Updated main line"
      }
    ]
  }'
```

---

## Contact Management

### 1. Add Contact to Outlet
```bash
curl -X POST "http://localhost:5001/api/v1/map/outlets/{outlet_id}/contacts" \
  -H "Content-Type: application/json" \
  -d '{
    "contact_type": "email",
    "value": "support@pharmacy.com",
    "is_primary": false,
    "notes": "Customer support email"
  }'
```

### 2. Get All Contacts for Outlet
```bash
curl -X GET "http://localhost:5001/api/v1/map/outlets/{outlet_id}/contacts" \
  -H "Content-Type: application/json"
```

### 3. Get Specific Contact
```bash
curl -X GET "http://localhost:5001/api/v1/map/contacts/{contact_id}" \
  -H "Content-Type: application/json"
```

### 4. Update Contact
```bash
curl -X PATCH "http://localhost:5001/api/v1/map/contacts/{contact_id}" \
  -H "Content-Type: application/json" \
  -d '{
    "value": "updated_email@pharmacy.com",
    "is_primary": true,
    "notes": "Updated primary email"
  }'
```

### 5. Delete Contact
```bash
curl -X DELETE "http://localhost:5001/api/v1/map/contacts/{contact_id}" \
  -H "Content-Type: application/json"
```

---

## Location Management

### 1. Add Location to Outlet
```bash
curl -X POST "http://localhost:5001/api/v1/map/outlets/{outlet_id}/locations" \
  -H "Content-Type: application/json" \
  -d '{
    "address_line1": "456 Oak Avenue",
    "address_line2": "Building B",
    "city": "Los Angeles",
    "region": "CA",
    "country": "USA",
    "postal_code": "90210",
    "latitude": 34.0522,
    "longitude": -118.2437,
    "is_primary": false
  }'
```

### 2. Get All Locations for Outlet
```bash
curl -X GET "http://localhost:5001/api/v1/map/outlets/{outlet_id}/locations" \
  -H "Content-Type: application/json"
```

### 3. Update Location
```bash
curl -X PATCH "http://localhost:5001/api/v1/map/locations/{location_id}" \
  -H "Content-Type: application/json" \
  -d '{
    "address_line1": "456 Updated Oak Avenue",
    "city": "Updated Los Angeles",
    "is_primary": true
  }'
```

### 4. Delete Location
```bash
curl -X DELETE "http://localhost:5001/api/v1/map/locations/{location_id}" \
  -H "Content-Type: application/json"
```

---

## Operating Hours Management

### 1. Add Operating Hours
```bash
curl -X POST "http://localhost:5001/api/v1/map/outlets/{outlet_id}/operating-hours" \
  -H "Content-Type: application/json" \
  -d '{
    "day_of_week": 3,
    "open_time": "08:00:00",
    "close_time": "20:00:00",
    "is_closed": false,
    "notes": "Wednesday extended hours"
  }'
```

### 2. Get Operating Hours for Outlet
```bash
curl -X GET "http://localhost:5001/api/v1/map/outlets/{outlet_id}/operating-hours" \
  -H "Content-Type: application/json"
```

### 3. Update Operating Hours
```bash
curl -X PATCH "http://localhost:5001/api/v1/map/operating-hours/{operating_hour_id}" \
  -H "Content-Type: application/json" \
  -d '{
    "open_time": "09:00:00",
    "close_time": "19:00:00",
    "notes": "Updated hours"
  }'
```

### 4. Delete Operating Hours
```bash
curl -X DELETE "http://localhost:5001/api/v1/map/operating-hours/{operating_hour_id}" \
  -H "Content-Type: application/json"
```

---

## Review Management

### 1. Add Review
```bash
curl -X POST "http://localhost:5001/api/v1/map/outlets/{outlet_id}/reviews" \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "user_123e4567-e89b-12d3-a456-426614174000",
    "rating": 5,
    "title": "Excellent Service",
    "comment": "Great pharmacy with helpful staff and quick service",
    "status": "pending"
  }'
```

### 2. Get Reviews for Outlet
```bash
curl -X GET "http://localhost:5001/api/v1/map/outlets/{outlet_id}/reviews?page=1&limit=10" \
  -H "Content-Type: application/json"
```

### 3. Update Review Status
```bash
curl -X PATCH "http://localhost:5001/api/v1/map/reviews/{review_id}" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "approved",
    "rating": 4,
    "comment": "Updated review comment"
  }'
```

### 4. Delete Review
```bash
curl -X DELETE "http://localhost:5001/api/v1/map/reviews/{review_id}" \
  -H "Content-Type: application/json"
```

---

## Geodata Management

### 1. Add/Update Geodata
```bash
curl -X PUT "http://localhost:5001/api/v1/map/outlets/{outlet_id}/geodata" \
  -H "Content-Type: application/json" \
  -d '{
    "elevation": 25.8,
    "timezone": "America/Los_Angeles",
    "country_code": "US",
    "region_code": "CA",
    "place_id": "ChIJE9on3F3HwoAR9AhGJW_fL-I",
    "formatted_address": "Los Angeles, CA, USA"
  }'
```

### 2. Get Geodata
```bash
curl -X GET "http://localhost:5001/api/v1/map/outlets/{outlet_id}/geodata" \
  -H "Content-Type: application/json"
```

### 3. Delete Geodata
```bash
curl -X DELETE "http://localhost:5001/api/v1/map/outlets/{outlet_id}/geodata" \
  -H "Content-Type: application/json"
```

---

## Product Availability Management

### 1. Add Product Availability
```bash
curl -X POST "http://localhost:5001/api/v1/map/outlets/{outlet_id}/product-availability" \
  -H "Content-Type: application/json" \
  -d '{
    "product_id": "prod_new_123e4567-e89b-12d3-a456-426614174000",
    "price": 45.99,
    "stock_status": "in_stock"
  }'
```

### 2. Get Product Availability for Outlet
```bash
curl -X GET "http://localhost:5001/api/v1/map/outlets/{outlet_id}/product-availability" \
  -H "Content-Type: application/json"
```

### 3. Update Product Availability
```bash
curl -X PATCH "http://localhost:5001/api/v1/map/product-availability/{availability_id}" \
  -H "Content-Type: application/json" \
  -d '{
    "price": 42.99,
    "stock_status": "limited"
  }'
```

### 4. Delete Product Availability
```bash
curl -X DELETE "http://localhost:5001/api/v1/map/product-availability/{availability_id}" \
  -H "Content-Type: application/json"
```

---

## Advanced Queries

### 1. Search Outlets by Location (Nearby)
```bash
curl -X GET "http://localhost:5001/api/v1/map/outlets/nearby?lat=40.7128&lng=-74.0060&radius=5&unit=km" \
  -H "Content-Type: application/json"
```

### 2. Search Outlets by Multiple Filters
```bash
curl -X GET "http://localhost:5001/api/v1/map/outlets?outlet_type=pharmacy&is_verified=true&city=New York&page=1&limit=20" \
  -H "Content-Type: application/json"
```

### 3. Get Outlet Statistics
```bash
curl -X GET "http://localhost:5001/api/v1/map/outlets/stats" \
  -H "Content-Type: application/json"
```

### 4. Bulk Operations
```bash
# Bulk create outlets
curl -X POST "http://localhost:5001/api/v1/map/outlets/bulk" \
  -H "Content-Type: application/json" \
  -d '{
    "outlets": [
      {
        "name": "Pharmacy A",
        "outlet_type": "pharmacy",
        "description": "Description A"
      },
      {
        "name": "Pharmacy B", 
        "outlet_type": "pharmacy",
        "description": "Description B"
      }
    ]
  }'

# Bulk update outlets
curl -X PATCH "http://localhost:5001/api/v1/map/outlets/bulk" \
  -H "Content-Type: application/json" \
  -d '{
    "updates": [
      {
        "id": "outlet_id_1",
        "data": {"is_verified": true}
      },
      {
        "id": "outlet_id_2", 
        "data": {"is_verified": true}
      }
    ]
  }'
```

---

## Testing Workflow

### Step 1: Start the Server
```bash
cd C:\Users\bekamdo\biovision_backend\product_outlet
npm start
```

### Step 2: Test Health Check
```bash
curl -X GET "http://localhost:5001/health"
```

### Step 3: Create a Test Outlet
```bash
curl -X POST "http://localhost:5001/api/v1/map/outlets" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Pharmacy",
    "description": "Testing outlet creation",
    "outlet_type": "pharmacy",
    "is_verified": false
  }'
```

### Step 4: Note the Outlet ID from Response
Save the `id` field from the response to use in subsequent requests.

### Step 5: Test Other Operations
Replace `{outlet_id}` in the commands above with the actual ID from step 4.

---

## Error Response Examples

### 400 Bad Request
```json
{
  "error": "Validation failed",
  "message": "Missing required field: name",
  "details": [
    {
      "field": "name",
      "message": "Name is required"
    }
  ]
}
```

### 404 Not Found
```json
{
  "error": "Resource not found", 
  "message": "Outlet not found",
  "outlet_id": "123e4567-e89b-12d3-a456-426614174000"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error",
  "message": "Database connection failed",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## Tips for Testing

1. **Save Outlet IDs**: Always save the IDs returned from create operations for use in update/delete operations.

2. **Test in Order**: Create outlets first, then add related data (contacts, locations, etc.).

3. **Check Status Codes**: 
   - 200: Success (GET, PATCH, DELETE)
   - 201: Created (POST)
   - 400: Bad Request (validation errors)
   - 404: Not Found
   - 500: Server Error

4. **Use JSON Formatter**: Pipe responses through `jq` for better formatting:
   ```bash
   curl -X GET "http://localhost:5001/api/v1/map/outlets" | jq
   ```

5. **Test Edge Cases**: Try invalid data, missing fields, non-existent IDs, etc.

6. **Monitor Server Logs**: Watch the server console for detailed error information.

Happy Testing! 🧪

# Outlet CRUD API Documentation

This document provides comprehensive documentation for the Outlet Management API with full CRUD functionality including related models.

## Table of Contents
- [Overview](#overview)
- [Base URL](#base-url)
- [Authentication](#authentication)
- [Error Handling](#error-handling)
- [Basic Outlet CRUD](#basic-outlet-crud)
- [Comprehensive Outlet CRUD with Related Models](#comprehensive-outlet-crud)
- [Individual Related Model CRUD Operations](#individual-related-model-crud)
- [Spatial Operations](#spatial-operations)
- [Data Models](#data-models)

## Overview

The Outlet API provides full CRUD (Create, Read, Update, Delete) operations for managing outlets and their related data including:
- Outlets (main entity)
- Contacts (phone, email, etc.)
- Locations (addresses with geo-coordinates)
- Operating Hours
- Product Availability
- Reviews
- Geodata (additional geographic information)

## Base URL
```
http://localhost:5000/api/v1/map
```

## Authentication
Currently, no authentication is required. This should be implemented based on your security requirements.

## Error Handling

All endpoints return consistent error responses:

```json
{
  "message": "Error description",
  "details": ["Additional error details if available"]
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

---

## Basic Outlet CRUD

### 1. Create Outlet
**POST** `/outlets`

Creates a basic outlet without related data.

```json
{
  "name": "Downtown Pharmacy",
  "description": "Full service pharmacy in downtown area",
  "outlet_type": "pharmacy",
  "is_verified": false,
  "created_by": "550e8400-e29b-41d4-a716-446655440000"
}
```

### 2. Get All Outlets (Paginated)
**GET** `/outlets?page=1&limit=10`

Returns paginated list of outlets.

### 3. Get Outlet by ID
**GET** `/outlets/:id`

Returns a single outlet by ID.

### 4. Update Outlet
**PATCH** `/outlets/:id`

Updates an existing outlet.

### 5. Delete Outlet
**DELETE** `/outlets/:id`

Deletes an outlet and all related data.

---

## Comprehensive Outlet CRUD with Related Models

### 1. Create Outlet with All Related Data
**POST** `/outlets-with-related`

Creates an outlet with all its related data in a single transaction.

**Request Body:**
```json
{
  "outlet": {
    "name": "Downtown Pharmacy",
    "description": "Full service pharmacy in downtown area",
    "outlet_type": "pharmacy",
    "is_verified": false,
    "created_by": "550e8400-e29b-41d4-a716-446655440000"
  },
  "contacts": [
    {
      "contact_type": "phone",
      "value": "+1-555-123-4567",
      "is_primary": true
    },
    {
      "contact_type": "email",
      "value": "info@downtownpharmacy.com",
      "is_primary": false
    }
  ],
  "locations": [
    {
      "address_line1": "123 Main Street",
      "address_line2": "Suite 100",
      "city": "Downtown",
      "region": "CA",
      "country": "USA",
      "postal_code": "90210",
      "latitude": 34.0522,
      "longitude": -118.2437,
      "is_primary": true
    }
  ],
  "operatingHours": [
    {
      "day_of_week": 1,
      "open_time": "09:00",
      "close_time": "18:00",
      "is_closed": false
    },
    {
      "day_of_week": 0,
      "is_closed": true,
      "notes": "Closed on Sundays"
    }
  ],
  "geodata": {
    "elevation": 71.5,
    "timezone": "America/Los_Angeles",
    "country_code": "US",
    "region_code": "CA",
    "formatted_address": "123 Main Street, Suite 100, Downtown, CA 90210, USA"
  },
  "productAvailability": [
    {
      "product_id": "550e8400-e29b-41d4-a716-446655440001",
      "price": 15.99,
      "stock_status": "in_stock"
    }
  ]
}
```

### 2. Get All Outlets with Related Data
**GET** `/outlets-with-related?page=1&limit=10&includeReviews=true`

Returns paginated outlets with all related data.

### 3. Get Outlet with All Related Data by ID
**GET** `/outlets-with-related/:id`

Returns a complete outlet with all its related data.

### 4. Update Outlet with Related Data
**PATCH** `/outlets-with-related/:id`

Updates outlet and replaces all related data in a single transaction.

---

## Individual Related Model CRUD Operations

### Contacts

#### Add Contact to Outlet
**POST** `/outlets/:outletId/contacts`

```json
{
  "contact_type": "phone",
  "value": "+1-555-123-4567",
  "is_primary": true,
  "notes": "Primary contact number"
}
```

#### Update Contact
**PATCH** `/contacts/:contactId`

```json
{
  "value": "+1-555-987-6543",
  "is_primary": false
}
```

#### Delete Contact
**DELETE** `/contacts/:contactId`

### Locations

#### Add Location to Outlet
**POST** `/outlets/:outletId/locations`

```json
{
  "address_line1": "456 Oak Avenue",
  "city": "Suburbs",
  "region": "CA",
  "country": "USA",
  "postal_code": "90211",
  "latitude": 34.0522,
  "longitude": -118.2437,
  "is_primary": false
}
```

#### Update Location
**PATCH** `/locations/:locationId`

#### Delete Location
**DELETE** `/locations/:locationId`

### Operating Hours

#### Add Operating Hour to Outlet
**POST** `/outlets/:outletId/operating-hours`

```json
{
  "day_of_week": 2,
  "open_time": "08:30",
  "close_time": "19:00",
  "is_closed": false
}
```

#### Update Operating Hour
**PATCH** `/operating-hours/:operatingHourId`

#### Delete Operating Hour
**DELETE** `/operating-hours/:operatingHourId`

### Product Availability

#### Add Product Availability to Outlet
**POST** `/outlets/:outletId/product-availability`

```json
{
  "product_id": "550e8400-e29b-41d4-a716-446655440002",
  "price": 29.99,
  "stock_status": "in_stock"
}
```

#### Update Product Availability
**PATCH** `/product-availability/:productAvailabilityId`

#### Delete Product Availability
**DELETE** `/product-availability/:productAvailabilityId`

### Reviews

#### Add Review to Outlet
**POST** `/outlets/:outletId/reviews`

```json
{
  "user_id": "550e8400-e29b-41d4-a716-446655440003",
  "rating": 5,
  "title": "Excellent service!",
  "comment": "Very helpful staff and quick service.",
  "status": "approved"
}
```

#### Update Review
**PATCH** `/reviews/:reviewId`

#### Delete Review
**DELETE** `/reviews/:reviewId`

### Geodata

#### Add Geodata to Outlet
**POST** `/outlets/:outletId/geodata`

```json
{
  "elevation": 71.5,
  "timezone": "America/Los_Angeles",
  "country_code": "US",
  "region_code": "CA",
  "formatted_address": "123 Main Street, Downtown, CA 90210, USA"
}
```

#### Update Geodata
**PATCH** `/geodata/:geodataId`

#### Delete Geodata
**DELETE** `/geodata/:geodataId`

---

## Spatial Operations

### Find Nearby Outlets
**GET** `/outlets/nearby?lat=34.0522&lng=-118.2437&radiusInKm=5&name=pharmacy`

Query parameters:
- `lat` (required): Latitude
- `lng` (required): Longitude
- `radiusInKm` (optional): Search radius in kilometers (default: 5)
- `name` (optional): Filter by outlet name
- `region` (optional): Filter by region
- `status` (optional): Filter by status

### Find Outlets Within Bounds
**GET** `/outlets/in-bounds?swLat=34.0&swLng=-118.3&neLat=34.1&neLng=-118.2`

Query parameters:
- `swLat` (required): Southwest latitude
- `swLng` (required): Southwest longitude
- `neLat` (required): Northeast latitude
- `neLng` (required): Northeast longitude

### Get Outlet Clusters
**GET** `/outlets/clusters?swLat=34.0&swLng=-118.3&neLat=34.1&neLng=-118.2&tileSize=0.05`

Returns clusters of outlets for map visualization.

---

## Data Models

### Outlet
```json
{
  "id": "uuid",
  "name": "string",
  "description": "string",
  "outlet_type": "string",
  "is_verified": "boolean",
  "verification_date": "datetime",
  "verification_by": "uuid",
  "created_by": "uuid",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### Contact
```json
{
  "id": "uuid",
  "outlet_id": "uuid",
  "contact_type": "enum: phone|email|fax|website|other",
  "value": "string",
  "is_primary": "boolean",
  "notes": "string"
}
```

### Location
```json
{
  "id": "uuid",
  "outlet_id": "uuid",
  "address_line1": "string",
  "address_line2": "string",
  "city": "string",
  "region": "string",
  "country": "string",
  "postal_code": "string",
  "latitude": "float",
  "longitude": "float",
  "is_primary": "boolean"
}
```

### Operating Hour
```json
{
  "id": "uuid",
  "outlet_id": "uuid",
  "day_of_week": "integer (0-6, 0=Sunday)",
  "open_time": "time (HH:MM)",
  "close_time": "time (HH:MM)",
  "is_closed": "boolean",
  "notes": "string"
}
```

### Product Availability
```json
{
  "id": "uuid",
  "outlet_id": "uuid",
  "product_id": "uuid",
  "price": "decimal",
  "stock_status": "enum: in_stock|out_of_stock|limited|discontinued",
  "updated_at": "datetime"
}
```

### Review
```json
{
  "id": "uuid",
  "outlet_id": "uuid",
  "user_id": "uuid",
  "rating": "integer (1-5)",
  "title": "string",
  "comment": "string",
  "status": "enum: pending|approved|rejected",
  "created_at": "datetime"
}
```

### Geodata
```json
{
  "id": "uuid",
  "outlet_id": "uuid",
  "elevation": "float",
  "timezone": "string",
  "country_code": "string (2 chars)",
  "region_code": "string",
  "place_id": "string",
  "formatted_address": "string",
  "additional_info": "object"
}
```

## Usage Examples

### Example 1: Creating a Complete Outlet
```bash
curl -X POST http://localhost:5000/api/v1/map/outlets-with-related \
  -H "Content-Type: application/json" \
  -d '{
    "outlet": {
      "name": "Central Pharmacy",
      "description": "24/7 pharmacy with delivery service",
      "outlet_type": "pharmacy",
      "is_verified": true
    },
    "contacts": [
      {
        "contact_type": "phone",
        "value": "+1-555-123-4567",
        "is_primary": true
      }
    ],
    "locations": [
      {
        "address_line1": "789 Central Ave",
        "city": "Metropolitan",
        "region": "CA",
        "country": "USA",
        "postal_code": "90212",
        "latitude": 34.0522,
        "longitude": -118.2437,
        "is_primary": true
      }
    ]
  }'
```

### Example 2: Finding Nearby Outlets
```bash
curl "http://localhost:5000/api/v1/map/outlets/nearby?lat=34.0522&lng=-118.2437&radiusInKm=10&name=pharmacy"
```

### Example 3: Adding a Review to an Outlet
```bash
curl -X POST http://localhost:5000/api/v1/map/outlets/550e8400-e29b-41d4-a716-446655440000/reviews \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "550e8400-e29b-41d4-a716-446655440001",
    "rating": 5,
    "title": "Great service!",
    "comment": "Fast and professional service. Highly recommended!",
    "status": "approved"
  }'
```

This comprehensive API provides full CRUD functionality for outlets and all their related models, making it easy to manage complex outlet data structures with proper transaction handling and data integrity.

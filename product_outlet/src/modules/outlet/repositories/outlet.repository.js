import {
  Outlet,
  OutletContacts,
  OutletOperatingHour,
  OutletReview,
  OutletLocation,
  OutletGeodata,
  OutletProductAvailability,
  Product
} from '../models/index.js';
import { Op, Sequelize, literal } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class OutletRepository {
  async create(outletData) {
    try {
      const result = await Outlet.create(outletData);
      console.log('Outlet created:', result);
      return result;
    } catch (error) {
      console.error('Error creating outlet:', error);
      throw error;
    }
  }

  async findAll() {
    try {
      const outlets = await Outlet.findAll();
      console.log('All outlets:', outlets);
      return outlets;
    } catch (error) {
      console.error('Error fetching all outlets:', error);
      throw error;
    }
  }

  async findPaginated({ offset = 0, limit = 10 }) {
    try {
      const result = await Outlet.findAndCountAll({
        offset,
        limit,
        order: [['createdAt', 'DESC']]
      });
      console.log(`Paginated outlets (offset: ${offset}, limit: ${limit}):`, result);
      return result;
    } catch (error) {
      console.error('Error fetching paginated outlets:', error);
      throw error;
    }
  }

  async findById(id) {
    try {
      const outlet = await Outlet.findByPk(id);
      console.log(`Outlet by ID (${id}):`, outlet);
      return outlet;
    } catch (error) {
      console.error(`Error finding outlet by ID (${id}):`, error);
      throw error;
    }
  }

  async update(id, updateData) {
    try {
      const outlet = await this.findById(id);
      if (!outlet) {
        console.warn(`Outlet with ID ${id} not found for update`);
        return null;
      }

      const updated = await outlet.update(updateData);
      console.log(`Updated outlet (${id}):`, updated);
      return updated;
    } catch (error) {
      console.error(`Error updating outlet (${id}):`, error);
      throw error;
    }
  }

  async delete(id) {
    try {
      const outlet = await this.findById(id);
      if (!outlet) {
        console.warn(`Outlet with ID ${id} not found for deletion`);
        return null;
      }

      await outlet.destroy();
      console.log(`Deleted outlet (${id})`);
      return true;
    } catch (error) {
      console.error(`Error deleting outlet (${id}):`, error);
      throw error;
    }
  }

  async findNearby(lat, lng, radiusInKm = 5, filters = {}) {
  try {
    const point = `ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326)`;
    const distanceColumn = literal(`ST_Distance(location, ${point})`);
    const distanceWhere = literal(`ST_DWithin(location, ${point}, ${radiusInKm * 1000})`);

    // Build Sequelize filter conditions
    const whereClause = {
      [Op.and]: [distanceWhere]
    };

    // Add optional filters dynamically
    if (filters.name) {
      whereClause[Op.and].push({
        name: { [Op.iLike]: `%${filters.name}%` }
      });
    }

    if (filters.region) {
      whereClause[Op.and].push({
        region: { [Op.iLike]: `%${filters.region}%` }
      });
    }

    if (filters.category) {
      whereClause[Op.and].push({
        category: { [Op.eq]: filters.category }
      });
    }

    const outlets = await Outlet.findAll({
      where: whereClause,
      order: [[distanceColumn, 'ASC']],
      attributes: {
        include: [[distanceColumn, 'distance_m']]
      }
    });

    console.log(`[findNearby] Found ${outlets.length} outlets near (${lat}, ${lng}) with filters`, filters);
    return outlets;
  } catch (error) {
    console.error(`Error in findNearby:`, error);
    throw error;
  }
}


  async findWithinBounds(swLat, swLng, neLat, neLng) {
    try {
      const outlets = await Outlet.findAll({
        where: {
          [Op.and]: [
            Sequelize.where(Sequelize.fn('ST_Y', Sequelize.col('location')), {
              [Op.between]: [swLat, neLat]
            }),
            Sequelize.where(Sequelize.fn('ST_X', Sequelize.col('location')), {
              [Op.between]: [swLng, neLng]
            })
          ]
        }
      });

      console.log(`Outlets within bounds:`, outlets);
      return outlets;
    } catch (error) {
      console.error(`Error finding outlets within bounds:`, error);
      throw error;
    }
  }

  async findOutletIdsInBounds(swLat, swLng, neLat, neLng) {
    try {
      const query = `
        SELECT
          id,
          ST_Y(location::geometry)::float8 AS latitude,
          ST_X(location::geometry)::float8 AS longitude
        FROM "tbl_outlets"
        WHERE location IS NOT NULL
          AND ST_Y(location::geometry) BETWEEN :swLat AND :neLat
          AND ST_X(location::geometry) BETWEEN :swLng AND :neLng
      `;


      const outlets = await Outlet.sequelize.query(query, {
        replacements: { swLat, swLng, neLat, neLng },
        type: Sequelize.QueryTypes.SELECT
      });

      console.log(`Outlet IDs in bounds:`, outlets);
      return outlets;
    } catch (error) {
      console.error(`Error finding outlet IDs in bounds:`, error);
      throw error;
    }
  }

  async findByIdWithProducts(id) {
    try {
      const outlet = await Outlet.findByPk(id, {
        include: [
          {
            model: Product,
            as: 'products',
            through: {
              model: OutletProductAvailability,
              attributes: ['price', 'stock_status', 'updated_at']
            }
          }
        ]
      });
      console.log(`Outlet with products by ID (${id}):`, outlet);
      return outlet;
    } catch (error) {
      console.error(`Error fetching outlet with products by ID (${id}):`, error);
      throw error;
    }
  }

  // =============================================
  // COMPREHENSIVE CRUD WITH RELATED MODELS
  // =============================================

  async createWithRelated(outletData) {
    const transaction = await sequelize.transaction();
    try {
      // Create main outlet
      const outlet = await Outlet.create(outletData.outlet, { transaction });
      
      const promises = [];
      
      // Create contacts if provided
      if (outletData.contacts && outletData.contacts.length > 0) {
        const contactsWithOutletId = outletData.contacts.map(contact => ({
          ...contact,
          outlet_id: outlet.id
        }));
        promises.push(OutletContacts.bulkCreate(contactsWithOutletId, { transaction }));
      }
      
      // Create locations if provided
      if (outletData.locations && outletData.locations.length > 0) {
        const locationsWithOutletId = outletData.locations.map(location => ({
          ...location,
          outlet_id: outlet.id
        }));
        promises.push(OutletLocation.bulkCreate(locationsWithOutletId, { transaction }));
      }
      
      // Create operating hours if provided
      if (outletData.operatingHours && outletData.operatingHours.length > 0) {
        const operatingHoursWithOutletId = outletData.operatingHours.map(oh => ({
          ...oh,
          outlet_id: outlet.id
        }));
        promises.push(OutletOperatingHour.bulkCreate(operatingHoursWithOutletId, { transaction }));
      }
      
      // Create geodata if provided
      if (outletData.geodata) {
        promises.push(OutletGeodata.create({
          ...outletData.geodata,
          outlet_id: outlet.id
        }, { transaction }));
      }
      
      // Create product availability if provided
      if (outletData.productAvailability && outletData.productAvailability.length > 0) {
        const productAvailabilityWithOutletId = outletData.productAvailability.map(pa => ({
          ...pa,
          outlet_id: outlet.id
        }));
        promises.push(OutletProductAvailability.bulkCreate(productAvailabilityWithOutletId, { transaction }));
      }
      
      await Promise.all(promises);
      await transaction.commit();
      
      // Return the complete outlet with all related data
      return this.findByIdWithAllRelated(outlet.id);
    } catch (error) {
      await transaction.rollback();
      console.error('Error creating outlet with related data:', error);
      throw error;
    }
  }

  async findByIdWithAllRelated(id) {
    try {
      const outlet = await Outlet.findByPk(id, {
        include: [
          {
            model: OutletContacts,
            as: 'contacts'
          },
          {
            model: OutletLocation,
            as: 'locations'
          },
          {
            model: OutletOperatingHour,
            as: 'operatingHours'
          },
          {
            model: OutletGeodata,
            as: 'geodata'
          },
          {
            model: OutletReview,
            as: 'reviews'
          },
          {
            model: OutletProductAvailability,
            as: 'productAvailability',
            include: [
              {
                model: Product,
                as: 'product'
              }
            ]
          }
        ]
      });
      
      console.log(`Outlet with all related data by ID (${id}):`, outlet);
      return outlet;
    } catch (error) {
      console.error(`Error fetching outlet with all related data by ID (${id}):`, error);
      throw error;
    }
  }

  async updateWithRelated(id, updateData) {
    const transaction = await sequelize.transaction();
    try {
      // Update main outlet
      if (updateData.outlet) {
        await Outlet.update(updateData.outlet, {
          where: { id },
          transaction
        });
      }
      
      const promises = [];
      
      // Update contacts - replace all
      if (updateData.contacts) {
        promises.push(
          OutletContacts.destroy({ where: { outlet_id: id }, transaction }),
          OutletContacts.bulkCreate(
            updateData.contacts.map(contact => ({ ...contact, outlet_id: id })),
            { transaction }
          )
        );
      }
      
      // Update locations - replace all
      if (updateData.locations) {
        promises.push(
          OutletLocation.destroy({ where: { outlet_id: id }, transaction }),
          OutletLocation.bulkCreate(
            updateData.locations.map(location => ({ ...location, outlet_id: id })),
            { transaction }
          )
        );
      }
      
      // Update operating hours - replace all
      if (updateData.operatingHours) {
        promises.push(
          OutletOperatingHour.destroy({ where: { outlet_id: id }, transaction }),
          OutletOperatingHour.bulkCreate(
            updateData.operatingHours.map(oh => ({ ...oh, outlet_id: id })),
            { transaction }
          )
        );
      }
      
      // Update geodata - replace
      if (updateData.geodata) {
        promises.push(
          OutletGeodata.destroy({ where: { outlet_id: id }, transaction }),
          OutletGeodata.create({ ...updateData.geodata, outlet_id: id }, { transaction })
        );
      }
      
      // Update product availability - replace all
      if (updateData.productAvailability) {
        promises.push(
          OutletProductAvailability.destroy({ where: { outlet_id: id }, transaction }),
          OutletProductAvailability.bulkCreate(
            updateData.productAvailability.map(pa => ({ ...pa, outlet_id: id })),
            { transaction }
          )
        );
      }
      
      await Promise.all(promises);
      await transaction.commit();
      
      // Return the updated outlet with all related data
      return this.findByIdWithAllRelated(id);
    } catch (error) {
      await transaction.rollback();
      console.error('Error updating outlet with related data:', error);
      throw error;
    }
  }

  async findAllWithRelated(options = {}) {
    try {
      const { offset = 0, limit = 10, includeReviews = true } = options;
      
      const include = [
        {
          model: OutletContacts,
          as: 'contacts'
        },
        {
          model: OutletLocation,
          as: 'locations'
        },
        {
          model: OutletOperatingHour,
          as: 'operatingHours'
        },
        {
          model: OutletGeodata,
          as: 'geodata'
        },
        {
          model: OutletProductAvailability,
          as: 'productAvailability',
          include: [
            {
              model: Product,
              as: 'product'
            }
          ]
        }
      ];
      
      if (includeReviews) {
        include.push({
          model: OutletReview,
          as: 'reviews'
        });
      }
      
      const result = await Outlet.findAndCountAll({
        include,
        offset,
        limit,
        order: [['createdAt', 'DESC']]
      });
      
      console.log(`Outlets with all related data (offset: ${offset}, limit: ${limit}):`, result.count);
      return result;
    } catch (error) {
      console.error('Error fetching outlets with all related data:', error);
      throw error;
    }
  }

  // =============================================
  // INDIVIDUAL RELATED MODEL CRUD OPERATIONS
  // =============================================

  // Outlet Contacts CRUD
  async addContact(outletId, contactData) {
    try {
      const contact = await OutletContacts.create({
        ...contactData,
        outlet_id: outletId
      });
      console.log('Contact added:', contact);
      return contact;
    } catch (error) {
      console.error('Error adding contact:', error);
      throw error;
    }
  }

  async updateContact(contactId, contactData) {
    try {
      const [updatedRows] = await OutletContacts.update(contactData, {
        where: { id: contactId }
      });
      if (updatedRows === 0) {
        throw new Error('Contact not found');
      }
      return OutletContacts.findByPk(contactId);
    } catch (error) {
      console.error('Error updating contact:', error);
      throw error;
    }
  }

  async deleteContact(contactId) {
    try {
      const deleted = await OutletContacts.destroy({
        where: { id: contactId }
      });
      if (deleted === 0) {
        throw new Error('Contact not found');
      }
      return { message: 'Contact deleted successfully' };
    } catch (error) {
      console.error('Error deleting contact:', error);
      throw error;
    }
  }

  // Outlet Location CRUD
  async addLocation(outletId, locationData) {
    try {
      const location = await OutletLocation.create({
        ...locationData,
        outlet_id: outletId
      });
      console.log('Location added:', location);
      return location;
    } catch (error) {
      console.error('Error adding location:', error);
      throw error;
    }
  }

  async updateLocation(locationId, locationData) {
    try {
      const [updatedRows] = await OutletLocation.update(locationData, {
        where: { id: locationId }
      });
      if (updatedRows === 0) {
        throw new Error('Location not found');
      }
      return OutletLocation.findByPk(locationId);
    } catch (error) {
      console.error('Error updating location:', error);
      throw error;
    }
  }

  async deleteLocation(locationId) {
    try {
      const deleted = await OutletLocation.destroy({
        where: { id: locationId }
      });
      if (deleted === 0) {
        throw new Error('Location not found');
      }
      return { message: 'Location deleted successfully' };
    } catch (error) {
      console.error('Error deleting location:', error);
      throw error;
    }
  }

  // Outlet Operating Hours CRUD
  async addOperatingHour(outletId, operatingHourData) {
    try {
      const operatingHour = await OutletOperatingHour.create({
        ...operatingHourData,
        outlet_id: outletId
      });
      console.log('Operating hour added:', operatingHour);
      return operatingHour;
    } catch (error) {
      console.error('Error adding operating hour:', error);
      throw error;
    }
  }

  async updateOperatingHour(operatingHourId, operatingHourData) {
    try {
      const [updatedRows] = await OutletOperatingHour.update(operatingHourData, {
        where: { id: operatingHourId }
      });
      if (updatedRows === 0) {
        throw new Error('Operating hour not found');
      }
      return OutletOperatingHour.findByPk(operatingHourId);
    } catch (error) {
      console.error('Error updating operating hour:', error);
      throw error;
    }
  }

  async deleteOperatingHour(operatingHourId) {
    try {
      const deleted = await OutletOperatingHour.destroy({
        where: { id: operatingHourId }
      });
      if (deleted === 0) {
        throw new Error('Operating hour not found');
      }
      return { message: 'Operating hour deleted successfully' };
    } catch (error) {
      console.error('Error deleting operating hour:', error);
      throw error;
    }
  }

  // Product Availability CRUD
  async addProductAvailability(outletId, productAvailabilityData) {
    try {
      const productAvailability = await OutletProductAvailability.create({
        ...productAvailabilityData,
        outlet_id: outletId
      });
      console.log('Product availability added:', productAvailability);
      return productAvailability;
    } catch (error) {
      console.error('Error adding product availability:', error);
      throw error;
    }
  }

  async updateProductAvailability(productAvailabilityId, productAvailabilityData) {
    try {
      const [updatedRows] = await OutletProductAvailability.update(productAvailabilityData, {
        where: { id: productAvailabilityId }
      });
      if (updatedRows === 0) {
        throw new Error('Product availability not found');
      }
      return OutletProductAvailability.findByPk(productAvailabilityId);
    } catch (error) {
      console.error('Error updating product availability:', error);
      throw error;
    }
  }

  async deleteProductAvailability(productAvailabilityId) {
    try {
      const deleted = await OutletProductAvailability.destroy({
        where: { id: productAvailabilityId }
      });
      if (deleted === 0) {
        throw new Error('Product availability not found');
      }
      return { message: 'Product availability deleted successfully' };
    } catch (error) {
      console.error('Error deleting product availability:', error);
      throw error;
    }
  }

  // Review CRUD
  async addReview(outletId, reviewData) {
    try {
      const review = await OutletReview.create({
        ...reviewData,
        outlet_id: outletId
      });
      console.log('Review added:', review);
      return review;
    } catch (error) {
      console.error('Error adding review:', error);
      throw error;
    }
  }

  async updateReview(reviewId, reviewData) {
    try {
      const [updatedRows] = await OutletReview.update(reviewData, {
        where: { id: reviewId }
      });
      if (updatedRows === 0) {
        throw new Error('Review not found');
      }
      return OutletReview.findByPk(reviewId);
    } catch (error) {
      console.error('Error updating review:', error);
      throw error;
    }
  }

  async deleteReview(reviewId) {
    try {
      const deleted = await OutletReview.destroy({
        where: { id: reviewId }
      });
      if (deleted === 0) {
        throw new Error('Review not found');
      }
      return { message: 'Review deleted successfully' };
    } catch (error) {
      console.error('Error deleting review:', error);
      throw error;
    }
  }

  // Geodata CRUD
  async addGeodata(outletId, geodataData) {
    try {
      const geodata = await OutletGeodata.create({
        ...geodataData,
        outlet_id: outletId
      });
      console.log('Geodata added:', geodata);
      return geodata;
    } catch (error) {
      console.error('Error adding geodata:', error);
      throw error;
    }
  }

  async updateGeodata(geodataId, geodataData) {
    try {
      const [updatedRows] = await OutletGeodata.update(geodataData, {
        where: { id: geodataId }
      });
      if (updatedRows === 0) {
        throw new Error('Geodata not found');
      }
      return OutletGeodata.findByPk(geodataId);
    } catch (error) {
      console.error('Error updating geodata:', error);
      throw error;
    }
  }

  async deleteGeodata(geodataId) {
    try {
      const deleted = await OutletGeodata.destroy({
        where: { id: geodataId }
      });
      if (deleted === 0) {
        throw new Error('Geodata not found');
      }
      return { message: 'Geodata deleted successfully' };
    } catch (error) {
      console.error('Error deleting geodata:', error);
      throw error;
    }
  }

}

export default new OutletRepository();

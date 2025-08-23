const express = require('express');
const router = express.Router();
const Listing = require('../models/Listing');
const adboardData = require('../../adboard_connect_updated.js');

// Get all listings with filtering options
router.get('/', async (req, res) => {
  try {
    const {
      location_city,
      category,
      min_price,
      max_price,
      min_rating,
      size,
      sort_by,
      sort_order = 'asc',
      limit = 50,
      page = 1,
      search_query
    } = req.query;

    // Start with adboard data
    let filteredData = [...adboardData];

    // Fetch listings from database (media owners' listings)
    try {
      const dbListings = await Listing.find({});
      
      // Convert database listings to match adboard data format
      const formattedDbListings = dbListings.map(listing => ({
        _id: listing._id.toString(),
        title: listing.title,
        description: listing.description || 'No description available',
        image_url: listing.image || 'https://via.placeholder.com/400x300?text=No+Image',
        price_per_day: listing.price || 0,
        location_city: listing.location ? listing.location.split(',')[0] : 'Unknown',
        country: listing.location ? listing.location.split(',')[1] || 'India' : 'India',
        category: listing.mediaType || 'Billboard',
        size: listing.size || 'Standard Size',
        owner_id: listing.owner_id || 'unknown',
        reviews_count: listing.reviews_count || 0,
        avg_rating: listing.avg_rating || 0,
        source: 'database'
      }));

      // Combine adboard data with database listings
      filteredData = [...filteredData, ...formattedDbListings];
    } catch (dbError) {
      console.error('Error fetching database listings:', dbError);
      // Continue with just adboard data if database fails
    }

    // Apply search query filter
    if (search_query) {
      const query = search_query.toLowerCase();
      filteredData = filteredData.filter(item => 
        item.title?.toLowerCase().includes(query) ||
        item.location_city?.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query) ||
        item.category?.toLowerCase().includes(query)
      );
    }

    // Apply filters
    if (location_city) {
      filteredData = filteredData.filter(item => 
        item.location_city?.toLowerCase().includes(location_city.toLowerCase())
      );
    }

    if (category) {
      filteredData = filteredData.filter(item => 
        item.category?.toLowerCase().includes(category.toLowerCase())
      );
    }

    if (min_price) {
      filteredData = filteredData.filter(item => 
        item.price_per_day >= parseFloat(min_price)
      );
    }

    if (max_price) {
      filteredData = filteredData.filter(item => 
        item.price_per_day <= parseFloat(max_price)
      );
    }

    if (min_rating) {
      filteredData = filteredData.filter(item => 
        item.avg_rating >= parseFloat(min_rating)
      );
    }

    if (size) {
      filteredData = filteredData.filter(item => 
        item.size?.toLowerCase().includes(size.toLowerCase())
      );
    }

    // Apply sorting
    if (sort_by) {
      const validSortFields = ['title', 'price_per_day', 'avg_rating', 'reviews_count', 'location_city'];
      if (validSortFields.includes(sort_by)) {
        filteredData.sort((a, b) => {
          let aVal = a[sort_by];
          let bVal = b[sort_by];
          
          if (typeof aVal === 'string') {
            aVal = aVal.toLowerCase();
            bVal = bVal.toLowerCase();
          }
          
          if (sort_order === 'desc') {
            return bVal > aVal ? 1 : bVal < aVal ? -1 : 0;
          } else {
            return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
          }
        });
      }
    }

    // Apply pagination
    const startIndex = (parseInt(page) - 1) * parseInt(limit);
    const endIndex = startIndex + parseInt(limit);
    const paginatedData = filteredData.slice(startIndex, endIndex);

    // Get unique values for filter options from combined data
    const uniqueCities = [...new Set(filteredData.map(item => item.location_city).filter(Boolean))].sort();
    const uniqueCategories = [...new Set(filteredData.map(item => item.category).filter(Boolean))].sort();
    const uniqueSizes = [...new Set(filteredData.map(item => item.size).filter(Boolean))].sort();
    const priceRange = {
      min: Math.min(...filteredData.map(item => item.price_per_day)),
      max: Math.max(...filteredData.map(item => item.price_per_day))
    };
    const ratingRange = {
      min: Math.min(...filteredData.map(item => item.avg_rating)),
      max: Math.max(...filteredData.map(item => item.avg_rating))
    };

    res.json({
      listings: paginatedData,
      pagination: {
        current_page: parseInt(page),
        total_pages: Math.ceil(filteredData.length / parseInt(limit)),
        total_items: filteredData.length,
        items_per_page: parseInt(limit)
      },
      filters: {
        cities: uniqueCities,
        categories: uniqueCategories,
        sizes: uniqueSizes,
        price_range: priceRange,
        rating_range: ratingRange
      }
    });
  } catch (err) {
    console.error('Error in listings route:', err);
    res.status(500).json({ error: err.message });
  }
});

// Get filter options
router.get('/filters', async (req, res) => {
  try {
    const uniqueCities = [...new Set(adboardData.map(item => item.location_city))].sort();
    const uniqueCategories = [...new Set(adboardData.map(item => item.category))].sort();
    const uniqueSizes = [...new Set(adboardData.map(item => item.size))].sort();
    const priceRange = {
      min: Math.min(...adboardData.map(item => item.price_per_day)),
      max: Math.max(...adboardData.map(item => item.price_per_day))
    };
    const ratingRange = {
      min: Math.min(...adboardData.map(item => item.avg_rating)),
      max: Math.max(...adboardData.map(item => item.avg_rating))
    };

    res.json({
      cities: uniqueCities,
      categories: uniqueCategories,
      sizes: uniqueSizes,
      price_range: priceRange,
      rating_range: ratingRange
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get listings by owner ID
router.get('/owner/:ownerId', async (req, res) => {
  try {
    const { ownerId } = req.params;
    
    // Get database listings by owner
    const dbListings = await Listing.find({ owner_id: ownerId });
    
    // Get adboard listings by owner (if any)
    const adboardListings = adboardData.filter(item => item.owner_id === ownerId);
    
    // Combine and format listings
    const formattedDbListings = dbListings.map(listing => ({
      _id: listing._id.toString(),
      title: listing.title,
      description: listing.description || 'No description available',
      image_url: listing.image || 'https://via.placeholder.com/400x300?text=No+Image',
      price_per_day: listing.price || 0,
      location_city: listing.location ? listing.location.split(',')[0] : 'Unknown',
      country: listing.location ? listing.location.split(',')[1] || 'India' : 'India',
      category: listing.mediaType || 'Billboard',
      size: listing.size || 'Standard Size',
      owner_id: listing.owner_id,
      reviews_count: listing.reviews_count || 0,
      avg_rating: listing.avg_rating || 0,
      source: 'database',
      createdAt: listing.createdAt
    }));

    const allListings = [...adboardListings, ...formattedDbListings];
    
    res.json({
      listings: allListings,
      total: allListings.length
    });
  } catch (err) {
    console.error('Error fetching owner listings:', err);
    res.status(500).json({ error: err.message });
  }
});

// Get a single listing by ID
router.get('/:id', async (req, res) => {
  try {
    // First try to find in adboard data
    const adboardListing = adboardData.find(item => item._id === req.params.id);
    if (adboardListing) {
      return res.json(adboardListing);
    }

    // If not found in adboard data, try database
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ error: 'Listing not found' });
    res.json(listing);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a new listing
router.post('/', async (req, res) => {
  try {
    // Validate required fields
    const { title, location, price, mediaType, owner_id } = req.body;
    
    if (!title || !location || !price || !mediaType || !owner_id) {
      return res.status(400).json({ 
        error: 'Missing required fields: title, location, price, mediaType, owner_id' 
      });
    }

    // Create new listing
    const newListing = new Listing({
      title,
      location,
      price: Number(price),
      image: req.body.image || '',
      description: req.body.description || '',
      mediaType,
      size: req.body.size || 'Standard Size',
      owner_id,
      reviews_count: 0,
      avg_rating: 0
    });

    const savedListing = await newListing.save();
    
    // Return the saved listing in the same format as other listings
    const formattedListing = {
      _id: savedListing._id.toString(),
      title: savedListing.title,
      description: savedListing.description || 'No description available',
      image_url: savedListing.image || 'https://via.placeholder.com/400x300?text=No+Image',
      price_per_day: savedListing.price || 0,
      location_city: savedListing.location ? savedListing.location.split(',')[0] : 'Unknown',
      country: savedListing.location ? savedListing.location.split(',')[1] || 'India' : 'India',
      category: savedListing.mediaType || 'Billboard',
      size: savedListing.size || 'Standard Size',
      owner_id: savedListing.owner_id,
      reviews_count: savedListing.reviews_count || 0,
      avg_rating: savedListing.avg_rating || 0,
      source: 'database',
      createdAt: savedListing.createdAt
    };

    res.status(201).json(formattedListing);
  } catch (err) {
    console.error('Error creating listing:', err);
    res.status(400).json({ error: err.message });
  }
});

// Update a listing
router.put('/:id', async (req, res) => {
  try {
    const updatedListing = await Listing.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedListing) return res.status(404).json({ error: 'Listing not found' });
    res.json(updatedListing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete a listing
router.delete('/:id', async (req, res) => {
  try {
    const deletedListing = await Listing.findByIdAndDelete(req.params.id);
    if (!deletedListing) return res.status(404).json({ error: 'Listing not found' });
    res.json({ message: 'Listing deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router; 
const mongoose = require('mongoose');

const ListingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  location: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String },
  description: { type: String },
  mediaType: { type: String, required: true },
  size: { type: String, default: 'Standard Size' },
  owner_id: { type: String, required: true }, // ID of the media owner who created this listing
  reviews_count: { type: Number, default: 0 },
  avg_rating: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Listing', ListingSchema); 
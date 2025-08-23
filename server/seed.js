const mongoose = require('mongoose');
const Listing = require('./models/Listing');
require('dotenv').config({ path: __dirname + '/.env' });

// Import adboard data defined in hoardings-project/adboard_connect_updated.js
const adboardData = require('../adboard_connect_updated.js');

// Map the adboard data to the Listing schema shape
const listings = adboardData.map((item) => ({
  title: item.title,
  location: [item.location_city, item.country].filter(Boolean).join(', '),
  price: Number(item.price_per_day) || 0,
  image: item.image_url,
  description: item.description,
  mediaType: item.category || 'Billboard / Hoarding',
}));

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Listing.deleteMany({});
  await Listing.insertMany(listings);
  console.log(`Database seeded with ${listings.length} listings from adboard_connect_updated.js`);
  mongoose.disconnect();
}

seed();
const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Listing = require('../models/Listing');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get all bookings (admin) or user's bookings
router.get('/', auth, async (req, res) => {
  try {
    let bookings;
    if (req.user.role === 'admin') {
      bookings = await Booking.find().populate('user listing');
    } else if (req.user.role === 'owner') {
      // For owners, find bookings for their listings
      const listings = await Listing.find({ owner: req.user.userId });
      const listingIds = listings.map(listing => listing._id);
      bookings = await Booking.find({ listing: { $in: listingIds } }).populate('user listing');
    } else {
      // For regular users, find their bookings
      bookings = await Booking.find({ user: req.user.userId }).populate('listing');
    }
    console.log(`Found ${bookings.length} bookings for user ${req.user.userId} with role ${req.user.role}`);
    res.json(bookings);
  } catch (err) {
    console.error('Error fetching bookings:', err);
    res.status(500).json({ error: err.message });
  }
});

// Create a new booking
router.post('/', auth, async (req, res) => {
  try {
    const { listing, startDate, endDate } = req.body;
    const newBooking = new Booking({
      user: req.user.userId,
      listing,
      startDate,
      endDate,
      status: 'pending',
    });
    const savedBooking = await newBooking.save();
    res.status(201).json(savedBooking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update booking status (admin/owner)
router.put('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    // Only admin or owner of the listing can update
    if (req.user.role !== 'admin') {
      const listing = await Listing.findById(booking.listing);
      const owner = await User.findById(listing.owner); // owner field to be added if needed
      if (!owner || owner._id.toString() !== req.user.userId) {
        return res.status(403).json({ error: 'Not authorized' });
      }
    }
    booking.status = req.body.status || booking.status;
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete/cancel booking (user or admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    if (req.user.role !== 'admin' && booking.user.toString() !== req.user.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    await booking.deleteOne();
    res.json({ message: 'Booking deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
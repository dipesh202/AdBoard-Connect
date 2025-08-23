const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Listing = require('../models/Listing');

// GET /api/analytics/overview
// Returns: bookingsPerMonth (last 12 months), categoryDistribution
router.get('/overview', async (req, res) => {
  try {
    // Bookings per month (last 12 months)
    const bookingsAgg = await Booking.aggregate([
      {
        $group: {
          _id: { y: { $year: '$createdAt' }, m: { $month: '$createdAt' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.y': 1, '_id.m': 1 } },
    ]);

    // Normalize to last 12 months timeline
    const now = new Date();
    const labels = [];
    const counts = [];
    for (let i = 11; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const y = d.getFullYear();
      const m = d.getMonth() + 1;
      const label = `${d.toLocaleString('default', { month: 'short' })} ${String(y).slice(-2)}`;
      labels.push(label);
      const found = bookingsAgg.find((b) => b._id.y === y && b._id.m === m);
      counts.push(found ? found.count : 0);
    }

    // Category distribution from listings
    const categoryAgg = await Listing.aggregate([
      { $group: { _id: '$mediaType', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    const totalListings = categoryAgg.reduce((s, c) => s + c.count, 0) || 1;
    const categoryDistribution = categoryAgg.map((c) => ({
      label: c._id || 'Unknown',
      value: Math.round((c.count / totalListings) * 100),
    }));

    // Revenue per month (estimate: price_per_day * days for each booking, grouped by createdAt month)
    const revenueAgg = await Booking.aggregate([
      { $lookup: { from: 'listings', localField: 'listing', foreignField: '_id', as: 'listing' } },
      { $unwind: '$listing' },
      {
        $addFields: {
          days: {
            $max: [
              1,
              {
                $ceil: {
                  $divide: [ { $subtract: ['$endDate', '$startDate'] }, 1000 * 60 * 60 * 24 ],
                },
              },
            ],
          },
          pricePerDay: { $ifNull: ['$listing.price', 0] },
        },
      },
      { $addFields: { revenue: { $multiply: ['$days', '$pricePerDay'] } } },
      { $group: { _id: { y: { $year: '$createdAt' }, m: { $month: '$createdAt' } }, total: { $sum: '$revenue' } } },
      { $sort: { '_id.y': 1, '_id.m': 1 } },
    ]);

    const revLabels = [];
    const revTotals = [];
    for (let i = 11; i >= 0; i -= 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const y = d.getFullYear();
      const m = d.getMonth() + 1;
      const label = `${d.toLocaleString('default', { month: 'short' })} ${String(y).slice(-2)}`;
      revLabels.push(label);
      const found = revenueAgg.find((r) => r._id.y === y && r._id.m === m);
      revTotals.push(found ? found.total : 0);
    }

    // Top cities by listings count
    const topCitiesAgg = await Listing.aggregate([
      { $addFields: { city: { $trim: { input: { $arrayElemAt: [ { $split: ['$location', ','], }, 0 ] } } } } },
      { $group: { _id: '$city', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 6 },
    ]);
    const topCities = topCitiesAgg.map(c => ({ label: c._id || 'Unknown', count: c.count }));

    res.json({
      bookingsPerMonth: { labels, counts },
      categoryDistribution,
      revenuePerMonth: { labels: revLabels, totals: revTotals },
      topCities,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to compute analytics', details: err.message });
  }
});

module.exports = router;



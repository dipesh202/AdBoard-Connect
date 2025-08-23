const express = require('express');
const fetch = require('node-fetch');
const router = express.Router();

const MOCK_ARTICLES = [
  {
    title: 'Mumbai Billboard Market Sees Record Growth',
    description: 'Billboard advertising in Mumbai has reached new heights this year, with record bookings and increased ROI for brands.',
    urlToImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    url: 'https://example.com/mumbai-billboard-growth',
  },
  {
    title: 'Top Locations for Outdoor Ads in 2024',
    description: 'Discover the most sought-after hoarding spots in Mumbai for maximum visibility and engagement.',
    urlToImage: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80',
    url: 'https://example.com/top-mumbai-hoardings',
  },
  {
    title: 'How Digital Billboards Are Changing the Game',
    description: 'Digital billboards are revolutionizing outdoor advertising with dynamic content and real-time updates.',
    urlToImage: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80',
    url: 'https://example.com/digital-billboards',
  },
];

router.get('/top-headlines', async (req, res) => {
  const url = 'https://newsapi.org/v2/top-headlines?country=in&language=en&apiKey=22e4633bc43c4e3499ede7444723571d';
  try {
    const response = await fetch(url);
    const data = await response.json();
    let articles = data.articles || [];
    // If no articles from API, use mock data
    if (!articles.length) {
      articles = MOCK_ARTICLES;
    }
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.json({ status: 'ok', totalResults: articles.length, articles });
  } catch (err) {
    console.error('Error fetching news:', err);
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

module.exports = router; 
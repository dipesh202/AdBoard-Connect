require('dotenv').config({ path: __dirname + '/.env' });

const express = require('express');
const cors = require('cors');
const compression = require('compression');
const sharp = require('sharp');
const connectDB = require('./db');
const listingsRoutes = require('./routes/listings');
const analyticsRoutes = require('./routes/analytics');
const usersRoutes = require('./routes/users');
const bookingsRoutes = require('./routes/bookings');
const newsRoutes = require('./routes/news');
const contactRoutes = require('./routes/contact');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const https = require('https');
const http = require('http');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(compression());

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create Razorpay order endpoint
app.post('/api/create-order', async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt = 'receipt#1' } = req.body;
    if (!amount) return res.status(400).json({ error: 'Amount is required' });
    const options = {
      amount: Math.round(Number(amount) * 100), // Razorpay expects paise
      currency,
      receipt,
    };
    const order = await razorpay.orders.create(options);
    res.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create order', details: err.message });
  }
});

// Payment verification endpoint
app.post('/api/verify-payment', (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;
  const generated_signature = crypto
    .createHmac('sha256', key_secret)
    .update(razorpay_order_id + '|' + razorpay_payment_id)
    .digest('hex');
  if (generated_signature === razorpay_signature) {
    return res.json({ success: true });
  } else {
    return res.json({ success: false });
  }
});

// Image proxy to display remote images that block hotlinking or return HTML pages
app.get('/api/image', (req, res) => {
  const targetUrl = req.query.url;
  if (!targetUrl) return res.status(400).send('Missing url parameter');

  const MAX_REDIRECTS = 3;

  // Optional transform params
  const reqWidth = Number(req.query.w) || undefined;
  const reqHeight = Number(req.query.h) || undefined;
  const reqFormat = String(req.query.format || '').toLowerCase(); // webp|jpeg|png|avif
  const reqQuality = Math.max(1, Math.min(95, Number(req.query.q) || 72));

  function fetchAndPipe(url, redirects = 0) {
    try {
      const client = url.startsWith('https') ? https : http;
      const upstreamReq = client.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36',
          'Referer': new URL(url).origin,
          'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8'
        }
      }, (upstreamRes) => {
        // Follow redirects
        if (upstreamRes.statusCode && upstreamRes.statusCode >= 300 && upstreamRes.statusCode < 400 && upstreamRes.headers.location) {
          if (redirects >= MAX_REDIRECTS) {
            res.status(508).send('Too many redirects');
            return;
          }
          const nextUrl = new URL(upstreamRes.headers.location, url).toString();
          fetchAndPipe(nextUrl, redirects + 1);
          return;
        }

        const contentType = upstreamRes.headers['content-type'] || '';

        // If HTML page, try to extract og:image/twitter:image and fetch that
        if (/text\/html/i.test(contentType)) {
          const chunks = [];
          upstreamRes.on('data', (c) => chunks.push(c));
          upstreamRes.on('end', () => {
            try {
              const html = Buffer.concat(chunks).toString('utf8');
              const og = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["'][^>]*>/i)
                || html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["'][^>]*>/i);
              if (!og) {
                res.status(502).send('No embeddable image found');
                return;
              }
              const raw = og[1];
              const resolved = raw.startsWith('http') ? raw : new URL(raw, url).toString();
              fetchAndPipe(resolved, redirects);
            } catch (e) {
              res.status(500).send('Failed to parse HTML');
            }
          });
          upstreamRes.on('error', () => res.status(500).send('Failed to read HTML response'));
          return;
        }

        // If no transforms requested, stream as-is with caching
        const shouldTransform = Boolean(reqWidth || reqHeight || reqFormat);
        if (!shouldTransform) {
          res.setHeader('Content-Type', contentType || 'image/jpeg');
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          res.setHeader('Timing-Allow-Origin', '*');
          upstreamRes.pipe(res);
          return;
        }

        // Buffer and transform (resize/format)
        const chunks = [];
        upstreamRes.on('data', (c) => chunks.push(c));
        upstreamRes.on('end', async () => {
          try {
            const input = Buffer.concat(chunks);
            let pipeline = sharp(input, { failOnError: false }).rotate();
            if (reqWidth || reqHeight) {
              pipeline = pipeline.resize({ width: reqWidth, height: reqHeight, fit: 'cover', withoutEnlargement: true });
            }
            let outType = 'image/webp';
            const fmt = ['webp', 'jpeg', 'jpg', 'png', 'avif'].includes(reqFormat) ? reqFormat : 'webp';
            if (fmt === 'webp') pipeline = pipeline.webp({ quality: reqQuality });
            else if (fmt === 'jpeg' || fmt === 'jpg') { pipeline = pipeline.jpeg({ quality: reqQuality, mozjpeg: true }); outType = 'image/jpeg'; }
            else if (fmt === 'png') { pipeline = pipeline.png({ quality: reqQuality }); outType = 'image/png'; }
            else if (fmt === 'avif') { pipeline = pipeline.avif({ quality: reqQuality }); outType = 'image/avif'; }
            const output = await pipeline.toBuffer();
            res.setHeader('Content-Type', outType);
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
            res.setHeader('Timing-Allow-Origin', '*');
            res.end(output);
          } catch (e) {
            // Fallback to original stream on transform failure
            res.setHeader('Content-Type', contentType || 'image/jpeg');
            upstreamRes.pipe(res);
          }
        });
      });
      upstreamReq.on('error', () => res.status(500).send('Failed to fetch image'));
    } catch (e) {
      res.status(500).send('Failed to fetch image');
    }
  }

  fetchAndPipe(targetUrl);
});

connectDB();

app.get('/', (req, res) => {
  res.send('Hoardings API is running');
});

app.use('/api/listings', listingsRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/bookings', bookingsRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/contact', contactRoutes);

app.listen(PORT, () => {
  if (process.env.NODE_ENV !== 'production') {
    console.log(`Server running on port ${PORT}`);
  }
}); 
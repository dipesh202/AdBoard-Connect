const express = require('express');
const router = express.Router();
const ContactMessage = require('../models/ContactMessage');

// POST /api/contact
router.post('/', async (req, res) => {
  try {
    const { email, phone, message } = req.body;
    if (!email || !phone || !message) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    const newMessage = new ContactMessage({ email, phone, message });
    await newMessage.save();
    res.status(201).json({ success: true, message: 'Message sent successfully!' });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router; 


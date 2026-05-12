// ================= BACKEND (Node.js + Express + MongoDB) =================
// File: server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI);
const ImageSchema = new mongoose.Schema({
    title: String,
    driveLink: String,
    description: String,
    createdAt: { type: Date, default: Date.now }
});

const Image = mongoose.model('Image', ImageSchema);

// POST - Save image data
app.post('/api/images', async (req, res) => {
    try {
        const { title, driveLink, description } = req.body;

        const newImage = new Image({ title, driveLink, description });
        await newImage.save();

        res.status(201).json(newImage);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET - Fetch all images
app.get('/api/images', async (req, res) => {
    try {
        const images = await Image.find().sort({ createdAt: -1 });
        res.json(images);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(5000, () => console.log('Server running on port 5000'));
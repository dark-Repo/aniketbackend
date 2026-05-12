// File: server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// UPDATE: Allow your Netlify URL to access the API
app.use(cors({
    origin: "https://aniket-kulkarni.netlify.app", // Your exact Netlify URL
    methods: ["GET", "POST"],
    credentials: true
}));

app.use(express.json());

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to MongoDB Atlas"))
    .catch(err => console.error("Could not connect to MongoDB", err));

const ImageSchema = new mongoose.Schema({
    title: String,
    driveLink: String,
    description: String,
    createdAt: { type: Date, default: Date.now }
});

const Image = mongoose.model('Image', ImageSchema);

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

app.get('/api/images', async (req, res) => {
    try {
        const images = await Image.find().sort({ createdAt: -1 });
        res.json(images);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE: Use process.env.PORT for deployment
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// Middleware - This must come BEFORE your routes
app.use(cors());
app.use(express.json());

// --- AI MOOD ANALYZER ROUTE ---
app.post('/api/mood/analyze', (req, res) => {
    const { text } = req.body;
    
    if (!text) {
        return res.status(400).json({ error: "Text is required" });
    }

    // Basic Logic (Mock AI)
    let mood = "Neutral";
    let score = 50;

    const positive = ["happy", "good", "great", "excited", "well", "blessed"];
    const negative = ["sad", "bad", "stressed", "tired", "angry", "anxious"];

    const lowerText = text.toLowerCase();

    if (positive.some(word => lowerText.includes(word))) {
        mood = "Positive 😊";
        score = 85;
    } else if (negative.some(word => lowerText.includes(word))) {
        mood = "Needs Support 💙";
        score = 30;
    }

    console.log(`Analyzed: "${text}" -> Result: ${mood}`);
    res.json({ label: mood, score: score });
});

// Root route to test if server is alive
app.get('/', (req, res) => {
    res.send("Mental Health API is running!");
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// MIDDLEWARE
app.use(cors()); // CRITICAL: Allows your Vue app to connect
app.use(express.json());

// 🟢 1. Status Route (The UI uses this to show "Online")
app.get('/', (req, res) => {
    res.send("Mental Health API is running! 🚀");
});

// 🤖 2. AI Analysis Route
app.post('/api/mood/analyze', (req, res) => {
    const { text } = req.body;
    
    if (!text) return res.status(400).json({ error: "No text provided" });

    let mood = "Neutral 😐";
    let score = 50;
    const lowerText = text.toLowerCase();
    
    // Simple Keyword "AI" Logic
    const positiveWords = ["happy", "good", "great", "excited", "well", "passed", "love"];
    const negativeWords = ["sad", "bad", "stressed", "tired", "angry", "failed", "anxious"];

    if (positiveWords.some(word => lowerText.includes(word))) {
        mood = "Positive 😊";
        score = Math.floor(Math.random() * (99 - 75 + 1)) + 75;
    } else if (negativeWords.some(word => lowerText.includes(word))) {
        mood = "Needs Support 💙";
        score = Math.floor(Math.random() * (45 - 15 + 1)) + 15;
    }

    console.log(`[Log] Analyzed: "${text.substring(0, 15)}..." -> ${mood}`);
    
    res.json({ 
        label: mood, 
        score: score,
        timestamp: new Date().toISOString()
    });
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
    console.log(`Server heartbeat: Active on Port ${PORT}`);
});
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// MIDDLEWARE
// Allow your GitHub Pages URL to talk to this server
app.use(cors()); 
app.use(express.json());

// --- AI MOOD LOGIC ---
app.post('/api/mood/analyze', (req, res) => {
    const { text } = req.body;
    
    if (!text) return res.status(400).json({ error: "No text provided" });

    let mood = "Neutral 😐";
    let score = 50;

    const lowerText = text.toLowerCase();
    
    // Keywords for Mock AI Analysis
    const positiveWords = ["happy", "good", "great", "excited", "well", "amazing", "pass"];
    const negativeWords = ["sad", "bad", "stressed", "tired", "angry", "fail", "anxious"];

    if (positiveWords.some(word => lowerText.includes(word))) {
        mood = "Positive 😊";
        score = Math.floor(Math.random() * (99 - 70 + 1)) + 70;
    } else if (negativeWords.some(word => lowerText.includes(word))) {
        mood = "Needs Support 💙";
        score = Math.floor(Math.random() * (40 - 10 + 1)) + 10;
    }

    console.log(`[AI Log] Analyzing: "${text.substring(0, 20)}..." -> Result: ${mood}`);
    
    res.json({ 
        label: mood, 
        score: score,
        timestamp: new Date().toISOString()
    });
});

// TEST ROUTE
app.get('/', (req, res) => {
    res.send("Mental Health AI Backend is ONLINE 🚀");
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
    console.log(`Backend Active on Port ${PORT}`);
});
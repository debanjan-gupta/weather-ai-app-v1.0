const express = require('express');
const cors = require('cors');
require('dotenv').config(); // This secretly loads the keys from your .env file

const app = express();
app.use(cors()); // Allows your frontend to connect
app.use(express.json()); // Allows the server to read JSON data
app.use(express.static(__dirname));

// 1. Endpoint for City Autocomplete
app.get('/api/cities', async (req, res) => {
    const { query } = req.query;
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${process.env.OPENWEATHER_API_KEY}`;
    
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
});

// 2. Endpoint for Live Weather
app.get('/api/weather', async (req, res) => {
    const { lat, lon } = req.query;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`;
    
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
});

// 3. Endpoint for Cloudflare AI Image Generation
app.post('/api/advice', async (req, res) => {
    const { city, temp, condition } = req.body;
    
    // 1. Craft a prompt for the Image AI model
    const prompt = `Full body fashion mannequin wearing a stylish outfit for ${condition} weather in ${city}, temperature ${temp} degrees Celsius, clean simple studio background, high quality fashion illustration`;

    // 2. Use Cloudflare's ultra-fast Stable Diffusion XL Lightning model
    const model = '@cf/bytedance/stable-diffusion-xl-lightning';
    const cloudflareUrl = `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/${model}`;

    try {
        const response = await fetch(cloudflareUrl, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ prompt: prompt })
        });

        // 3. Convert Cloudflare's raw binary image into a Base64 string for the frontend
        const arrayBuffer = await response.arrayBuffer();
        const base64Image = Buffer.from(arrayBuffer).toString('base64');
        const imageDataUrl = `data:image/png;base64,${base64Image}`;

        res.json({ image: imageDataUrl });

    } catch (error) {
        console.error("Image Generation Error:", error);
        res.status(500).json({ error: "Failed to generate outfit image." });
    }
});

// 4. Endpoint for 5-Day Weather Forecast
app.post('/api/forecast', async (req, res) => {
    const { city } = req.body;
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error("Forecast Error:", error);
        res.status(500).json({ error: "Failed to fetch forecast" });
    }
});

// Start the server
// Only start the server locally if we aren't on Vercel
if (process.env.NODE_ENV !== 'production') {
    app.listen(3000, () => console.log('Secure server running on http://localhost:3000'));
}

// Export the app for Vercel's serverless environment
module.exports = app;
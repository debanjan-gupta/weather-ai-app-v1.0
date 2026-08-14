# 🌤️ AI Weather & Style Dashboard (v1.0)

> A modern, full-stack weather application that combines live meteorological data, dynamic forecast graphs, and AI-generated fashion recommendations powered by Cloudflare Workers AI.

🌐 **Live Demo:** [https://weather-ai-app-eight.vercel.app](https://weather-ai-app-eight.vercel.app)

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Vercel](https://img.shields.io/badge/deployment-Vercel-black)
![NodeJS](https://img.shields.io/badge/backend-Express.js-green)
![AI](https://img.shields.io/badge/AI-Cloudflare_Workers_AI-orange)

---

## 🌟 Key Features

* 🔍 **City Autocomplete:** Fast location search powered by OpenWeather Geocoding.
* 📊 **Interactive Forecasts:** Dynamic 5-interval temperature trends rendered with **Chart.js**.
* 🎨 **AI Outfit Inspiration:** Generates visual outfit ideas based on real-time temperature and weather conditions using **Stable Diffusion XL Lightning** on Cloudflare Workers AI.
* 🔒 **Secure Architecture:** Backend API proxy built with **Express.js** to keep API keys hidden from client-side code.
* 📱 **Responsive Design:** Two-column split dashboard layout with modern glassmorphism aesthetic and smooth gradient backdrops.

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, JavaScript (ES6+), Chart.js
* **Backend:** Node.js, Express.js
* **APIs & AI:** 
  * OpenWeatherMap API (Current weather, 5-day forecast, Geocoding)
  * Cloudflare Workers AI (`@cf/bytedance/stable-diffusion-xl-lightning`)
* **Deployment:** Vercel (Serverless Functions)

---

## 🚀 Local Development Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/debanjan-gupta/weather-ai-app-v1.0.git](https://github.com/debanjan-gupta/weather-ai-app-v1.0.git)
   cd weather-ai-app-v1.0
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   OPENWEATHER_API_KEY=your_openweather_api_key
   CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id
   CLOUDFLARE_API_TOKEN=your_cloudflare_api_token
   ```

4. **Run the local server:**
   ```bash
   node server.js
   ```
   Open `http://localhost:3000` in your browser.

---

## 📄 License
This project is open-source and available under the [MIT License](https://opensource.org/licenses/MIT).
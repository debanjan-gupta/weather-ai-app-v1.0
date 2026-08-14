// Add this at the top to keep track of our Chart instance
let weatherChart = null;

// Grab our HTML elements (Updated to match the new HTML IDs)
const input = document.getElementById('cityInput');
const suggestionsBox = document.getElementById('autocomplete-list');
const weatherBox = document.getElementById('weatherBox');
const aiBox = document.getElementById('aiBox');

// --- 1. THE AUTOCOMPLETE ---
input.addEventListener('input', async (event) => {
    const query = event.target.value;
    
    if (query.length < 3) {
        suggestionsBox.innerHTML = ''; 
        return;
    }
    
    // We ask OUR server for the cities
    const response = await fetch(`http://localhost:3000/api/cities?query=${query}`);
    const cities = await response.json();
    
    suggestionsBox.innerHTML = '';
    
    cities.forEach(city => {
        const div = document.createElement('div');
        div.innerText = `${city.name}, ${city.country}`;
        div.onclick = () => fetchWeather(city.lat, city.lon, city.name);
        suggestionsBox.appendChild(div); 
    });
});

// --- 2. FETCH THE WEATHER ---
async function fetchWeather(lat, lon, cityName) {
    suggestionsBox.innerHTML = ''; 
    input.value = cityName; 
    
    // Show loading state
    weatherBox.innerHTML = `
        <h2>${cityName}</h2>
        <p>Loading weather data...</p>
    `;
    aiBox.innerHTML = ''; 
    
    try {
        // Fetch current weather using lat/lon
        const response = await fetch(`http://localhost:3000/api/weather?lat=${lat}&lon=${lon}`);
        const weatherData = await response.json();
        
        const temp = weatherData.main.temp;
        const condition = weatherData.weather[0].description;
        const humidity = weatherData.main.humidity;
        const windSpeed = weatherData.wind.speed;
        
        // 1. Render detailed weather on the LEFT
        weatherBox.innerHTML = `
            <h2>${cityName}</h2>
            <h1>${temp}°C</h1>
            <p><strong>Condition:</strong> ${condition}</p>
            <p><strong>Humidity:</strong> ${humidity}% | <strong>Wind:</strong> ${windSpeed} m/s</p>
        `;
        
        // 2. Fetch and draw the forecast graph (NEW)
        getForecast(cityName);

        // 3. Trigger the AI Image for the RIGHT
        getAiAdvice(cityName, temp, condition);
        
    } catch (error) {
        console.error("Error fetching weather:", error);
        weatherBox.innerHTML = `<p>Error loading weather data.</p>`;
    }
}

// --- 3. CALL CLOUDFLARE FOR OUTFIT IMAGE ---
async function getAiAdvice(city, temp, condition) {
    aiBox.innerHTML = '<p>🎨 AI is generating your outfit recommendation...</p>';
    
    try {
        const aiResponse = await fetch('http://localhost:3000/api/advice', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ city: city, temp: temp, condition: condition })
        });
        
        const aiData = await aiResponse.json();
        
        if (aiData.image) {
            // Render an image tag on your dashboard!
            aiBox.innerHTML = `
                <p style="margin-bottom: 10px; font-weight: bold; font-size: 1.2rem;">AI Outfit Inspiration:</p>
                <img src="${aiData.image}" alt="AI Outfit Recommendation" />
            `;
        } else {
            aiBox.innerHTML = '<p>Could not generate outfit image.</p>';
        }
    } catch (error) {
        aiBox.innerHTML = '<p>AI took a nap. Try again later!</p>';
    }
}

// --- 4. NEW: FETCH AND RENDER FORECAST CHART ---
async function getForecast(city) {
    try {
        const response = await fetch('http://localhost:3000/api/forecast', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ city: city })
        });
        const data = await response.json();

        // Grab the next 5 timeframes (every 3 hours)
        const labels = data.list.slice(0, 5).map(item => {
            const time = new Date(item.dt * 1000);
            return time.getHours() + ':00';
        });
        const temps = data.list.slice(0, 5).map(item => item.main.temp);

        renderChart(labels, temps);
    } catch (error) {
        console.error("Forecast error:", error);
    }
}

// Render the Chart.js graph
function renderChart(labels, temps) {
    const ctx = document.getElementById('forecastChart').getContext('2d');
    
    // Destroy the old chart if a user searches a new city
    if (weatherChart) {
        weatherChart.destroy();
    }

    weatherChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Temperature Forecast (°C)',
                data: temps,
                borderColor: '#764ba2',
                backgroundColor: 'rgba(118, 75, 162, 0.2)',
                borderWidth: 2,
                fill: true,
                tension: 0.4 // Makes the line smoothly curved
            }]
        },
        options: { 
            responsive: true, 
            maintainAspectRatio: false 
        }
    });
}
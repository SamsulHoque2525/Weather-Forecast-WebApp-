const apiKey = '4a58e69ea942c8fb1be86fe64e71730d'; // Replace with your API key

function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    if (!city) {
        alert('Please enter a city name');
        return;
    }

    // First, get coordinates using Geocoding API
    const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`;

    fetch(geoUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error fetching location data');
            }
            return response.json();
        })
        .then(geoData => {
            if (geoData.length === 0) {
                throw new Error('City not found');
            }
            const { lat, lon } = geoData[0];

            // Now, fetch weather using coordinates
            const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

            return fetch(weatherUrl);
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Error fetching weather data');
            }
            return response.json();
        })
        .then(data => {
            displayWeather(data);
        })
        .catch(error => {
            alert(error.message);
            document.getElementById('weatherInfo').classList.remove('show');
        });
}

function displayWeather(data) {
    const weatherInfo = document.getElementById('weatherInfo');
    const cityName = document.getElementById('cityName');
    const temperature = document.getElementById('temperature');
    const minTemp = document.getElementById('minTemp');
    const maxTemp = document.getElementById('maxTemp');
    const humidity = document.getElementById('humidity');
    const windDegree = document.getElementById('windDegree');
    const feelsLike = document.getElementById('feelsLike');
    const wind = document.getElementById('wind');
    const sunrise = document.getElementById('sunrise');
    const sunset = document.getElementById('sunset');

    cityName.textContent = `Weather for ${data.name}`;
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    minTemp.textContent = `Min Temperature is ${Math.round(data.main.temp_min)}°C`;
    maxTemp.textContent = `Max Temperature is ${Math.round(data.main.temp_max)}°C`;
    humidity.textContent = `Humidity: ${data.main.humidity}%`;
    windDegree.textContent = `Wind Degree: ${data.wind.deg}°`;
    feelsLike.textContent = `Feels Like: ${Math.round(data.main.feels_like)}°C`;
    wind.textContent = `Wind Speed: ${(data.wind.speed * 3.6).toFixed(2)} km/hr`; // Convert m/s to km/hr
    sunrise.textContent = `Sunrise: ${new Date(data.sys.sunrise * 1000).toLocaleTimeString()}`;
    sunset.textContent = `Sunset: ${new Date(data.sys.sunset * 1000).toLocaleTimeString()}`;

    weatherInfo.classList.add('show');
}

// Add enter key support
document.getElementById('cityInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getWeather();
    }
});

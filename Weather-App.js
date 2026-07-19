// Get DOM elements
let cityInput = document.querySelector("#cityInput");
let searchBtn = document.querySelector("#searchBtn");
let weatherBox = document.querySelector("#weatherBox");
async function getWeather() {
    let city = cityInput.value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    weatherBox.innerHTML = "<h2>⏳ Loading...</h2>";


    try {

        // ==========================
        // Step 1: Get city coordinates
        // ==========================

        let geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

        let geoResponse = await fetch(geoUrl);
        let geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            alert("City not found");
            return;
        }

        let lat = geoData.results[0].latitude;
        let lon = geoData.results[0].longitude;
        localStorage.setItem("lastCity", city);

        // ==========================
        // Step 2: Get weather data
        // ==========================
        
        let weatherUrl =
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,relative_humidity_2m,weather_code`;

        let weatherResponse = await fetch(weatherUrl);
        let weatherData = await weatherResponse.json();

        // ==========================
        // Step 3: Process weather data
        // ==========================

        let weatherCode = weatherData.current.weather_code;
        let weatherStatus = "";

        let temp = weatherData.current.temperature_2m;

        if (weatherCode === 0) {
            weatherStatus = "☀️ Clear Sky";
        } else if (weatherCode === 1) {
            weatherStatus = "🌤️ Mainly Clear";
        } else if (weatherCode === 2) {
            weatherStatus = "⛅ Partly Cloudy";
        } else if (weatherCode === 3) {
            weatherStatus = "☁️ Overcast";
        } else if (weatherCode === 61) {
            weatherStatus = "🌧️ Rain";
        } else if (weatherCode === 71) {
            weatherStatus = "❄️ Snow";
        } else if (weatherCode === 95) {
            weatherStatus = "⛈️ Thunderstorm";
        } else {
            weatherStatus = "❓ Unknown";
        }

        // ==========================
        // Step 4: Update UI
        // ==========================

        weatherBox.style.textAlign = "center";
        weatherBox.style.paddingTop = "40px";

        weatherBox.innerHTML = `
        <h1 class="city-name">📍${city}</h1>
        <br>
        🌡️ Temperature: ${weatherData.current.temperature_2m}°C
        <br>
        💨 Wind Speed: ${weatherData.current.wind_speed_10m} km/h
        <br>
        🌍 Longitude: ${weatherData.longitude}
        <br>
        🌍 Latitude: ${weatherData.latitude}
        <br>
        💧 Humidity: ${weatherData.current.relative_humidity_2m}%
        <br>
        🌤️ Weather: ${weatherStatus}
        `;

        // ==========================
        // Step 5: Change color based on temperature
        // ==========================

        if (temp >= 30) {
            weatherBox.style.backgroundColor = "red";
        }
        else if (temp >= 15) {
            weatherBox.style.backgroundColor = "orange";
        }
        else {
            weatherBox.style.backgroundColor = "lightblue";
        }
    }
    catch (error) {
        weatherBox.innerHTML = "❌ Failed to load weather data";
        console.log(error);
    }

}

let savedCity = localStorage.getItem("lastCity");

// ==========================
// Load last searched city
// ==========================

if (savedCity) {
    cityInput.value = savedCity;
    getWeather();
}

searchBtn.addEventListener("click", function () {
    getWeather();
});
cityInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        getWeather();
    }
});
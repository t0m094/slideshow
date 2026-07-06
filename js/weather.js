async function loadWeather(settings) {

    // Default to Berlin
    if (!settings.latitude || !settings.longitude) {

        settings = {
            location: "Berlin",
            country: "Germany",
            latitude: 52.52437,
            longitude: 13.41053,
            timezone: "Europe/Berlin"
        };

        localStorage.setItem("settings", JSON.stringify(settings));

        document.getElementById("location").value =
            `${settings.location}, ${settings.country}`;
    }

    const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${settings.latitude}` +
        `&longitude=${settings.longitude}` +
        `&current=temperature_2m,relative_humidity_2m,weather_code`;

    const response = await fetch(url);
    const data = await response.json();

    document.getElementById("temperature").textContent =
        Math.round(data.current.temperature_2m) + "°";

    document.getElementById("humidity").textContent =
        data.current.relative_humidity_2m + "%";

    document.getElementById("icon").textContent =
        weatherIcon(data.current.weather_code);
}

function weatherIcon(code) {

    if (code === 0) return "☀️";
    if ([1,2,3].includes(code)) return "⛅";
    if ([45,48].includes(code)) return "🌫️";
    if ([51,53,55,61,63,65,80,81,82].includes(code)) return "🌧️";
    if ([71,73,75,85,86].includes(code)) return "❄️";
    if ([95,96,99].includes(code)) return "⛈️";

    return "❔";
}

document.addEventListener("DOMContentLoaded", () => {

    const settings =
        JSON.parse(localStorage.getItem("settings")) || {};

    loadWeather(settings);

    // Refresh every 10 minutes
    setInterval(() => {
        loadWeather(
            JSON.parse(localStorage.getItem("settings")) || {}
        );
    }, 600000);

});
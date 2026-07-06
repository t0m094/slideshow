const menu = document.getElementById("settingsMenu");
const btn = document.getElementById("settingsBtn");
const locationInput = document.getElementById("location");
const locationResults = document.getElementById("locationResults");

const defaultSettings = {
    location: "",
    country: "",
    latitude: null,
    longitude: null,
    timezone: ""
};

let settings = JSON.parse(localStorage.getItem("settings")) || defaultSettings;

// Fill input
locationInput.value = settings.location
    ? `${settings.location}${settings.country ? ", " + settings.country : ""}`
    : "";

// Open/close menu
btn.onclick = () => {
    menu.classList.toggle("open");
};

// Save button (optional)
document.getElementById("saveSettings").onclick = () => {
    localStorage.setItem("settings", JSON.stringify(settings));
    menu.classList.remove("open");

    if (typeof loadWeather === "function") {
        loadWeather(settings);
    }
};

let timeout;

locationInput.addEventListener("input", () => {

    clearTimeout(timeout);

    const search = locationInput.value.trim();

    if (search.length < 3) {
        locationResults.style.display = "none";
        locationResults.innerHTML = "";
        return;
    }

    timeout = setTimeout(async () => {

        try {

            const response = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(search)}&count=5&language=en&format=json`
            );

            const data = await response.json();

            locationResults.innerHTML = "";

            if (!data.results) {
                locationResults.style.display = "none";
                return;
            }

            data.results.forEach(city => {

                const div = document.createElement("div");
                div.className = "result";

                div.innerHTML = `
                    <div class="city">${city.name}</div>
                    <div class="country">${city.country}</div>
                `;

                div.onclick = () => {

                    settings = {
                        ...settings,
                        location: city.name,
                        country: city.country,
                        latitude: city.latitude,
                        longitude: city.longitude,
                        timezone: city.timezone || ""
                    };

                    locationInput.value = `${city.name}, ${city.country}`;

                    localStorage.setItem("settings", JSON.stringify(settings));

                    locationResults.style.display = "none";
                    locationResults.innerHTML = "";

                    if (typeof loadWeather === "function") {
                        loadWeather(settings);
                    }
                };

                locationResults.appendChild(div);

            });

            locationResults.style.display = "block";

        } catch (err) {
            console.error(err);
        }

    }, 300);

});

// Hide results when clicking elsewhere
document.addEventListener("click", e => {

    if (!locationInput.contains(e.target) &&
        !locationResults.contains(e.target)) {

        locationResults.style.display = "none";
    }

});
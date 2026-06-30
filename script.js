// OpenWeatherMap API details
// Dynamic New Working API Details (2026 Updated)
const apiKey = "4d8fb5b93d4af21d66a2948710284366"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// HTML Elements select kora
const searchInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");

const cityElement = document.getElementById("city");
const tempElement = document.getElementById("temp");
const descElement = document.getElementById("description");
const humidityElement = document.getElementById("humidity");

// Weather Data Fetch korar function
async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        // Jodi city khunje na pay (Error 404)
        if(response.status === 404) {
            alert("Oops! City not found. Correct name likho.");
            return;
        }

        const data = await response.json();
        console.log(data); // Console-e full data dekhar jonno

        // HTML interface update kora dynamic data diye
        cityElement.innerText = data.name;
        tempElement.innerText = Math.round(data.main.temp) + "°C";
        descElement.innerText = data.weather[0].description;
        humidityElement.innerText = "Humidity: " + data.main.humidity + "%";

    } catch (error) {
        console.error("Kothao ekta jhamela hoyeche:", error);
    }
}

// Button-e click korle weather check hobe
searchBtn.addEventListener("click", () => {
    if(searchInput.value.trim() !== "") {
        checkWeather(searchInput.value);
    } else {
        alert("Please enter a city name first!");
    }
});

// Input box-e Enter chapleo jeno search hoy
searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        if(searchInput.value.trim() !== "") {
            checkWeather(searchInput.value);
        } else {
            alert("Please enter a city name first!");
        }
    }
});

// By default prothome Dhaka-r weather dekhabe
checkWeather("Dhaka");
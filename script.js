// Reemplaza esto con tu propia API key gratuita de https://openweathermap.org/api
const API_KEY = "176124dd91e6afbb4fedff3f7a429e99";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const form = document.getElementById("search-form");
const input = document.getElementById("city-input");
const messageEl = document.getElementById("message");
const loader = document.getElementById("loader");
const card = document.getElementById("weather-card");

const cityNameEl = document.getElementById("city-name");
const dateTimeEl = document.getElementById("date-time");
const iconEl = document.getElementById("weather-icon");
const tempEl = document.getElementById("temperature");
const descriptionEl = document.getElementById("description");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const feelsLikeEl = document.getElementById("feels-like");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = input.value.trim();

  if (!city) {
    showMessage("Escribe el nombre de una ciudad.");
    return;
  }

  getWeather(city);
});

async function getWeather(city) {
  clearMessage();
  card.classList.add("hidden");
  loader.classList.remove("hidden");

  try {
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=es`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Ciudad no encontrada. Verifica el nombre.");
      }
      if (response.status === 401) {
        throw new Error("API key inválida. Revisa tu clave en script.js.");
      }
      throw new Error("No se pudo obtener el clima. Intenta de nuevo.");
    }

    const data = await response.json();
    renderWeather(data);
  } catch (error) {
    showMessage(error.message);
  } finally {
    loader.classList.add("hidden");
  }
}

function renderWeather(data) {
  cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
  dateTimeEl.textContent = formatDate(new Date());

  const iconCode = data.weather[0].icon;
  iconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  iconEl.alt = data.weather[0].description;

  tempEl.textContent = Math.round(data.main.temp);
  descriptionEl.textContent = data.weather[0].description;
  humidityEl.textContent = `${data.main.humidity}%`;
  windEl.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
  feelsLikeEl.textContent = `${Math.round(data.main.feels_like)}°C`;

  card.classList.remove("hidden");
}

function formatDate(date) {
  const options = {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  };
  const formatted = date.toLocaleDateString("es-ES", options);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function showMessage(text) {
  messageEl.textContent = text;
}

function clearMessage() {
  messageEl.textContent = "";
}

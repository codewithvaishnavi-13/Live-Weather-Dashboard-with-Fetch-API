// 1) Get a free API key from https://openweathermap.org/api and paste it below.
const API_KEY = "key_cHgXocSHMcBDPbQE";


const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const weatherContainer = document.getElementById("weatherContainer");
const forecastContainer = document.getElementById("forecastContainer");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchWeather();
});


async function searchWeather() {
  const city = cityInput.value.trim();
  if (!city) return showError("Please enter a city name.");
  if (!/^[\p{L}\s.'-]+$/u.test(city)) return showError("Please enter a valid city name.");
  if (API_KEY === "YOUR_API_KEY_HERE") return showError("Add your OpenWeather API key in script.js first.");

  setLoading(true);
  weatherContainer.classList.add("hidden");
  try {
    // Make both requests concurrently to reduce waiting time.
    const [current, forecast] = await Promise.all([getCurrentWeather(city), getForecast(city)]);
    renderCurrentWeather(current);
    renderForecast(forecast);
    message.textContent = "";
    weatherContainer.classList.remove("hidden");
  } catch (error) {
    showError(error.message || "Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
}


async function getCurrentWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(await getApiError(response, "current weather"));
  return response.json();
}


async function getForecast(city) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(await getApiError(response, "forecast"));
  return response.json();
}


async function getApiError(response, type) {
  if (response.status === 404) return "City not found. Check the spelling and try again.";
  if (response.status === 401) return "API key is invalid or not activated yet. Check your key and try again later.";
  if (response.status === 429) return "Too many requests. Please wait a little and retry.";
  return `Could not load ${type} (HTTP ${response.status}). Please retry.`;
}


function renderCurrentWeather(data) {
  document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById("temperature").textContent = Math.round(data.main.temp);
  document.getElementById("description").textContent = data.weather[0].description;
  document.getElementById("feelsLike").textContent = `${Math.round(data.main.feels_like)}°C`;
  document.getElementById("humidity").textContent = `${data.main.humidity}%`;
  document.getElementById("wind").textContent = `${data.wind.speed} m/s`;
  setWeatherIcon(document.getElementById("weatherIcon"), data.weather[0].icon, data.weather[0].description);
}


function setWeatherIcon(img, iconCode, description) {
  img.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  img.alt = description;
}


// Select one forecast item per calendar day, preferring the entry closest to noon.
function getDailyForecast(data) {
  const daily = new Map();
  data.list.forEach((item) => {
    const dateKey = item.dt_txt.slice(0, 10);
    const hour = Number(item.dt_txt.slice(11, 13));
    const distance = Math.abs(hour - 12);
    const existing = daily.get(dateKey);
    if (!existing || distance < existing.distance) daily.set(dateKey, { item, distance });
  });
  // API forecast spans 5 days (40 three-hour entries). Keep the next five calendar days.
  return [...daily.values()].slice(0, 5).map(entry => entry.item);
}


function renderForecast(data) {
  forecastContainer.replaceChildren();
  getDailyForecast(data).forEach((day) => {
    const date = new Date(day.dt * 1000);
    const dayName = date.toLocaleDateString(undefined, { weekday: "short" });
    const iconCode = day.weather[0].icon;
    const description = day.weather[0].description;

    const card = document.createElement("article");
    card.className = "forecast-card";

    const dayLabel = document.createElement("p");
    dayLabel.className = "day";
    dayLabel.textContent = dayName;

    const icon = document.createElement("img");
    setWeatherIcon(icon, iconCode, description);

    const temperature = document.createElement("p");
    temperature.className = "temp";
    temperature.textContent = `${Math.round(day.main.temp)}°C`;

    const condition = document.createElement("p");
    condition.className = "condition";
    condition.textContent = description;

    const range = document.createElement("p");
    range.className = "range";
    range.textContent = `Feels ${Math.round(day.main.feels_like)}°`;

    card.append(dayLabel, icon, temperature, condition, range);
    forecastContainer.appendChild(card);
  });
}


function showError(text) {
  message.textContent = text;
}


function setLoading(isLoading) {
  searchBtn.disabled = isLoading;
  searchBtn.textContent = isLoading ? "Loading…" : "Search";
  if (isLoading) message.textContent = "Getting weather data…";
}

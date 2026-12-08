import { formatCityTime, updateCityClock } from "./dateTime.js";

const conditionIcons = {
  clear: "fa-sun",
  clouds: "fa-cloud-sun",
  rain: "fa-cloud-rain",
  drizzle: "fa-cloud-rain",
  thunderstorm: "fa-cloud-bolt",
  snow: "fa-snowflake",
  mist: "fa-smog",
  smoke: "fa-smog",
  haze: "fa-smog",
  dust: "fa-smog",
  fog: "fa-smog",
  sand: "fa-smog",
  ash: "fa-smog",
  squall: "fa-wind",
  tornado: "fa-tornado",
};

function formatTemperature(value) {
  return Number(value).toFixed(1);
}

function formatCompassDirection(degrees) {
  if (!Number.isFinite(degrees)) return "Calm";

  const compassPoints = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  const heading = Math.round(degrees / 22.5) % compassPoints.length;
  return `${Math.round(degrees)}° (${compassPoints[heading]})`;
}

export function renderWeather(weather, elements) {
  const details = weather.weather[0];
  const condition = details.description;
  const iconName = conditionIcons[details.main.toLowerCase()] || "fa-cloud";
  const timezoneOffset = weather.timezone;

  elements.city.textContent = weather.name;
  elements.condition.textContent = condition;
  elements.conditionIcon.className = `fa-solid ${iconName}`;
  elements.temperature.textContent = formatTemperature(weather.main.temp);
  elements.feelsLike.textContent = formatTemperature(weather.main.feels_like);
  elements.tempMin.textContent = formatTemperature(weather.main.temp_min);
  elements.tempMax.textContent = formatTemperature(weather.main.temp_max);
  elements.humidity.textContent = weather.main.humidity;
  elements.pressure.textContent = weather.main.pressure;
  elements.visibility.textContent = Number(weather.visibility).toLocaleString("en-US");
  elements.windSpeed.textContent = Number(weather.wind.speed).toFixed(1);
  elements.windDirection.textContent = formatCompassDirection(weather.wind.deg);
  elements.cloudCover.textContent = weather.clouds.all;
  elements.sunrise.textContent = formatCityTime(weather.sys.sunrise, timezoneOffset);
  elements.sunset.textContent = formatCityTime(weather.sys.sunset, timezoneOffset);
  elements.bannerCondition.textContent = `${condition} in ${weather.name}`;
  updateCityClock(weather, elements);
}

export function renderAirQuality(data, elements) {
  const aqiDescriptions = ["Good", "Fair", "Moderate", "Poor", "Very poor"];
  const aqi = data.list?.[0]?.main?.aqi;
  const description = aqiDescriptions[aqi - 1];

  elements.airQuality.textContent = description
    ? `Air quality: ${description.toLowerCase()}.`
    : "Air quality data is currently unavailable.";
}

export function renderAirQualityUnavailable(elements) {
  elements.airQuality.textContent = "Air quality data is currently unavailable.";
}

import { AIR_API_URL, WEATHER_API_URL, getApiKey } from "./config.js";

async function buildApiUrl(baseUrl, parameters) {
  const apiKey = await getApiKey();
  const query = new URLSearchParams({ ...parameters, appid: apiKey });
  return `${baseUrl}?${query.toString()}`;
}

async function fetchJson(url) {
  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || `Weather service returned ${response.status}.`);
  }

  return data;
}

export async function fetchWeather(city) {
  const url = await buildApiUrl(WEATHER_API_URL, {
    q: city,
    units: "metric",
  });
  return fetchJson(url);
}

export async function fetchAirQuality(weather) {
  const url = await buildApiUrl(AIR_API_URL, {
    lat: weather.coord.lat,
    lon: weather.coord.lon,
  });
  return fetchJson(url);
}

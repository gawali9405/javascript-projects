import { fetchAirQuality, fetchWeather } from "./api.js";
import { DEFAULT_CITY } from "./config.js";
import {
  renderAirQuality,
  renderAirQualityUnavailable,
  renderWeather,
} from "./weather.js";

function showStatus(elements, message, isError = false) {
  elements.status.textContent = message;
  elements.status.classList.toggle("is-visible", Boolean(message));
  elements.status.classList.toggle("is-error", isError);
}

export function initializeSearch(elements) {
  elements.searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    void loadWeather(elements.citySearch.value, elements);
  });

  elements.refreshButton.addEventListener("click", () => {
    void loadWeather(elements.citySearch.value || DEFAULT_CITY, elements);
  });
}

export async function loadWeather(city, elements) {
  const normalizedCity = city.trim();
  if (!normalizedCity) {
    showStatus(elements, "Enter a city name to search.", true);
    return;
  }

  const refreshIcon = elements.refreshButton.querySelector("i");
  elements.refreshButton.disabled = true;
  refreshIcon.classList.add("fa-spin");
  showStatus(elements, `Loading weather for ${normalizedCity}...`);

  try {
    const weather = await fetchWeather(normalizedCity);
    renderWeather(weather, elements);
    elements.citySearch.value = weather.name;
    showStatus(elements, "");

    try {
      const airQuality = await fetchAirQuality(weather);
      renderAirQuality(airQuality, elements);
    } catch (error) {
      console.error("Could not load air quality:", error);
      renderAirQualityUnavailable(elements);
    }
  } catch (error) {
    console.error("Could not load weather:", error);
    showStatus(elements, `Could not load weather for "${normalizedCity}". ${error.message}`, true);
  } finally {
    elements.refreshButton.disabled = false;
    refreshIcon.classList.remove("fa-spin");
  }
}

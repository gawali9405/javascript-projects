import { DEFAULT_CITY } from "./config.js";
import { initializeSearch, loadWeather } from "./search.js";

const elements = {
  searchForm: document.querySelector("#search-form"),
  citySearch: document.querySelector("#city-search"),
  refreshButton: document.querySelector("#refresh-button"),
  status: document.querySelector("#status-message"),
  city: document.querySelector("#city-name"),
  condition: document.querySelector("#condition-label"),
  conditionIcon: document.querySelector("#condition-icon"),
  temperature: document.querySelector("#temperature"),
  feelsLike: document.querySelector("#feels-like"),
  tempMin: document.querySelector("#temp-min"),
  tempMax: document.querySelector("#temp-max"),
  humidity: document.querySelector("#humidity"),
  pressure: document.querySelector("#pressure"),
  visibility: document.querySelector("#visibility"),
  windSpeed: document.querySelector("#wind-speed"),
  windDirection: document.querySelector("#wind-direction"),
  cloudCover: document.querySelector("#cloud-cover"),
  sunrise: document.querySelector("#sunrise"),
  sunset: document.querySelector("#sunset"),
  airQuality: document.querySelector("#air-quality span"),
  bannerCondition: document.querySelector("#banner-condition"),
  currentDate: document.querySelector("#current-date"),
  currentTime: document.querySelector("#current-time"),
};

initializeSearch(elements);

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".nav-link.is-active")?.classList.remove("is-active");
    link.classList.add("is-active");
    document.querySelectorAll(".nav-link").forEach((item) => item.removeAttribute("aria-current"));
    link.setAttribute("aria-current", "page");
  });
});

void loadWeather(DEFAULT_CITY, elements);

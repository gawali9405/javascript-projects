export function formatCityTime(unixTime, timezoneOffset) {
  const cityTime = new Date((unixTime + timezoneOffset) * 1000);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(cityTime);
}

export function formatCityDate(unixTime, timezoneOffset) {
  const cityDate = new Date((unixTime + timezoneOffset) * 1000);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(cityDate);
}

export function updateCityClock(weather, elements) {
  const currentTime = Date.now() / 1000;
  elements.currentDate.textContent = formatCityDate(currentTime, weather.timezone);
  elements.currentTime.textContent = formatCityTime(currentTime, weather.timezone);
}

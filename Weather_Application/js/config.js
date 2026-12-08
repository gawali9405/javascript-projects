export const DEFAULT_CITY = "Mumbai";
export const WEATHER_API_URL = "https://api.openweathermap.org/data/2.5/weather";
export const AIR_API_URL = "https://api.openweathermap.org/data/2.5/air_pollution";

const ENV_FILE_URL = new URL("../.env", import.meta.url);
let apiKeyPromise;

async function readApiKeyFromEnv() {
  const response = await fetch(ENV_FILE_URL, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Could not load a local API key. Create js/config.local.js or serve the project-root .env file.");
  }

  const contents = await response.text();
  const keyLine = contents.split(/\r?\n/).find((line) => {
    const trimmedLine = line.trim();
    if (!trimmedLine || trimmedLine.startsWith("#")) return false;

    const separator = trimmedLine.indexOf("=");
    if (separator < 0) return false;

    const name = trimmedLine.slice(0, separator).trim().toLowerCase();
    return name === "openweather_api_key" || name === "apikey";
  });

  if (!keyLine) {
    throw new Error(".env must define OPENWEATHER_API_KEY.");
  }

  const rawKey = keyLine.slice(keyLine.indexOf("=") + 1).trim();
  const apiKey = rawKey.replace(/^(['"])(.*)\1$/, "$2").trim();
  if (!apiKey) {
    throw new Error("OPENWEATHER_API_KEY in .env is empty.");
  }

  return apiKey;
}

async function readApiKey() {
  let localConfig;
  try {
    localConfig = await import("./config.local.js");
  } catch (error) {
    if (!(error instanceof TypeError)) throw error;
    return readApiKeyFromEnv();
  }

  if (typeof localConfig.API_KEY !== "string" || !localConfig.API_KEY.trim()) {
    throw new Error("js/config.local.js must export a non-empty API_KEY.");
  }

  return localConfig.API_KEY.trim();
}

export function getApiKey() {
  if (!apiKeyPromise) {
    apiKeyPromise = readApiKey().catch((error) => {
      apiKeyPromise = undefined;
      throw error;
    });
  }

  return apiKeyPromise;
}

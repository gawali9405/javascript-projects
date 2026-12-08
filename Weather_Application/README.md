# Weather Application

## Local API key

Create `js/config.local.js` with your OpenWeather API key:

```text
export const API_KEY = "your_openweather_api_key";
```

`js/config.local.js` is excluded from Git. The app also supports a project-root `.env` file containing `OPENWEATHER_API_KEY=your_openweather_api_key` when your local server allows `.env` requests.

Run the app from a local HTTP server (for example, VS Code Live Server or `python -m http.server`) so the JavaScript modules can load the local configuration.

Because this is a browser-based app, its API key is visible to visitors while requests are made. For a public deployment, use a server-side API proxy and restrict the key in your OpenWeather account.

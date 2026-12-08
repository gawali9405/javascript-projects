# Weather Application

A responsive weather dashboard for checking current conditions, air quality, and key weather details for a searched city.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=222222)](https://developer.mozilla.org/docs/Web/JavaScript)
[![OpenWeather](https://img.shields.io/badge/OpenWeather-API-orange?style=for-the-badge)](https://openweathermap.org/api)

## Project Overview

Weather Application is a client-side dashboard built with HTML, CSS, and vanilla JavaScript modules. It loads current weather for Mumbai by default, and lets you search for another city or refresh the displayed conditions.

Weather data comes from OpenWeather. The dashboard presents current conditions alongside air quality, temperature range, humidity, pressure, visibility, wind, cloud coverage, and sunrise and sunset times. The date and time are formatted using the selected city's timezone.

## Live Demo

> **Not deployed yet.** Add the deployed application URL here when one is available.

## Screenshots

### Desktop

![Weather Application desktop dashboard](./screenshots/dashboard.png)

### Tablet

_Screenshot placeholder: add a tablet capture when available._

### Mobile

_Screenshot placeholder: add a mobile capture when available._

## Features

- Search weather by city name using the search button or Enter key.
- Load Mumbai weather by default and refresh the current city's weather on demand.
- Display current temperature, weather condition, and feels-like temperature.
- Show minimum and maximum temperature, humidity, atmospheric pressure, and visibility.
- Show wind speed and compass direction, cloud coverage, and sunrise and sunset times.
- Display an air-quality category from the OpenWeather Air Pollution API; show an unavailable message if that request fails.
- Format the date, current time, sunrise, and sunset for the selected city's timezone.
- Show weather-fetch errors in the dashboard.
- Adapt the sidebar and weather cards for desktop, tablet, and mobile screens.

## Technologies Used

- HTML5
- CSS3
- JavaScript ES6+ modules (no framework or build step)
- OpenWeather Current Weather Data API and Air Pollution API
- Font Awesome 6.7.2 for icons
- Google Fonts (DM Sans)

## Project Structure

```text
Weather_Application/
├── .gitignore
├── README.md
├── index.html
├── assets/
│   └── images/
│       └── bcg.png
├── css/
│   ├── cards.css
│   ├── header.css
│   ├── responsive.css
│   ├── sidebar.css
│   ├── style.css
│   └── weather.css
├── js/
│   ├── api.js
│   ├── config.js
│   ├── config.local.js   # Local-only API key; ignored by Git
│   ├── dateTime.js
│   ├── script.js
│   ├── search.js
│   └── weather.js
└── screenshots/
    └── dashboard.png
```

`js/config.local.js` is a local configuration file and is excluded from Git. Create it during setup; it will not be present in a clean clone.

| File or folder | Responsibility |
| --- | --- |
| `index.html` | Dashboard markup and stylesheet/module entry-point references. |
| `css/style.css` | Global reset, design tokens, typography, page background, and main layout. |
| `css/sidebar.css` | Sidebar, logo, and navigation styling. |
| `css/header.css` | City search, date/time header, refresh control, and status messages. |
| `css/weather.css` | Main weather panel, air-quality message, and condition banner. |
| `css/cards.css` | Weather metric and detail cards. |
| `css/responsive.css` | Tablet, mobile, and short-screen layout adjustments. |
| `js/config.js` | API endpoints, default city, and local API-key loading. |
| `js/config.local.js` | Local-only API-key export; create it locally and do not commit it. |
| `js/api.js` | OpenWeather requests, URL construction, and HTTP response handling. |
| `js/dateTime.js` | City-local date/time and timezone formatting. |
| `js/weather.js` | Weather values, icons, and air-quality rendering. |
| `js/search.js` | Search and refresh events, API coordination, and visible error messages. |
| `js/script.js` | DOM setup, navigation events, and default-city initialization. |
| `assets/images/bcg.png` | Weather-themed page and card background image. |
| `screenshots/dashboard.png` | Existing desktop dashboard screenshot. |

## OpenWeather API Integration

The application requests current conditions from OpenWeather's [Current Weather Data API](https://openweathermap.org/api) and air-quality data from its Air Pollution API. Weather requests use metric units. The air-quality request uses the coordinates returned with the city's weather data.

To obtain an API key:

1. Create an account at [OpenWeather](https://openweathermap.org/).
2. Generate an API key from your account.
3. Configure it locally using one of the methods below.

### Recommended local configuration

Create `js/config.local.js` and export your key:

```js
export const API_KEY = "YOUR_OPENWEATHER_API_KEY";
```

The file is excluded by `.gitignore`. `js/config.js` checks this file first.

Alternatively, if your local web server allows access to dotfiles, create a project-root `.env` file:

```text
OPENWEATHER_API_KEY=YOUR_OPENWEATHER_API_KEY
```

The application reads `.env` when `js/config.local.js` is not available. If both are configured, `js/config.local.js` takes precedence.

> **Key security:** This is a browser-based application. The key is included in client-side API requests and can be seen by visitors in browser developer tools. Ignoring local configuration files prevents accidental commits, but does not hide a key from users. Restrict the key in your OpenWeather account and use a server-side proxy for a public deployment.

## Installation and Setup

1. Clone the repository and enter the application folder:

   ```bash
   git clone https://github.com/gawali9405/javascript-projects.git
   cd javascript-projects/Weather_Application
   ```

2. Add the API key using the [local configuration steps above](#recommended-local-configuration).

3. Serve the folder over HTTP. For example, from the `Weather_Application` directory:

   ```bash
   python -m http.server 8000
   ```

   Then open [http://localhost:8000](http://localhost:8000).

   You can also open the project folder in VS Code and use the Live Server extension on `index.html`. A local server is required because the app uses JavaScript modules; some servers may block `.env`, so `js/config.local.js` is the recommended key configuration for local development.

No package installation or build command is required. The application needs an internet connection to contact OpenWeather and load the external Font Awesome and Google Fonts stylesheets.

## How to Use

1. Start the application using a local HTTP server.
2. The dashboard loads current weather for Mumbai.
3. Enter a city in the **Search city** field and submit with the search button or Enter.
4. Review the current weather, air quality, and detail cards.
5. Use the refresh button to request updated conditions for the displayed city.

If a weather request fails, an error message appears in the dashboard. If only the air-quality request fails, the weather remains visible and the air-quality card reports that its data is unavailable.

## Responsive Design

- **Desktop:** Vertical sidebar, four weather metric cards in one row, and three weather detail cards in one row.
- **Tablet:** Compact icon sidebar, metric cards in two columns, and detail cards arranged for the narrower layout.
- **Mobile:** Compact horizontal navigation, stacked search controls, and weather cards that use one or two columns depending on screen width.

The page avoids horizontal overflow. Tablet and mobile layouts scroll vertically when needed so the stacked dashboard content remains accessible.

## Future Improvements

- Add a multi-day forecast; the current dashboard displays current conditions only.
- Add optional browser geolocation and saved favorite cities.
- Add a Celsius/Fahrenheit unit selector.
- Add weather alerts and historical weather views.
- Add automated tests and a server-side API proxy for public deployment.

## Author

- **GitHub:** [gawali9405](https://github.com/gawali9405)
- **LinkedIn:** [Sandip Gawali](https://linkedin.com/in/sandip-gawali-490264291)

## License

No `LICENSE` file is currently included in this project, so no license is specified. Consider adding an MIT License if you want to publish the project as open source.

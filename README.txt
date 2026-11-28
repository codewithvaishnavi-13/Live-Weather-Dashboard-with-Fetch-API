LIVE WEATHER DASHBOARD
====================
A beginner-friendly HTML, CSS and JavaScript project using the OpenWeather API.


FILES
-----
index.html  - Page structure
style.css   - Responsive styling
script.js   - Fetch API, async/await, validation, rendering and errors


SETUP
-----
1. Extract the ZIP file.
2. Sign up for an OpenWeather account: https://openweathermap.org/api
3. Get an API key from your account's API keys page.
4. Open script.js in a text editor.
5. Replace YOUR_API_KEY_HERE with your API key.
6. Save script.js.
7. Open the project folder in VS Code and use Live Server to open index.html.


HOW TO USE
-----------
Type a city (for example, Pune, London, Tokyo) in the search field and press Search
or Enter. Current conditions and a five-day forecast should load.


NOTES
-----
- This project uses the OpenWeather current weather and 5-day/3-hour forecast APIs.
- The API key is visible in browser code. This is acceptable for a learning/demo project,
  but do not use this approach for a production app with a valuable key.
- Forecast API data is in 3-hour blocks. The app chooses one entry per date,
  preferring the forecast closest to noon.
- If the key is newly created, API access may take a while to activate.

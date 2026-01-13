import { useState } from "react";
import SearchBox from "./components/SearchBox";
import CurrentWeather from "./components/CurrentWeather";
import Forecast from "./components/Forecast";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import { getCurrentWeather, getForecast } from "./services/weatherApi";

function App() {
  const [city, setCity] = useState("");
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city) return;

    setLoading(true);
    setError("");
    setCurrent(null);
    setForecast(null);

    try {
      const currentData = await getCurrentWeather(city);
      const forecastData = await getForecast(city);

      setCurrent(currentData);
      setForecast(forecastData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Weather Forecaster 🌦️</h1>

      <SearchBox city={city} setCity={setCity} onSearch={fetchWeather} />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      {current && <CurrentWeather data={current} />}
      {forecast && <Forecast list={forecast.list} />}
    </div>
  );
}

export default App;

function CurrentWeather({ data }) {
  return (
    <div className="card">
      <h2>{data.name}</h2>
      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt="weather icon"
      />
      <p>🌡️ {data.main.temp} °C</p>
      <p>💧 {data.main.humidity}%</p>
      <p>{data.weather[0].description}</p>
    </div>
  );
}

export default CurrentWeather;

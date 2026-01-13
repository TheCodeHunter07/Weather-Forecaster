function Forecast({ list }) {
  return (
    <div>
      <h3>5-Day Forecast</h3>
      <div className="forecast">
        {list
          .filter((_, i) => i % 8 === 0)
          .map((item, index) => (
            <div className="forecast-card" key={index}>
              <p>{item.dt_txt.split(" ")[0]}</p>
              <img
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                alt="icon"
              />
              <p>{item.main.temp} °C</p>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Forecast;

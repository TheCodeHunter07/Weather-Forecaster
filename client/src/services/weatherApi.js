const BASE_URL = "http://127.0.0.1:8000/weather";

export const getCurrentWeather = async (city) => {
  const res = await fetch(`${BASE_URL}/current?city=${city}`);
  if (!res.ok) throw new Error("City not found");
  return res.json();
};

export const getForecast = async (city) => {
  const res = await fetch(`${BASE_URL}/forecast?city=${city}`);
  if (!res.ok) throw new Error("Forecast error");
  return res.json();
};

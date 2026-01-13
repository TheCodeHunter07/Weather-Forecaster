import requests
from app.core.config import WEATHER_API_KEY, WEATHER_BASE_URL


def get_current_weather(city: str):
    url = f"{WEATHER_BASE_URL}/weather"
    params = {
        "q": city,
        "appid": WEATHER_API_KEY,
        "units": "metric"
    }

    response = requests.get(url, params=params)
    return response.json()


def get_forecast(city: str):
    url = f"{WEATHER_BASE_URL}/forecast"
    params = {
        "q": city,
        "appid": WEATHER_API_KEY,
        "units": "metric"
    }

    response = requests.get(url, params=params)
    return response.json()

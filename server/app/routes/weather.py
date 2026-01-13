from fastapi import APIRouter, Query
from app.services.weather_service import get_current_weather, get_forecast

router = APIRouter(
    prefix="/weather",
    tags=["Weather"]
)


@router.get("/current")
def current_weather(city: str = Query(..., min_length=2)):
    return get_current_weather(city)


@router.get("/forecast")
def weather_forecast(city: str = Query(..., min_length=2)):
    return get_forecast(city)

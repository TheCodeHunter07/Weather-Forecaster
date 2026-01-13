from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.weather import router as weather_router

app = FastAPI(title="Weather Forecast API")

# ✅ CORS CONFIGURATION
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(weather_router)

@app.get("/")
def root():
    return {"message": "Weather backend is running"}

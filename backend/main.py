
from fastapi import FastAPI
from database import engine, Base
import models

app = FastAPI(
    title="Campus to Corporate API",
    description="Backend API for the Campus to Corporate recruitment platform",
    version="1.0.0"
)

# Create database tables
Base.metadata.create_all(bind=engine)


@app.get("/")
def home():
    return {
        "message": "Welcome to Campus to Corporate API!",
        "status": "Running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}

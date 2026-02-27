from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import random
import database  # Imports the file we just made!

# This magically creates the table in PostgreSQL the moment the server starts
database.Base.metadata.create_all(bind=database.engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# A helper function to open and close a database connection safely
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def read_root():
    return {"status": "IoT Telemetry Server is Running perfectly!"}

from sqlalchemy import func

@app.get("/telemetry")
def get_mock_telemetry(db: Session = Depends(get_db)):
    current_velocity = round(random.uniform(0.0, 5.0), 2)
    current_temp = round(random.uniform(30.0, 85.0), 1)

    # NEW: Calculate the average temperature of the last 10 seconds
    avg_temp = db.query(func.avg(database.TelemetryLog.motor_temperature)).filter(
        database.TelemetryLog.id > (db.query(func.max(database.TelemetryLog.id)).scalar() or 0) - 10
    ).scalar() or current_temp

    # If the TREND is hot, flag it.
    is_anomaly = avg_temp > 72.0

    new_log = database.TelemetryLog(
        velocity=current_velocity,
        motor_temperature=current_temp,
        anomaly_detected=is_anomaly
    )
    db.add(new_log)
    db.commit()

    return {
        "velocity": current_velocity,
        "motor_temperature": current_temp,
        "avg_trend": round(avg_temp, 1),
        "anomaly_detected": is_anomaly
    }
   
@app.get("/history")
def get_telemetry_history(db: Session = Depends(get_db)):
    # Fetch the last 30 records from the database
    history = db.query(database.TelemetryLog).order_by(database.TelemetryLog.timestamp.desc()).limit(30).all()
    return history
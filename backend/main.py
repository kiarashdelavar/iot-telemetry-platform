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

@app.get("/telemetry")
def get_mock_telemetry(db: Session = Depends(get_db)):
    # 1. Generate the fake sensor data
    current_velocity = round(random.uniform(0.0, 5.0), 2)
    current_temp = round(random.uniform(30.0, 85.0), 1)
    is_hot = current_temp > 70.0

    # 2. SAVE IT TO POSTGRESQL! 
    new_log = database.TelemetryLog(
        velocity=current_velocity,
        motor_temperature=current_temp,
        anomaly_detected=is_hot
    )
    db.add(new_log)
    db.commit()

    # 3. Send it to the React dashboard
    return {
        "velocity": current_velocity,
        "motor_temperature": current_temp,
        "anomaly_detected": is_hot
    }
   
@app.get("/history")
def get_telemetry_history(db: Session = Depends(get_db)):
    # Fetch the last 30 records from the database
    history = db.query(database.TelemetryLog).order_by(database.TelemetryLog.timestamp.desc()).limit(30).all()
    return history
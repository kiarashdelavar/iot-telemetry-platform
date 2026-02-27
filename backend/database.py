from sqlalchemy import create_engine, Column, Integer, Float, Boolean, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker
import datetime

# The URL perfectly matches the username and password in our docker-compose.yml!
SQLALCHEMY_DATABASE_URL = "postgresql://admin:password123@127.0.0.1:5433/telemetry_db"

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# This is the blueprint for our PostgreSQL table
class TelemetryLog(Base):
    __tablename__ = "telemetry_logs"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    velocity = Column(Float)
    motor_temperature = Column(Float)
    anomaly_detected = Column(Boolean)
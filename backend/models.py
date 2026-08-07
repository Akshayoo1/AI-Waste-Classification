from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from database import Base

class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String(255), nullable=False)
    detected_classes = Column(Text, nullable=False)
    confidence = Column(Text, nullable=False)
    image_url = Column(String(500), nullable=True)
    prediction_time = Column(DateTime(timezone=True), server_default=func.now())
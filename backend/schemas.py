from pydantic import BaseModel
from datetime import datetime

class PredictionResponse(BaseModel):
    id: int
    filename: str
    detected_classes: str
    confidence: str
    image_url: str | None = None
    prediction_time: datetime

    class Config:
        from_attributes = True
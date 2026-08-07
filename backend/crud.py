from sqlalchemy.orm import Session
from models import Prediction

def save_prediction(
    db: Session,
    filename: str,
    detected_classes: str,
    confidence: str,
    image_url: str
):
    prediction = Prediction(
        filename=filename,
        detected_classes=detected_classes,
        confidence=confidence,
        image_url=image_url
    )

    db.add(prediction)
    db.commit()
    db.refresh(prediction)

    return prediction
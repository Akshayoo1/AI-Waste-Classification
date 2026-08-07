from fastapi import FastAPI, File, UploadFile, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from ultralytics import YOLO
from sqlalchemy import func
from models import Prediction
import os
import shutil
import cv2

from database import engine, get_db
from models import Base
from crud import save_prediction

app = FastAPI()

# Create database tables
Base.metadata.create_all(bind=engine)

# -----------------------------
# CORS
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Folders
# -----------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")
MODEL_FOLDER = os.path.join(BASE_DIR, "models")

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(MODEL_FOLDER, exist_ok=True)

# -----------------------------
# Static Files
# -----------------------------
app.mount("/uploads", StaticFiles(directory=UPLOAD_FOLDER), name="uploads")

# -----------------------------
# Load YOLO Model
# -----------------------------
MODEL_PATH = os.path.join(MODEL_FOLDER, "best (1).pt")

model = YOLO(MODEL_PATH)

print("✅ YOLO Model Loaded Successfully")

# -----------------------------
# Prediction API
# -----------------------------
@app.post("/predict")
async def predict(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    # Save uploaded image
    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Run YOLO
    results = model(file_path)

    detections = []

    for result in results:
        for box in result.boxes:
            class_id = int(box.cls[0])
            confidence = round(float(box.conf[0]) * 100, 2)

            x1, y1, x2, y2 = box.xyxy[0].tolist()

            detections.append({
                "class": model.names[class_id],
                "confidence": confidence,
                "bounding_box": {
                    "x1": round(x1, 2),
                    "y1": round(y1, 2),
                    "x2": round(x2, 2),
                    "y2": round(y2, 2),
                }
            })

    annotated_image = results[0].plot()

    output_filename = "result_" + file.filename
    output_path = os.path.join(UPLOAD_FOLDER, output_filename)

    cv2.imwrite(output_path, annotated_image)

    classes = ", ".join([d["class"] for d in detections])
    confidences = ", ".join([str(d["confidence"]) for d in detections])

    image_url = f"http://127.0.0.1:8000/uploads/{output_filename}"

    save_prediction(
        db=db,
        filename=file.filename,
        detected_classes=classes,
        confidence=confidences,
        image_url=image_url
    )

    return {
            "success": True,
            "filename": file.filename,
            "detections": detections,
            "image_url": image_url
        }

@app.get("/history")
def get_history(db: Session = Depends(get_db)):
    history = (
        db.query(Prediction)
        .order_by(Prediction.id.desc())
        .all()
    )

    return history


@app.get("/stats")
def get_stats(db: Session = Depends(get_db)):
    predictions = db.query(Prediction).all()

    total = len(predictions)

    confidence_values = []

    for p in predictions:
        try:
            values = [
                float(x.strip().replace("%", ""))
                for x in p.confidence.split(",")
            ]
            confidence_values.extend(values)
        except:
            pass

    avg = (
        sum(confidence_values) / len(confidence_values)
        if confidence_values
        else 0
    )

    return {
        "total_predictions": total,
        "today_predictions": total,
        "average_confidence": round(avg, 2),
        "model": "YOLOv8"
    }

@app.get("/analytics")
def get_analytics(db: Session = Depends(get_db)):
    result = (
        db.query(
            Prediction.detected_classes,
            func.count(Prediction.id)
        )
        .group_by(Prediction.detected_classes)
        .all()
    )

    return [
        {
            "name": row[0],
            "value": row[1]
        }
        for row in result
    ]

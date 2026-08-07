# ♻️ AI Waste Classification System using YOLOv8

An AI-powered web application that automatically detects and classifies waste materials from images using a custom-trained YOLOv8 object detection model. The system provides real-time predictions, stores prediction history, and displays analytics through an interactive dashboard.

---

## 📌 Project Overview

Waste segregation plays an important role in recycling and environmental sustainability. Manual waste sorting is time-consuming and prone to errors. This project automates the process using Artificial Intelligence and Computer Vision.

The application allows users to upload waste images, detects multiple waste objects, classifies them into predefined categories, and stores prediction data for future analysis.

---

## 🚀 Features

- 📸 Upload waste images
- 🤖 AI-powered waste detection using YOLOv8
- 📦 Multi-object detection
- 🎯 Confidence score for each detected object
- 🖼️ Annotated image generation with bounding boxes
- 📊 Dashboard with prediction statistics
- 📈 Analytics and visualization
- 🗃️ Prediction history stored in MySQL
- ⚡ FastAPI REST API
- 💻 Responsive React frontend

---

## 🧠 Waste Categories

- BIODEGRADABLE
- CARDBOARD
- GLASS
- METAL
- PAPER
- PLASTIC

---

## 🛠️ Technologies Used

### Frontend

- React.js
- HTML5
- CSS3
- JavaScript
- Vite
- Axios
- React Router

### Backend

- FastAPI
- Python
- OpenCV
- SQLAlchemy
- Ultralytics YOLOv8

### Database

- MySQL

### AI & Machine Learning

- YOLOv8
- PyTorch
- Google Colab

### Tools

- Visual Studio Code
- Git & GitHub

---

## 🏗️ System Architecture

```
User Uploads Image
        │
        ▼
 React Frontend
        │
        ▼
 FastAPI Backend
        │
        ▼
 YOLOv8 Model
        │
        ▼
 Object Detection
        │
        ▼
 MySQL Database
        │
        ▼
 Dashboard & Analytics
```

---

## 📸 Screenshots

- Dashboard
- Upload Image
- Detection Result
- Analytics
- History

(Add screenshots here.)

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/AI-Waste-Classification.git
```

### Backend

```bash
cd backend

pip install -r requirements.txt

uvicorn app:app --reload
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## 📂 Project Structure

```
AI-Waste-Classification
│
├── backend
│   ├── app.py
│   ├── database.py
│   ├── crud.py
│   ├── models.py
│   ├── schemas.py
│   ├── requirements.txt
│   └── models
│       └── best.pt
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🌍 Applications

- Smart Cities
- Recycling Plants
- Educational Institutions
- Shopping Malls
- Airports
- Railway Stations
- Industries
- Municipal Waste Management
- Environmental Monitoring

---

## 🔮 Future Improvements

- Live webcam detection
- Mobile application
- IoT-enabled smart dustbins
- Cloud deployment
- User authentication
- PDF & Excel report generation
- Additional waste categories
- CCTV-based waste monitoring
- GPS-based recycling center suggestions

---

## 👨‍💻 Author

**Akshay Latte**

B.Tech – Computer Science & Engineering

---

## 📜 License

This project is developed for educational and research purposes.
# 🎙️ AI Voice Guard

> **AI-powered voice deepfake detection system for detecting AI-generated and cloned voices.**

AI Voice Guard is a prototype developed for **Smart India Hackathon 2026 – Problem Statement SIH26104: AI-Powered Real-Time Detection and Prevention of Voice Cloning Impersonation Attacks**.

The project focuses on detecting whether an audio sample contains a **real human voice or an AI-generated/deepfake voice** using a pre-trained deepfake audio detection model.

---

## 🚨 Problem Statement

With the rapid development of generative AI, voice cloning technology can now create highly realistic synthetic voices.

Attackers can potentially use cloned voices to impersonate:

* 👤 Family members
* 🏢 Company employees
* 💳 Bank customers
* 📞 Customer-support representatives
* 🔐 Authorized individuals

This creates a serious risk of **voice-based fraud and impersonation attacks**.

AI Voice Guard explores an AI-based approach to identify such synthetic voices.

---

## 💡 Our Solution

AI Voice Guard analyzes an audio sample using a **pre-trained deepfake audio detection model**.

### Basic Workflow

```text
Audio Input
     ↓
Audio Processing
     ↓
AI Deepfake Detection Model
     ↓
Voice Analysis
     ↓
Real / AI-Generated
     ↓
Detection Result
```

The system provides a classification/verdict based on the model's analysis.

---

## ✨ Features

* 🎙️ Audio-based voice analysis
* 🤖 AI-powered deepfake voice detection
* 🔍 Detection of AI-generated/synthetic audio
* ⚡ Fast audio processing
* 🌐 Frontend + backend architecture
* 🔌 API-based communication
* 🧠 Pre-trained machine learning model
* 🛡️ Designed for voice-cloning impersonation detection

---

## 🛠️ Tech Stack

| Technology       | Purpose              |
| ---------------- | -------------------- |
| **HTML**         | Frontend structure   |
| **CSS**          | UI styling           |
| **JavaScript**   | Frontend logic       |
| **Vite**         | Frontend development |
| **Python**       | AI/ML backend        |
| **FastAPI**      | Backend REST API     |
| **Hugging Face** | Pre-trained AI model |
| **Git & GitHub** | Version control      |

### 🤖 AI Model

The project uses the pre-trained:

**`Hemgg/Deepfake-audio-detection`**

model for detecting deepfake/synthetic audio.

---

## 📂 Project Structure

```text
AI-Voice-Guard/
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── audioCapture.js
│   │   └── ...
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── main.py
│   ├── model/
│   └── ...
│
├── README.md
└── .gitignore
```

> Project structure may vary depending on the latest version of the implementation.

---

## ⚙️ How It Works

### 1. Audio Input

The system receives an audio sample that needs to be analyzed.

### 2. Audio Processing

The audio is processed into a format suitable for the AI model.

### 3. AI Analysis

The processed audio is passed to the pre-trained deepfake audio detection model.

### 4. Classification

The model analyzes the audio and determines whether it is likely to be:

```text
REAL VOICE
     or
AI-GENERATED / DEEPFAKE VOICE
```

### 5. Result

The backend returns the analysis result to the frontend through an API.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

* Python 3.x
* Node.js
* npm
* Git

---

### 🔹 Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/AI-Voice-Guard.git

cd AI-Voice-Guard
```

---

## 🐍 Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The backend will run locally on:

```text
http://127.0.0.1:8000
```

---

## 🌐 Frontend Setup

Open another terminal and navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

---

## 🔌 API Architecture

The basic architecture of the system is:

```text
┌───────────────┐
│    Frontend   │
│   Vite + JS   │
└───────┬───────┘
        │
        │ API Request
        ▼
┌───────────────┐
│    FastAPI    │
│    Backend    │
└───────┬───────┘
        │
        ▼
┌──────────────────────┐
│ Deepfake Audio Model │
│       Hugging Face   │
└──────────┬───────────┘
           │
           ▼
    Detection Result
           │
           ▼
┌──────────────────────┐
│       Frontend       │
│  Display Verdict     │
└──────────────────────┘
```

---

## 🎯 SIH 2026

This project was developed as a prototype for:

**Smart India Hackathon 2026**

**Problem Statement ID:** `SIH26104`

**Problem Statement:**
**AI-Powered Real-Time Detection and Prevention of Voice Cloning Impersonation Attacks**

### Objective

To explore how artificial intelligence can be used to detect synthetic and cloned voices and help prevent voice-based impersonation attacks.

---

## 🔮 Future Improvements

The current project is a prototype. Future versions can include:

* 📞 Real-time phone-call audio analysis
* 🎧 Direct microphone/streaming audio processing
* ⚡ Real-time detection
* 📊 Confidence score visualization
* 🔔 Instant fraud alerts
* 📱 Mobile application
* ☁️ Cloud deployment
* 🧠 Improved model accuracy
* 🔐 Integration with authentication systems
* 📈 Detection history and analytics

---

## ⚠️ Limitations

This project is currently a **proof of concept**.

The accuracy of detection depends on the quality of the audio and the capabilities of the underlying pre-trained model. Real-world deployment would require additional testing, optimization, security measures, and reliable real-time audio acquisition.

---

## 👨‍💻 Project

Developed as part of **Smart India Hackathon 2026**.

**Problem Statement:** SIH26104
**Project:** AI Voice Guard

---

## ⭐ Support

If you find this project interesting, consider giving the repository a ⭐ on GitHub!

---

## 📜 License

This project is intended for educational, research, and prototype purposes.

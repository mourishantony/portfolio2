# Shorter text for the admin panel

Paste these into `/paapu/manage` → **Edit** on each item, then delete this file.
Only fields that change are listed; leave the others as they are.

## Projects

### Pothole & Road Damage Detection
- **Description:** Flags potholes and cracks in road videos, frame by frame. EfficientNetV2-S fine-tuned on RDD2022 and dashcam data, served with Flask.
- **Metrics:** 90% accuracy on 3,408 held-out images · 59% → 77% on a harder cross-camera set

### Dual-Camera Mask-Aware Face Recognition and Contact Tracing System
- **Title:** Hospital Contact Tracing System (SIH 2025 Winner)
- **GitHub URL:** https://github.com/mourishantony/NeuraX_KPR  *(currently pasted twice)*
- **Description:** Tracks people across two CCTV cameras and logs who came in close contact. Face recognition works with masks on (InsightFace), with YOLOv8 + DeepSORT tracking and a FastAPI + MongoDB backend.
- **Metrics:** Dual-camera verification · real-time on GPU via ONNX Runtime
- **Tech Stack:** InsightFace, YOLOv8, DeepSORT, FastAPI, MongoDB, React

### Real-Time Indian Sign Language Translation Pipeline
- **Title:** Indian Sign Language Translator
- **Description:** Recognises 40 ISL signs from webcam or video using MediaPipe hand landmarks and an MLP classifier, then translates and speaks the result.
- **Metrics:** 40 sign classes · trained on 12,000 samples
- **Tech Stack:** MediaPipe, scikit-learn, OpenCV, Flask, MongoDB

### Real-Time Smart Policing Facial Recognition and Threat Detection System
- **Title:** Smart Policing System (PyExpo 2025 Winner)
- **Description:** Identifies suspects from live video with FaceNet face recognition and YOLOv8 object detection, and sends email and phone alerts on a match.
- **Metrics:** Real-time on GPU with CPU fallback · async email and Twilio alerts
- **Tech Stack:** FaceNet, YOLOv8, MediaPipe, OpenCV, Flask, MongoDB, Twilio

### Cross-Platform Medicine Reminder Desktop Application
- **Title:** Medicine Reminder App
- **Description:** Desktop app that schedules medicines and reminds you by sound, email, phone call or tray notification.

### Segment Anything Model (SAM) Image Segmentation Demo
- **Title:** SAM Image Segmentation Demo
- **Description:** Jupyter notebook trying out Meta's Segment Anything Model to cut out objects from images.

## Achievements

### Smart India Hackathon 2026  *(wrong year)*
- **Title:** Winner — Smart India Hackathon 2025
- **Description:** Joint winners at the Grand Finale (I²IT Pune) with Team NeuraX, for a contact-tracing tool for drug-resistant infections in hospitals. Built with input from doctors at KG Hospital.

### 1st Place - Pyexpo 2025
- **Title:** 1st Place — PyExpo 2025
- **Description:** Won with a Smart Policing System. I built the face recognition model (OpenCV, FaceNet).

### 1st Prize in both the paper presentation and project exhibition at Spectra 25
- **Title:** 1st Prize ×2 — Spectra '25
- **Description:** Won both the paper presentation and the project exhibition at our college symposium.

### 1st Place - Webforge event at Fiesta'26
- **Title:** 1st Place — WebForge, Fiesta '26
- **Description:** Rebuilt a complex webpage from scratch in HTML, CSS and JS under time limits, with teammate Joe Daniel A (KPR Institute).

### 3rd Prize - Protospark 2026
- **Title:** 3rd Prize — Protospark 2026
- **Description:** National-level project competition, with Kanishk S.K, Arun Sanjith S and Dayanand B; mentored by Mr. Sathish Ramanujam.

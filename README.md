# AI-Enhanced E-Commerce Store
# 🛒 AI-Powered E-Commerce Store  
Full-stack application using **React + Spring Boot + FastAPI ML**  

A modern e-commerce platform enhanced with **AI-based product recommendations**.  
Built using:
- **React** (frontend)
- **Spring Boot** (backend REST APIs)
- **FastAPI (Python)** for ML recommendations

---

## 🚀 Features

### 🧑‍💻 Frontend (React)
- Product listing UI  
- “View Recommendations” button  
- Dynamic recommended products section  
- Axios API integration  
- Runs on **http://localhost:3000**

---

### ☕ Backend (Java + Spring Boot)
- `/api/products` → Returns product list  
- `/api/recommend` → Calls AI service  
- Communicates with ML microservice via **RestTemplate**  
- Runs on **http://localhost:8080**

---

### 🤖 ML Microservice (Python + FastAPI)
- `/recommend?product_id=X`  
- Returns recommended product IDs  
- Simple rules-based ML logic (can be extended later)
- Runs on **http://localhost:8000**

---

## 🧱 Architecture Diagram

React (3000)  
↓  
Spring Boot API (8080)  
↓  
FastAPI ML Service (8000)

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, Axios |
| Backend | Spring Boot, Maven, Java 17 |
| ML | FastAPI, Python |
| Communication | REST APIs |
| Tools | npm, uvicorn, Homebrew |

---

## ▶️ How to Run the Project

### 1️⃣ Start the ML service
```bash
cd ml-service
source venv/bin/activate
uvicorn main:app --reload --port 8000

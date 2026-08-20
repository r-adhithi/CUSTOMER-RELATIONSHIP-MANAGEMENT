# Enterprise CRM (Customer Relationship Management) System

An enterprise-grade, full-stack CRM System built with Python FastAPI, React 18, Redux Toolkit, Tailwind CSS, PostgreSQL, and MongoDB.

## Features

- **Dashboard**: Real-time business telemetry with revenue trends & sales funnel charts.
- **Customer Management**: Track client directory, contact preferences, company types, and interaction timelines.
- **Lead Lifecycle**: Lead scoring, status progression, and automated **Lead-to-Customer conversion**.
- **Sales Pipeline Board**: Kanban view for opportunity tracking across sales stages.
- **Product & Inventory**: Catalog management, standard pricing tiers, and stock availability.
- **PDF Invoice Engine**: Automated GST tax calculation & PDF invoice downloading via ReportLab.
- **Support Tickets**: Category classification, priority weighting, and agent SLA workflows.
- **Real-Time WebSockets**: Instant notifications engine backed by MongoDB activity logs.

---

## Tech Stack

### Frontend
- React 18 + Vite
- Redux Toolkit
- Tailwind CSS
- Lucide React Icons
- Recharts (Data Visualizations)

### Backend
- Python FastAPI
- Async SQLAlchemy (PostgreSQL ORM)
- Motor (MongoDB Async Client)
- JWT Token Authentication & bcrypt
- ReportLab (PDF Generation)

---

## Getting Started

### Method 1: Docker Compose (Recommended)
Launch the complete stack (FastAPI, React Client, PostgreSQL, MongoDB) with a single command:

```bash
docker-compose up --build
```
- **React Web App**: `http://localhost:5173`
- **FastAPI Backend Docs**: `http://localhost:8000/docs`

### Method 2: Manual Local Development

#### Backend Setup
```bash
cd server
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

#### Frontend Setup
```bash
cd client
npm install
npm run dev
```

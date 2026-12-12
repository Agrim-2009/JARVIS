# JARVIS — Personal AI Assistant

An AI-powered personal assistant inspired by Iron Man's J.A.R.V.I.S., built using Python, FastAPI, Ollama, and React.

JARVIS is designed to become a locally hosted AI assistant capable of natural conversations, voice interaction, personal productivity, and intelligent automation.

## Overview

JARVIS currently connects a React-based desktop interface to a Python backend, which communicates with a locally running Ollama language model.

The goal is to gradually develop it into a personal AI ecosystem with desktop and Android interfaces.

## Current Features

- AI-powered conversational interface.
- Local AI inference using Ollama.
- Qwen 3 1.7B language model.
- FastAPI backend.
- React-based desktop dashboard.
- Chat interface connected to the backend.
- Local processing without requiring a paid AI API.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Backend | Python |
| API Framework | FastAPI |
| AI Runtime | Ollama |
| AI Model | Qwen 3 1.7B |
| API Server | Uvicorn |
| Version Control | Git & GitHub |

## Project Structure

```text
JARVIS/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   └── main.py
│   │
│   └── requirements.txt
│
├── desktop/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Chat.jsx
│   │   │   └── Chat.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Installation & Setup

### Prerequisites

- Python
- Node.js and npm
- Git
- Ollama

### 1. Clone the repository

```bash
git clone https://github.com/Agrim-2009/JARVIS.git
cd JARVIS
```

### 2. Set up the AI model

Install Ollama and download the model:

```bash
ollama pull qwen3:1.7b
```

Make sure Ollama is running.

### 3. Set up the backend

Open a terminal in the project root:

```powershell
cd backend
python -m venv venv
```

Activate the virtual environment:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend:

```bash
python -m uvicorn app.main:app --reload
```

Backend runs at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 4. Set up the desktop application

Open a second terminal:

```bash
cd desktop
npm install
npm run dev
```

Open the local development URL displayed in your terminal, normally:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome response |
| GET | `/status` | Check system status |
| POST | `/chat` | Send a message to JARVIS |

## Development Roadmap

- [x] Initial project structure
- [x] FastAPI backend
- [x] Ollama integration
- [x] Local Qwen 3 model
- [x] React desktop dashboard
- [x] Desktop chat interface
- [ ] Persistent conversation memory
- [ ] Voice recognition
- [ ] Text-to-speech responses
- [ ] Android application
- [ ] Task and calendar management
- [ ] Email integration
- [ ] Smart notifications
- [ ] Advanced personal automation

## Project Vision

The long-term vision is to build JARVIS into a personal AI assistant that can understand natural language, remember useful context, interact with connected applications, and assist with everyday tasks.

The project is being developed incrementally, with an emphasis on local AI processing, modular architecture, and practical functionality.

## Author

**Agrim Johri**

GitHub: [@Agrim-2009](https://github.com/Agrim-2009)

Repository: [JARVIS](https://github.com/Agrim-2009/JARVIS)

---

*Building my own personal AI assistant, one milestone at a time.*

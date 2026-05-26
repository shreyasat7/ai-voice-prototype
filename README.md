# AI Voice Integration Prototype

A real-time AI voice interaction prototype built to research and evaluate practical voice integration workflows for modern business applications.

This project explores Speech-to-Text (STT) and Text-to-Speech (TTS) implementation approaches compatible with React, Node.js, and scalable backend architectures for AI-enabled enterprise products.

---

# Project Objective

The goal of this prototype was to:

- Research practical AI voice integration workflows
- Evaluate low-cost and scalable implementation approaches
- Test Speech-to-Text and Text-to-Speech APIs
- Analyze latency, workflow feasibility, and integration complexity
- Build an MVP suitable for business-oriented AI systems

---

# Features

- Voice recording through browser microphone
- Real-time Speech-to-Text transcription
- Frontend + backend audio workflow
- AI voice interaction pipeline
- Transcript history tracking
- Loading and listening indicators
- Browser-based Text-to-Speech playback
- REST API integration architecture

---

# Tech Stack

## Frontend
- React
- MediaRecorder API
- Browser SpeechSynthesis API

## Backend
- Node.js
- Express.js
- Multer
- Axios

## AI APIs & Services
- Deepgram Speech-to-Text API
- ElevenLabs Text-to-Speech (researched and partially integrated)

---

# Architecture Workflow

User Voice
↓
React Frontend
↓
MediaRecorder API
↓
Node.js Backend
↓
Deepgram STT API
↓
Transcript Generation
↓
Frontend Response
↓
Browser Speech Synthesis Playback

---

# Research & Evaluation Findings

## Deepgram STT
Observed advantages:
- Strong real-time transcription performance
- Low-latency workflow
- Good Node.js integration support
- Suitable for scalable business applications

## ElevenLabs TTS
Observed advantages:
- Highly natural voice quality
- Strong AI voice generation capability
- Suitable for future AI assistant workflows

Limitation:
- Free-tier quota restrictions affected continuous TTS testing during MVP development

## Browser SpeechSynthesis
Used as a lightweight fallback approach for:
- workflow validation
- rapid MVP testing
- low-cost prototype evaluation

---

# Future Improvements

- Real-time streaming transcription using WebSockets
- Full conversational AI integration using LLM APIs
- MongoDB transcript/session storage
- AI-generated responses instead of transcript echoing
- Production-grade TTS integration
- Multilingual voice support
- Push-to-talk workflow optimization
- Authentication and user sessions

---

# Installation

## Frontend

```bash
cd frontend
npm install
npm start
```

## Backend

```bash
cd backend
npm install
node server.js
```

---

# Environment Variables

Create a `.env` file inside backend:

```env
DEEPGRAM_API_KEY=your_key
ELEVENLABS_API_KEY=your_key
ELEVENLABS_VOICE_ID=your_voice_id
```

---

# Disclaimer

This project was developed as a research-oriented MVP prototype focused on evaluating practical AI voice integration workflows, scalability considerations, and business feasibility for modern AI-enabled applications.

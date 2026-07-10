# ECHO — Vehicle Black Box Forensic AI

Built for **Tata Technologies InnoVent-27** hackathon.

## Overview
ECHO is an offline-first web application that reconstructs vehicle black-box data into readable, investigator-friendly crash timelines. Designed with a forensic-terminal aesthetic (amber-on-black CRT palette) to give the feel of a real investigative tool.

## Features
- Fully offline — no backend server required
- Browser-side CSV parsing of black-box data
- Three pre-built demo scenarios for instant evaluation
- Forensic terminal-style UI for an immersive investigator experience
- Direct integration with the Anthropic API for AI-assisted analysis

## Tech Stack
- **Frontend:** React, Vite, JavaScript
- **AI:** Anthropic Claude API (via `fetch()`)
- **Data:** Browser-side CSV parsing (no backend/database)

## Getting Started
```bash
npm install
npm run dev
```

## Project Context
Built solo/team for the InnoVent-27 hackathon (submission: July 2026), focused on demonstrating a practical forensic AI tool without requiring hardware or backend infrastructure.

## License
MIT

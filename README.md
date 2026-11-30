# JanaVaani

**Voice-First Multilingual AI Assistant for India**

JanaVaani is a voice-first digital assistant designed to help people across India access essential public information in their preferred language. It uses speech recognition, multilingual natural-language understanding, and text-to-speech to reduce barriers caused by language, literacy, and limited access to digital services.

## Problem Statement

Millions of people in India face difficulty navigating public services, government schemes, healthcare information, and everyday digital workflows because information is often available in limited languages and in text-heavy formats. Rural residents, older citizens, migrant workers, and low-literacy users may lack confidence in typing or reading English or formal interfaces.

JanaVaani addresses this gap by providing a simple voice-first experience that:

- accepts spoken questions in Indian languages;
- understands the user's intent and preferred language;
- returns clear, concise answers in that language;
- supports a keyboard/text fallback for accessibility;
- makes important information easier to discover and act upon.

The initial prototype focuses on common public-service queries such as schemes, healthcare, agriculture, education, disaster guidance, and document requirements.

## Objectives

1. Allow users to speak or type requests naturally.
2. Detect and preserve multilingual context.
3. Present short, understandable answers.
4. Provide language and text-size controls.
5. Listen for browser-verified voice input and read responses aloud.
6. Include visible confidence and demo-safety boundaries, because public guidance must be verified with official sources.

## MVP Scope

### Included

- Voice input using the Web Speech API
- Language selection for Hindi, English, Telugu, Tamil, Bengali, Marathi, Kannada, Malayalam, Gujarati, and Punjabi
- Text input fallback
- Local demonstration responses for supported public-service topics
- Text-to-speech playback
- Responsive, accessible interface
- Conversation history in the current browser session

### Not included in the prototype

- Backend AI model integration
- Real-time government API integration
- Authentication or personal profile storage
- Medical or legal advice systems
- Production-grade speech translation

## Safety Notice

JanaVaani is a prototype. It must not replace official government portals, qualified medical professionals, or emergency services. All urgent or life-threatening situations should be directed to local emergency numbers and official authorities.

## Run Locally

Open `index.html` in a modern browser. Microphone features work best in a secure context (`https://`) or on `localhost`.

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Web Speech API
- Web Speech Synthesis API

## Project Structure

```text
JanaVaani/
├── index.html
├── styles.css
├── app.js
├── README.md
├── LICENSE
└── .gitignore
```

## Future Roadmap

- Add server-side speech-to-text and translation
- Integrate verified government, health, and agricultural data feeds
- Add citations and source freshness indicators
- Build an offline knowledge pack
- Add regional language models
- Add conversation memory and accessibility preferences
- Introduce analytics with privacy-preserving opt-in

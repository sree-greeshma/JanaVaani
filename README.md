# JanaVaani

**Your voice. Your language. Your way.** JanaVaani is a voice-first multilingual assistant prototype designed to make public-service information easier to explore across India.

## Problem statement

Many people face barriers when trying to access public-service information: content may be difficult to find, available only in languages they do not use comfortably, or presented in text-heavy interfaces. People who prefer speaking to typing can find these services especially difficult to navigate. JanaVaani explores a more approachable experience: users can ask questions by voice or text, choose a language, and receive concise guidance.

## Try the website

When GitHub Pages is enabled for this repository, the site is available at:

**https://sree-greeshma.github.io/JanaVaani/**

The prototype is on the home page. Select **Try the prototype**, choose a language, then type a question or choose one of the sample prompts. Microphone input requires browser support and microphone permission; it generally requires HTTPS or localhost.

## What the prototype does

- Responsive project landing page with an embedded interactive Q&A demo
- Sample answers for agriculture, health scheme, school admission, and emergency topics
- Text input and suggested questions
- Browser speech recognition when supported
- Text-to-speech playback
- Hindi and English sample answers; other listed languages are available as speech-recognition/synthesis settings, but translated demo answers are not yet implemented

## Run locally

Open `index.html` in a browser, or serve this directory locally:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Important limitations

This is a static front-end prototype. It is not connected to an AI model, live government data, or official services. Replies are curated examples and must not be treated as authoritative. Verify current eligibility, documents, and deadlines with official government sources. In an immediate emergency in India, call 112.

## Project files

- `index.html` — landing page and embedded prototype
- `styles.css` — responsive visual design
- `app.js` — chat demo and browser speech features

## Future directions

- Connect a multilingual model and verified, cited public information sources
- Expand carefully reviewed translations
- Add offline support and regional language testing
- Provide source links and freshness dates for information
- Apply privacy-by-design before collecting any user data

## License

MIT. See [LICENSE](LICENSE).

const messages = document.getElementById('messages');
const form = document.getElementById('chatForm');
const input = document.getElementById('queryInput');
const micButton = document.getElementById('micButton');
const languageSelect = document.getElementById('language');
const status = document.getElementById('status');

const replies = {
  'hi-IN': {
    greeting: 'नमस्ते! मैं जनावाणी हूँ। सरकारी योजनाओं, स्कूल दाखिले या आपात मदद के बारे में पूछें।',
    farming: 'किसान सम्मान निधि, प्रधानमंत्री फसल बीमा योजना और राज्य कृषि योजनाओं के बारे में जानकारी लें। पात्रता और आवेदन की पुष्टि आधिकारिक कृषि विभाग या सरकारी पोर्टल से करें।',
    health: 'आयुष्मान भारत योजना की पात्रता और दस्तावेज़ परिवार तथा राज्य के अनुसार अलग हो सकते हैं। कृपया आधिकारिक PM-JAY वेबसाइट या नज़दीकी आयुष्मान मित्र से पुष्टि करें।',
    school: 'स्कूल दाखिले में आम तौर पर बच्चे की उम्र का प्रमाण, पता, फोटो और पिछले स्कूल का रिकॉर्ड (यदि लागू हो) माँगा जा सकता है। स्कूल से सूची और अंतिम तारीख की पुष्टि करें।',
    emergency: 'तत्काल खतरे में भारत का आपातकालीन नंबर 112 मिलाएँ। स्वास्थ्य आपात स्थिति में स्थानीय एम्बुलेंस सेवा से संपर्क करें और आधिकारिक निर्देशों का पालन करें।',
    fallback: 'मैं इस सवाल का भरोसेमंद जवाब अभी नहीं दे पा रहा हूँ। कृपया संबंधित सरकारी विभाग या आधिकारिक वेबसाइट से जानकारी की पुष्टि करें।'
  },
  'en-IN': {
    greeting: 'Hello! I’m JanaVaani. Ask me about public schemes, school admissions, or emergency help.',
    farming: 'You can explore PM-KISAN, the Pradhan Mantri Fasal Bima Yojana, and state agriculture schemes. Confirm current eligibility and application details with an official agriculture department or government portal.',
    health: 'Ayushman Bharat (PM-JAY) eligibility and required documents can vary by household and state. Please verify details on the official PM-JAY website or with an Ayushman Mitra.',
    school: 'School admission may require proof of age, address, a photo, and previous school records where applicable. Ask the school for its current document list and deadlines.',
    emergency: 'For an immediate emergency in India, call 112. For a medical emergency, contact your local ambulance service and follow official instructions.',
    fallback: 'I can’t provide a reliable answer to that yet. Please confirm details with the relevant government department or official website.'
  }
};

function localizedReply(query) {
  const lang = languageSelect.value;
  const table = replies[lang] || replies['hi-IN'];
  const q = query.toLocaleLowerCase();
  let key = 'fallback';
  if (/किसान|खेती|कृषि|फसल|farmer|farming|agri|crop/.test(q)) key = 'farming';
  else if (/आयुष्मान|health|hospital|बीमा|insurance|स्वास्थ्य/.test(q)) key = 'health';
  else if (/स्कूल|दाखिला|education|school|admission|पढ़ाई/.test(q)) key = 'school';
  else if (/आपात|emergency|112|108|आग|पुलिस|मदद/.test(q)) key = 'emergency';
  // Hindi and English have curated sample replies. Other language selections are
  // retained for speech recognition/synthesis, while demo responses stay Hindi.
  return table[key];
}

function addMessage(text, role) {
  const article = document.createElement('article');
  article.className = `message ${role === 'assistant' ? 'assistant-message' : 'user-message'}`;
  if (role === 'assistant') {
    const avatar = document.createElement('span');
    avatar.className = 'message-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = 'ज';
    article.appendChild(avatar);
  }
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  const paragraph = document.createElement('p');
  paragraph.textContent = text;
  bubble.appendChild(paragraph);
  if (role === 'assistant') {
    const speakButton = document.createElement('button');
    speakButton.className = 'speak-button';
    speakButton.type = 'button';
    speakButton.setAttribute('aria-label', 'Read answer aloud');
    speakButton.textContent = '🔊';
    speakButton.addEventListener('click', () => speak(text));
    bubble.appendChild(speakButton);
  }
  article.appendChild(bubble);
  messages.appendChild(article);
  messages.scrollTop = messages.scrollHeight;
}

function submitQuestion(question) {
  const query = question.trim();
  if (!query) return;
  addMessage(query, 'user');
  input.value = '';
  status.textContent = 'Preparing a sample response…';
  window.setTimeout(() => {
    addMessage(localizedReply(query), 'assistant');
    status.textContent = 'Sample response — verify details with an official source.';
  }, 300);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  submitQuestion(input.value);
});

document.querySelectorAll('[data-query]').forEach(button => {
  button.addEventListener('click', () => submitQuestion(button.dataset.query));
});

messages.addEventListener('click', event => {
  const button = event.target.closest('.speak-button');
  if (!button || button.dataset.bound === 'true') return;
  const text = button.parentElement.querySelector('p')?.textContent;
  if (text) speak(text);
});

function speak(text) {
  if (!('speechSynthesis' in window)) {
    status.textContent = 'Speech playback is not available in this browser.';
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = languageSelect.value;
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  micButton.addEventListener('click', () => {
    try {
      recognition.lang = languageSelect.value;
      recognition.start();
    } catch (error) {
      status.textContent = 'Microphone is already active. Please finish speaking.';
    }
  });
  recognition.onstart = () => {
    micButton.classList.add('listening');
    status.textContent = 'Listening… speak now.';
  };
  recognition.onresult = event => submitQuestion(event.results[0][0].transcript);
  recognition.onerror = event => {
    status.textContent = event.error === 'not-allowed'
      ? 'Microphone permission was denied. You can type your question instead.'
      : 'Could not recognize speech. Please try again or type your question.';
  };
  recognition.onend = () => micButton.classList.remove('listening');
} else {
  micButton.addEventListener('click', () => {
    status.textContent = 'Voice input is not supported in this browser. You can type your question instead.';
  });
}

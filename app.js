const messages = document.getElementById('messages');
const input = document.getElementById('queryInput');
const sendButton = document.getElementById('sendButton');
const micButton = document.getElementById('micButton');
const languageSelect = document.getElementById('language');
const status = document.getElementById('status');

const answers = {
  'scheme': 'किसान सम्मान निधि, प्रधानमंत्री फसल बीमा योजना, राज्य कृषि विभाग की योजनाएँ और किसान क्रेडिट कार्ड देखें। आधिकारिक योजना की पात्रता और आवेदन के लिए अपने नजदीकी कृषि कार्यालय या सरकारी पोर्टल पर जाँच करें।',
  'ayushman': 'आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना के लिए आधार या पहचान पत्र, पात्रता से जुड़ा राशन कार्ड/पारिवारिक दस्तावेज़ और आयुष्मान कार्ड से संबंधित जानकारी हो सकती है। पात्रता verify करने के लिए mera.pmjay.gov.in पर जाएँ या आयुष्मान मित्र से संपर्क करें।',
  'school': 'स्कूल दाखिले के लिए जन्म प्रमाण पत्र, आधार कार्ड, निवास प्रमाण पत्र, पिछले स्कूल का स्थानांतरण प्रमाण पत्र (यदि लागू हो), फोटो और अभिभावक का पहचान पत्र तैयार रखें। प्रत्येक स्कूल की आयु-सीमा और अंतिम तिथि अलग हो सकती है।',
  'emergency': 'तुरंत खतरा हो तो 112 पर कॉल करें। गंभीर स्वास्थ्य समस्या में 108 पर कॉल करें। आग लगने पर 101, पुलिस सहायता के लिए 100 या महिला हेल्पलाइन के लिए 181 पर सहायता लें। आधिकारिक स्थानीय निर्देशों का पालन करें।',
  'default': 'मैंने आपका सवाल समझा। यह एक प्रारंभिक प्रोटोटाइप है, इसलिए मैं सामान्य जानकारी दे रहा हूँ। योजनाओं, दस्तावेज़ों या पात्रता की पुष्टि आधिकारिक सरकारी वेबसाइट या संबंधित कार्यालय से करें।'
};

function escapeHtml(value) {
  const div = document.createElement('div');
  div.textContent = value;
  return div.innerHTML;
}

function addMessage(text, role) {
  const article = document.createElement('article');
  article.className = `message ${role}`;

  const avatar = role === 'assistant'
    ? '<div class="avatar" aria-hidden="true">J</div>'
    : '';

  const safeText = escapeHtml(text);
  article.innerHTML = `${avatar}<div class="bubble"><p>${safeText}</p>${role === 'assistant' ? `<button class="speaker" type="button" data-speak="${safeText}" aria-label="Read message aloud">▶</button>` : ''}</div>`;
  messages.appendChild(article);
  messages.scrollTop = messages.scrollHeight;
}

function findAnswer(query) {
  const text = query.toLowerCase();
  if (/किसान|खेती|कृषि|फसल|farmer|agri|crop/.test(text)) return answers.scheme;
  if (/आयुष्मान|health|hospital|बीमा|insurance/.test(text)) return answers.ayushman;
  if (/स्कूल|दाखिला|education|school|admission/.test(text)) return answers.school;
  if (/आपात|emergency|112|108|आग|पुलिस/.test(text)) return answers.emergency;
  return answers.default;
}

function submitQuery() {
  const query = input.value.trim();
  if (!query) return;
  addMessage(query, 'user');
  input.value = '';
  status.textContent = 'जनावाणी उत्तर तैयार कर रही है...';

  window.setTimeout(() => {
    const answer = findAnswer(query);
    addMessage(answer, 'assistant');
    status.textContent = '';
  }, 450);
}

sendButton.addEventListener('click', submitQuery);
input.addEventListener('keydown', event => {
  if (event.key === 'Enter') submitQuery();
});

document.querySelectorAll('[data-query]').forEach(button => {
  button.addEventListener('click', () => {
    input.value = button.dataset.query;
    submitQuery();
  });
});

messages.addEventListener('click', event => {
  const button = event.target.closest('[data-speak]');
  if (!button) return;
  const message = button.dataset.speak.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  speak(message);
});

function speak(text) {
  if (!('speechSynthesis' in window)) {
    status.textContent = 'इस ब्राउ���़र में आवाज़ सुनाने की सुविधा उपलब्ध नहीं है।';
    return;
  }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = languageSelect.value;
  utterance.rate = 0.92;
  speechSynthesis.speak(utterance);
}

if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new Recognition();
  recognition.continuous = false;
  recognition.interimResults = false;

  micButton.addEventListener('click', () => {
    recognition.lang = languageSelect.value;
    recognition.start();
  });

  recognition.onstart = () => {
    micButton.classList.add('listening');
    micButton.setAttribute('aria-label', 'Listening');
    status.textContent = 'सुन रहा है... बोलिए';
  };

  recognition.onresult = event => {
    input.value = event.results[0][0].transcript;
    submitQuery();
  };

  recognition.onerror = event => {
    status.textContent = `आवाज़ पहचानने में समस्या: ${event.error}`;
  };

  recognition.onend = () => {
    micButton.classList.remove('listening');
    micButton.setAttribute('aria-label', 'Start voice input');
  };
} else {
  micButton.addEventListener('click', () => {
    status.textContent = 'इस ब्राउज़र में माइक्रोफ़ोन समर्थन उपलब्ध नहीं है। कृपया लिखकर पूछें।';
  });
}

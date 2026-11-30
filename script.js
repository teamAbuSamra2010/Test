// ==========================================
// نظام الصوت المتطور فائق الوضوح (Ultra-Clear Audio Engine)
// ==========================================

let availableVoices = [];
const voiceSelect = document.getElementById('voice-select');
const rateSlider = document.getElementById('voice-rate');
const pitchSlider = document.getElementById('voice-pitch');
const soundWave = document.getElementById('sound-wave');

// تحميل جميع أصوات النظام وترتيب الأصوات عالية الجودة (Google / Microsoft Natural) في المقدمة
function loadUltraClearVoices() {
    availableVoices = window.speechSynthesis.getVoices();
    if (!voiceSelect) return;

    voiceSelect.innerHTML = '<option value="">🤖 اختيار أفضل صوت تلقائياً</option>';

    // ترتيب الأصوات بحيث تظهر الأصوات الطبيعية والواضحة أولاً
    const sortedVoices = [...availableVoices].sort((a, b) => {
        const aHighQuality = a.name.includes('Natural') || a.name.includes('Google') || a.name.includes('Microsoft');
        const bHighQuality = b.name.includes('Natural') || b.name.includes('Google') || b.name.includes('Microsoft');
        return bHighQuality - aHighQuality;
    });

    sortedVoices.forEach((voice) => {
        if (voice.lang.includes('ar') || voice.lang.includes('en')) {
            const option = document.createElement('option');
            option.value = voice.name;
            option.textContent = `${voice.name} (${voice.lang})`;
            voiceSelect.appendChild(option);
        }
    });
}

window.speechSynthesis.onvoiceschanged = loadUltraClearVoices;
loadUltraClearVoices();

// تحديث قيم السرعة والحدة على الشاشة
if (rateSlider) {
    rateSlider.addEventListener('input', () => {
        document.getElementById('rate-val').textContent = rateSlider.value;
    });
}

if (pitchSlider) {
    pitchSlider.addEventListener('input', () => {
        document.getElementById('pitch-val').textContent = pitchSlider.value;
    });
}

// استبدال دالة النطق القديمة بنسخة فائقة الوضوح وتمنع تقطع الصوت
window.speakText = function(text, lang = 'ar-SA', onEnd = null) {
    window.speechSynthesis.cancel();

    // حل مشكلة توقف الصوت الطويل في متصفح كروم
    setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.volume = 1.0; // أعلى مستوى وضوح

        // اختيار الصوت الأنسب والأوضح للغة المطلوبة
        const selectedVoiceName = voiceSelect ? voiceSelect.value : '';
        let chosenVoice = availableVoices.find(v => v.name === selectedVoiceName);

        if (!chosenVoice) {
            const langPrefix = lang.split('-')[0]; // 'ar' أو 'en'
            chosenVoice = availableVoices.find(v => v.lang.startsWith(langPrefix) && (v.name.includes('Natural') || v.name.includes('Google')))
                       || availableVoices.find(v => v.lang.startsWith(langPrefix));
        }

        if (chosenVoice) {
            utterance.voice = chosenVoice;
        }

        // تطبيق السرعة والحدة المضبوطة
        utterance.rate = rateSlider ? parseFloat(rateSlider.value) : 0.85;
        utterance.pitch = pitchSlider ? parseFloat(pitchSlider.value) : 1.0;

        utterance.onstart = () => {
            if (soundWave) soundWave.classList.add('active');
            document.querySelectorAll('.mascot-avatar, .mini-avatar').forEach(el => el.classList.add('speaking-anim'));
        };

        utterance.onend = () => {
            if (soundWave) soundWave.classList.remove('active');
            document.querySelectorAll('.mascot-avatar, .mini-avatar').forEach(el => el.classList.remove('speaking-anim'));
            if (onEnd) onEnd();
        };

        utterance.onerror = () => {
            if (soundWave) soundWave.classList.remove('active');
        };

        window.speechSynthesis.speak(utterance);
    }, 50);
};

// زر تجربة الصوت الفوري
const testAudioBtn = document.getElementById('test-audio-btn');
if (testAudioBtn) {
    testAudioBtn.addEventListener('click', () => {
        speakText('أهلاً بك يا بطل! الآن صوتي واضح جداً ومستعد لتعليمك الأرقام والحروف!', 'ar-SA');
    });
}
// تحويل الأرقام العربية
function toArabicDigits(num) {
    const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return num.toString().replace(/\d/g, d => arabicDigits[d]);
}

// توليد البيانات (10 مستويات، كل مستوى 10 عناصر)
function generateLevelsData(type) {
    const levels = [];
    for (let l = 0; l < 10; l++) {
        const start = l * 10 + 1;
        const end = (l + 1) * 10;
        const items = [];
        const spoken = [];
        
        for (let i = start; i <= end; i++) {
            if (type === 'ar-nums') {
                items.push(toArabicDigits(i));
                spoken.push(toArabicDigits(i));
            } else if (type === 'en-nums') {
                items.push(i.toString());
                spoken.push(i.toString());
            } else if (type === 'ar-letters') {
                const letters = ['أ', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'هـ', 'و', 'ي'];
                const spokenLetters = ['ألف', 'باء', 'تاء', 'ثاء', 'جيم', 'حاء', 'خاء', 'دال', 'ذال', 'راء', 'زاي', 'سين', 'شين', 'صاد', 'ضاد', 'طاء', 'ظاء', 'عين', 'غين', 'فاء', 'قاف', 'كاف', 'لام', 'ميم', 'نون', 'هاء', 'واو', 'ياء'];
                const idx = (l * 3 + (i - start)) % letters.length;
                items.push(letters[idx]);
                spoken.push(spokenLetters[idx]);
            } else {
                const enLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
                const idx = (l * 3 + (i - start)) % enLetters.length;
                items.push(enLetters[idx]);
                spoken.push(enLetters[idx]);
            }
        }
        levels.push({ title: `المستوى ${l + 1} (${start} إلى ${end})`, items, spoken });
    }
    return levels;
}

const portalsData = {
    'ar-nums': { title: 'أرقام عربي (١ - ١٠٠)', lang: 'ar-SA', levels: generateLevelsData('ar-nums') },
    'en-nums': { title: 'أرقام إنجليزي (1 - 100)', lang: 'en-US', levels: generateLevelsData('en-nums') },
    'ar-letters': { title: 'حروف عربي', lang: 'ar-SA', levels: generateLevelsData('ar-letters') },
    'en-letters': { title: 'حروف إنجليزي', lang: 'en-US', levels: generateLevelsData('en-letters') }
};

const characters = {
    lion: { emoji: '🦁', name: 'الأسد', pitch: 0.8, rate: 0.9, intro: 'زئير! أنا الأسد، سأنطق بوضوح تام وعليك ترديد ورائي!' },
    giraffe: { emoji: '🦒', name: 'الزرافة', pitch: 1.2, rate: 0.95, intro: 'مرحباً! أنا الزرافة، اضغط على أي بطاقة لتسمع صوتي الواضح!' },
    gorilla: { emoji: '🦍', name: 'الغوريلا', pitch: 0.6, rate: 0.85, intro: 'أوه أوه! أنا الغوريلا، مستعد للمستويات والاختبارات؟' },
    cat: { emoji: '🐱', name: 'القطة', pitch: 1.5, rate: 1.0, intro: 'مياو! أنا القطة اللطيفة، هيا نتعلم ونمرح سوياً!' }
};

let currentUser = 'بطل';
let stars = 0;
let currentChar = 'lion';
let currentPortal = null;
let currentLevel = null;
let selectedIndex = 0;

// متغيرات الامتحان (4 أسئلة لكل مستوى)
let examQuestions = [];
let currentExamIndex = 0;
let activeExamQuestion = null;

const screens = {
    login: document.getElementById('login-screen'),
    dashboard: document.getElementById('dashboard-screen'),
    levels: document.getElementById('levels-screen'),
    learning: document.getElementById('learning-screen'),
    exam: document.getElementById('exam-screen'),
    certificate: document.getElementById('certificate-screen')
};

// 1. تسجيل الدخول
document.getElementById('email-login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    currentUser = document.getElementById('child-name').value.trim() || 'بطل';
    enterDashboard();
});

document.getElementById('guest-login-btn').addEventListener('click', () => {
    currentUser = 'ضيفنا البطل';
    enterDashboard();
});

document.getElementById('logout-btn').addEventListener('click', () => {
    window.speechSynthesis.cancel();
    switchScreen('login');
});

function enterDashboard() {
    document.getElementById('welcome-msg').textContent = `أهلاً يا ${currentUser}!`;
    switchScreen('dashboard');
    playAnimalEffect(currentChar);
    speakText(characters[currentChar].intro, 'ar-SA');
}

function switchScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
}

// 2. إدارة الصوت فائق الوضوح (تحسين النبرة والسرعة لضمان الوضوح التام)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playAnimalEffect(charKey) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;

    osc.type = charKey === 'cat' ? 'triangle' : (charKey === 'lion' ? 'sawtooth' : 'sine');
    osc.frequency.setValueAtTime(200, now);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    osc.start(now);
    osc.stop(now + 0.3);
}

function playSuccessSound() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.frequency.value = freq;
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        const start = audioCtx.currentTime + i * 0.08;
        gain.gain.setValueAtTime(0.2, start);
        gain.gain.exponentialRampToValueAtTime(0.01, start + 0.2);
        osc.start(start);
        osc.stop(start + 0.2);
    });
}

function speakText(text, lang = 'ar-SA', onEnd = null) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.pitch = characters[currentChar].pitch;
    // ضبط سرعة هادئة وواضحة جداً للأطفال
    utterance.rate = 0.85; 
    utterance.volume = 1.0;

    const mainAvatar = document.getElementById('mascot-avatar');
    const miniAvatar = document.getElementById('learning-mascot');
    const examAvatar = document.getElementById('exam-mascot');

    utterance.onstart = () => {
        if(mainAvatar) mainAvatar.classList.add('speaking-anim');
        if(miniAvatar) miniAvatar.classList.add('speaking-anim');
        if(examAvatar) examAvatar.classList.add('speaking-anim');
    };

    utterance.onend = () => {
        if(mainAvatar) mainAvatar.classList.remove('speaking-anim');
        if(miniAvatar) miniAvatar.classList.remove('speaking-anim');
        if(examAvatar) examAvatar.classList.remove('speaking-anim');
        if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utterance);
}

// اختيار الشخصية
document.querySelectorAll('.char-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.char-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentChar = btn.dataset.char;
        document.getElementById('mascot-avatar').textContent = characters[currentChar].emoji;
        document.getElementById('learning-mascot').textContent = characters[currentChar].emoji;
        document.getElementById('exam-mascot').textContent = characters[currentChar].emoji;
        playAnimalEffect(currentChar);
        speakText(characters[currentChar].intro, 'ar-SA');
    });
});

document.getElementById('speak-again-btn').addEventListener('click', () => {
    speakText(document.getElementById('mascot-speech').textContent, 'ar-SA');
});

// 3. التنقل بين المداخل والمستويات
document.querySelectorAll('.portal-card').forEach(card => {
    card.addEventListener('click', () => {
        openPortalLevels(card.dataset.portal);
    });
});

document.getElementById('back-to-dash').addEventListener('click', () => switchScreen('dashboard'));
document.getElementById('back-to-levels').addEventListener('click', () => switchScreen('levels'));

function openPortalLevels(portalKey) {
    currentPortal = portalsData[portalKey];
    document.getElementById('levels-portal-title').textContent = currentPortal.title;
    switchScreen('levels');

    const grid = document.getElementById('levels-grid');
    grid.innerHTML = '';
    currentPortal.levels.forEach((lvl, idx) => {
        const card = document.createElement('div');
        card.className = 'level-card';
        card.innerHTML = `<h3>${lvl.title}</h3><p>⭐ 10 عناصر تعليمية + اختبار</p>`;
        card.addEventListener('click', () => {
            currentLevel = lvl;
            openLearningLevel();
        });
        grid.appendChild(card);
    });
}

function openLearningLevel() {
    document.getElementById('level-title-header').textContent = currentLevel.title;
    switchScreen('learning');
    renderCards();
    speakText(`مرحباً بك في ${currentLevel.title}. اضغط على أي عنصر لسماع نطقه الواضح!`, 'ar-SA');
}

function renderCards() {
    const container = document.getElementById('cards-container');
    container.innerHTML = '';
    currentLevel.items.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'item-card';
        div.textContent = item;
        div.addEventListener('click', () => {
            document.querySelectorAll('.item-card').forEach(c => c.classList.remove('active-card'));
            div.classList.add('active-card');
            selectedIndex = index;
            speakItem(index);
        });
        container.appendChild(div);
    });
}

function speakItem(index) {
    const item = currentLevel.items[index];
    const spoken = currentLevel.spoken[index];
    document.getElementById('learning-feedback').textContent = `أنطق بوضوح: "${item}" — ردد ورائي بالميكروفون!`;
    speakText(spoken, currentPortal.lang);
}

document.getElementById('repeat-item-btn').addEventListener('click', () => speakItem(selectedIndex));

// 4. نظام الامتحانات (4 أسئلة في كل مستوى - ما الذي في المنتصف؟)
document.getElementById('start-exam-btn').addEventListener('click', () => {
    initExam();
});

function initExam() {
    examQuestions = [];
    // توليد 4 أسئلة تعتمد على عناصر المستوى الحالي
    for (let q = 0; q < 4; q++) {
        const midIdx = Math.floor(Math.random() * (currentLevel.items.length - 2)) + 1;
        examQuestions.push({
            first: currentLevel.items[midIdx - 1],
            middle: currentLevel.items[midIdx],
            last: currentLevel.items[midIdx + 1]
        });
    }
    currentExamIndex = 0;
    switchScreen('exam');
    loadExamQuestion();
}

function loadExamQuestion() {
    activeExamQuestion = examQuestions[currentExamIndex];
    document.getElementById('q-current').textContent = currentExamIndex + 1;
    document.getElementById('exam-first').textContent = activeExamQuestion.first;
    document.getElementById('exam-last').textContent = activeExamQuestion.last;
    document.getElementById('exam-middle-input').value = '';
    document.getElementById('exam-feedback').textContent = '';

    const qText = `السؤال ${currentExamIndex + 1}: ما الرقم أو الحرف الواقع في المنتصف بين ${activeExamQuestion.first} و ${activeExamQuestion.last}؟`;
    document.getElementById('exam-prompt-text').textContent = qText;
    speakText(qText, 'ar-SA');
}

document.getElementById('check-exam-btn').addEventListener('click', checkExamAnswer);

function checkExamAnswer() {
    const val = document.getElementById('exam-middle-input').value.trim();
    if (val === activeExamQuestion.middle) {
        stars += 10;
        document.getElementById('star-count').textContent = stars;
        playSuccessSound();
        document.getElementById('exam-feedback').textContent = '✅ إجابة صحيحة وبطل متميز!';
        speakText('ممتاز جداً! إجابة صحيحة.', 'ar-SA', () => {
            currentExamIndex++;
            if (currentExamIndex < examQuestions.length) {
                loadExamQuestion();
            } else {
                showCertificate();
            }
        });
    } else {
        document.getElementById('exam-feedback').textContent = `❌ حاول مرة أخرى! الواقع في المنتصف هو: ${activeExamQuestion.middle}`;
        speakText('حاول مرة أخرى يا بطل.', 'ar-SA');
    }
}

// 5. منح الشهادة الفاخرة باسم البطل
function showCertificate() {
    switchScreen('certificate');
    document.getElementById('cert-name').textContent = currentUser;
    document.getElementById('cert-stars').textContent = stars;
    document.getElementById('cert-text').textContent = `لاجتيازه بنجاح تام اختبار ${currentLevel.title} وإثبات التفوق في النطق والمعرفة!`;
    playSuccessSound();
    speakText(`مبروك ألف مبروك يا ${currentUser}! لقد حصلت على شهادة التميز والنجاح بامتياز!`, 'ar-SA');
}

document.getElementById('back-to-home-from-cert').addEventListener('click', () => {
    switchScreen('dashboard');
});

// 6. التفاعل الصوتي بالميكروفون
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function startListening(target) {
    if (!SpeechRecognition) {
        alert('المتصفح لا يدعم الميكروفون. يجدر استخدام Google Chrome.');
        return;
    }
    window.speechSynthesis.cancel();
    const recognition = new SpeechRecognition();
    recognition.lang = currentPortal.lang;
    recognition.interimResults = false;

    const btn = target === 'exam' ? document.getElementById('mic-exam-btn') : document.getElementById('mic-speak-btn');
    btn.classList.add('listening');

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.trim();
        btn.classList.remove('listening');

        if (target === 'exam') {
            document.getElementById('exam-middle-input').value = transcript;
            checkExamAnswer();
        } else {
            const expected = currentLevel.items[selectedIndex];
            if (transcript.includes(expected)) {
                stars += 3;
                document.getElementById('star-count').textContent = stars;
                playSuccessSound();
                document.getElementById('mic-result').textContent = `✅ رائع! سمعتك تقول: ${transcript}`;
                speakText(`أحسنت يا ${currentUser}! نطقك سليم وواضح!`, 'ar-SA');
            } else {
                document.getElementById('mic-result').textContent = `🔄 سمعتك تقول: "${transcript}"، جرب مرة أخرى بوضوح`;
                speakText('حاول نطقها بوضوح ورائي مرة أخرى.', 'ar-SA');
            }
        }
    };

    recognition.onerror = () => {
        btn.classList.remove('listening');
    };

    recognition.start();
}

document.getElementById('mic-speak-btn').addEventListener('click', () => startListening('learn'));
document.getElementById('mic-exam-btn').addEventListener('click', () => startListening('exam'));

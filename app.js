const uyir = ['அ', 'ஆ', 'இ', 'ஈ', 'உ', 'ஊ', 'எ', 'ஏ', 'ஐ', 'ஒ', 'ஓ', 'ஔ'];
const ayutha = ['ஃ'];
const mei = ['க்', 'ங்', 'ச்', 'ஞ்', 'ட்', 'ண்', 'த்', 'ந்', 'ப்', 'ம்', 'ய்', 'ர்', 'ல்', 'வ்', 'ழ்', 'ள்', 'ற்', 'ன்'];
const vowelSigns = ['', 'ா', 'ி', 'ீ', 'ு', 'ூ', 'ெ', 'ே', 'ை', 'ொ', 'ோ', 'ௌ'];
const uyirmei = mei.flatMap((letter) => uyir.map((vowel, index) => `${letter.slice(0, -1)}${vowelSigns[index]}`));

const vowelPictures = [
  ['அம்மா', '👩', 'அ'], ['ஆடு', '🐐', 'ஆ'], ['இலை', '🍃', 'இ'], ['ஈ', '🪰', 'ஈ'],
  ['உடை', '👕', 'உ'], ['ஊஞ்சல்', '🎠', 'ஊ'], ['எலி', '🐭', 'எ'], ['ஏணி', '🪜', 'ஏ'],
  ['ஐந்து', '✋', 'ஐ'], ['ஒட்டகம்', '🐪', 'ஒ'], ['ஓடம்', '🛶', 'ஓ'], ['ஔவை', '👵', 'ஔ']
];
const meiPictures = [
  ['கடல்', '🌊', 'க்'], ['சங்கு', '🐚', 'ச்'], ['டப்பா', '📦', 'ட்'], ['தாமரை', '🪷', 'த்'],
  ['நாய்', '🐕', 'ந்'], ['பந்து', '⚽', 'ப்'], ['மரம்', '🌳', 'ம்'], ['யானை', '🐘', 'ய்'],
  ['ரதம்', '🛺', 'ர்'], ['லட்டு', '🍬', 'ல்'], ['வண்டி', '🚗', 'வ்'], ['ழகரம்', 'ழ', 'ழ்']
];
const firstLetterWords = [
  ...vowelPictures.filter(([word]) => word !== 'ஈ').map(([word, picture, letter]) => ({ word, picture, letter })),
  { word: 'கடல்', picture: '🌊', letter: 'க' }, { word: 'சங்கு', picture: '🐚', letter: 'ச' },
  { word: 'தாமரை', picture: '🪷', letter: 'த' }, { word: 'நாய்', picture: '🐕', letter: 'ந' },
  { word: 'பந்து', picture: '⚽', letter: 'ப' }, { word: 'மரம்', picture: '🌳', letter: 'ம' }
];

const areaTitles = { letters: 'எழுத்து', words: 'வார்த்தை', sentences: 'வாக்கியம்', reading: 'வாசிப்பு', comprehension: 'புரிதல்' };
const lessonCatalog = {
  letters: [
    { id: 'learn', title: 'கற்றல்', description: 'உயிர், ஆயுதம், மெய் எழுத்துகளைக் கேட்டு அறிக; உயிர்மெய் எழுத்துகளை உருவாக்குக.', icon: '🔤' },
    { id: 'match', title: 'எழுத்துடன் படத்தைப் பொருத்து', description: 'படத்தைப் பார்த்து அதற்குத் தொடக்கமான எழுத்தைத் தேர்ந்தெடு.', icon: '🖼️' },
    { id: 'first', title: 'சொல்லின் முதல் எழுத்து', description: 'மூன்று எழுத்துகளில் சரியானதை இழுத்து இடைவெளியில் விடு.', icon: '🧲' },
    { id: 'next', title: 'அடுத்த எழுத்து எது?', description: 'உயிர் அல்லது மெய் எழுத்து வரிசையைத் தொடர்ந்து தேர்ந்தெடு.', icon: '➡️' },
    { id: 'writing', title: 'எழுதிப் பழகு', description: 'உயிர், மெய் எழுத்துகளைத் திரையில் விரலால் எழுதி பயிற்சி செய்.', icon: '✍️' }
  ],
  words: [], sentences: [], reading: [], comprehension: []
};
const learnOptions = [
  { id: 'learn-uyir', title: 'உயிர் எழுத்துகள்', description: 'எழுத்தைத் தொட்டுக் கேட்டு அறிக.', letters: uyir },
  { id: 'learn-ayutha', title: 'ஆயுத எழுத்து', description: 'ஃ எழுத்தின் ஒலியைக் கேட்டு அறிக.', letters: ayutha },
  { id: 'learn-mei', title: 'மெய் எழுத்துகள்', description: 'மெய் எழுத்தைத் தொட்டுக் கேட்டு அறிக.', letters: mei },
  { id: 'learn-uyirmei', title: 'உயிர்மெய் எழுத்துகளை உருவாக்கு', description: 'ஒரு மெய்யையும் உயிரையும் சேர்த்து எழுத்தை உருவாக்கு.', action: 'uyirmei' }
];

const homeScreen = document.querySelector('#home');
const lessonScreen = document.querySelector('#lesson-screen');
const activityPicker = document.querySelector('#activity-picker');
const activityOptions = document.querySelector('#activity-options');
const lessonStage = document.querySelector('#lesson-stage');
const toast = document.querySelector('#toast');
let selectedArea = 'letters';
let selectedActivity = null;
let currentRound = 0;
let roundScore = 0;
let soundEnabled = true;
let toastTimer;
let currentWritingSet = uyir;
let currentWritingIndex = 0;
let activePointer = null;
let currentLessonSound = 'தமிழ் எழுத்துகள்';
let writingResizeHandler = null;

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function speak(text) {
  if (!soundEnabled) {
    showToast('ஒலி அணைக்கப்பட்டுள்ளது. மேலே உள்ள ஒலி பொத்தானைத் தொட்டு இயக்குங்கள்.');
    return;
  }
  if (!('speechSynthesis' in window)) {
    showToast('இந்த உலாவியில் குரல் வசதி இல்லை.');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ta-IN';
  utterance.rate = 0.76;
  window.speechSynthesis.speak(utterance);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove('hidden');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.add('hidden'), 2800);
}

function showHomeView(view) {
  homeScreen.querySelector('.home-center').classList.toggle('hidden', view !== 'categories');
  activityPicker.classList.toggle('hidden', view !== 'activities');
}

function renderAreas() {
  document.querySelectorAll('[data-skill]').forEach((button) => {
    button.addEventListener('click', () => {
      selectedArea = button.dataset.skill;
      document.querySelector('#picker-title').textContent = `${areaTitles[selectedArea]} செயல்பாடுகள்`;
      activityOptions.replaceChildren();
      if (lessonCatalog[selectedArea].length === 0) {
        const empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.innerHTML = '<span aria-hidden="true">🌱</span><strong>இந்தப் பகுதியில் செயல்பாடுகள் இன்னும் சேர்க்கப்படவில்லை.</strong><span>முதலில் எழுத்துப் பயிற்சிகளை ஒன்றன்பின் ஒன்றாக உருவாக்குகிறோம்.</span>';
        activityOptions.append(empty);
      } else {
        lessonCatalog[selectedArea].forEach((lesson) => activityOptions.append(makeActivityCard(lesson)));
      }
      showHomeView('activities');
    });
  });
}

function makeActivityCard(lesson) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'activity-option';
  const icon = document.createElement('span');
  icon.className = 'activity-option-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = lesson.icon;
  const copy = document.createElement('span');
  copy.className = 'activity-option-copy';
  const title = document.createElement('strong');
  title.textContent = lesson.title;
  const description = document.createElement('span');
  description.textContent = lesson.description;
  copy.append(title, description);
  const arrow = document.createElement('span');
  arrow.className = 'activity-option-arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '→';
  button.append(icon, copy, arrow);
  if (lesson.openDirectly !== false) button.addEventListener('click', () => openActivity(lesson));
  return button;
}

function openActivity(lesson) {
  selectedActivity = lesson;
  currentLessonSound = lesson.description || lesson.title;
  document.querySelector('#lesson-title').textContent = lesson.title;
  lessonStage.replaceChildren();
  lessonScreen.classList.remove('hidden');
  homeScreen.classList.add('hidden');
  if (lesson.id === 'learn') renderLearnOptions();
  else if (lesson.id.startsWith('learn-')) {
    const option = learnOptions.find((entry) => entry.id === lesson.id);
    if (option.action === 'uyirmei') renderUyirmeiBuilder();
    else renderLearnLetters(option);
  } else if (lesson.id === 'match') renderMatchOptions();
  else if (lesson.id.startsWith('match-')) renderMatchActivity(lesson.id === 'match-uyir' ? vowelPictures : meiPictures);
  else if (lesson.id === 'first') renderFirstLetterActivity();
  else if (lesson.id === 'next') renderNextOptions();
  else if (lesson.id.startsWith('next-')) renderNextActivity(lesson.id === 'next-uyir' ? uyir : mei);
  else if (lesson.id === 'writing') renderWritingOptions();
  else if (lesson.id.startsWith('writing-')) startWritingPractice(lesson.id === 'writing-uyir' ? uyir : mei);
  window.scrollTo(0, 0);
}

function showPicker() {
  lessonScreen.classList.add('hidden');
  homeScreen.classList.remove('hidden');
  showHomeView('activities');
  lessonStage.replaceChildren();
}

function goHome(event) {
  event?.preventDefault();
  lessonScreen.classList.add('hidden');
  homeScreen.classList.remove('hidden');
  showHomeView('categories');
  lessonStage.replaceChildren();
  window.history.replaceState(null, '', '#home');
}

function makeSubmenu(title, options, onChoose) {
  const wrap = document.createElement('div');
  wrap.className = 'lesson-menu';
  const heading = document.createElement('div');
  heading.className = 'lesson-menu-heading';
  const h2 = document.createElement('h2');
  h2.textContent = title;
  const help = document.createElement('p');
  help.textContent = 'பயிற்சியைத் தேர்ந்தெடுக்கவும்';
  heading.append(h2, help);
  const list = document.createElement('div');
  list.className = 'lesson-menu-list';
  options.forEach((option) => {
    const item = makeActivityCard({ ...option, openDirectly: false });
    item.classList.add('submenu-option');
    item.addEventListener('click', (event) => {
      event.preventDefault();
      onChoose(option);
    }, { once: true });
    list.append(item);
  });
  wrap.append(heading, list);
  lessonStage.append(wrap);
}

function renderLearnOptions() {
  makeSubmenu('எழுத்துகளைக் கற்போம்', learnOptions.map((option) => ({ ...option, icon: option.action ? '🧩' : '🔤' })), (option) => openActivity(option));
}

function makeLetterGrid(letters, className = 'letter-grid-large') {
  const grid = document.createElement('div');
  grid.className = className;
  letters.forEach((letter) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'learn-letter';
    button.textContent = letter;
    button.setAttribute('aria-label', `${letter} — ஒலியைக் கேட்க`);
    button.addEventListener('click', () => speak(letter));
    grid.append(button);
  });
  return grid;
}

function renderLearnLetters(option) {
  currentLessonSound = option.letters.join(' ');
  const panel = document.createElement('div');
  panel.className = 'practice-panel';
  const instruction = document.createElement('p');
  instruction.className = 'practice-instruction';
  instruction.textContent = option.id === 'learn-ayutha' ? 'எழுத்தைத் தொட்டால் அதன் ஒலியைக் கேட்கலாம்.' : 'எந்த எழுத்தைத் தொட்டாலும் அதன் ஒலியைக் கேட்கலாம்.';
  panel.append(instruction, makeLetterGrid(option.letters));
  lessonStage.append(panel);
}

function renderUyirmeiBuilder() {
  const panel = document.createElement('div');
  panel.className = 'builder-panel';
  panel.innerHTML = '<p class="practice-instruction">ஒரு மெய்யையும் ஒரு உயிரையும் தேர்ந்தெடுத்து உயிர்மெய் எழுத்தை உருவாக்கு.</p><div class="equation-row"><div class="equation-box"><span class="box-caption">மெய்</span><strong id="chosen-mei">?</strong></div><span class="operator">+</span><div class="equation-box"><span class="box-caption">உயிர்</span><strong id="chosen-uyir">?</strong></div><span class="operator">=</span><div class="equation-box answer-box"><span class="box-caption">உயிர்மெய்</span><strong id="built-uyirmei">?</strong></div></div><div class="builder-columns"><div><h2>மெய் எழுத்து</h2><div id="mei-choices" class="builder-letter-grid"></div></div><div><h2>உயிர் எழுத்து</h2><div id="uyir-choices" class="builder-letter-grid"></div></div></div><button class="listen-button builder-listen" id="listen-built" type="button">🔊 உருவாக்கிய எழுத்தைக் கேள்</button>';
  lessonStage.append(panel);
  let selectedMei = null;
  let selectedUyir = null;
  const meiGrid = panel.querySelector('#mei-choices');
  const uyirGrid = panel.querySelector('#uyir-choices');
  mei.forEach((letter) => meiGrid.append(choiceLetter(letter, 'builder-choice', (button) => {
    selectedMei = letter;
    panel.querySelector('#chosen-mei').textContent = letter;
    meiGrid.querySelectorAll('button').forEach((item) => item.classList.toggle('selected', item === button));
    updateBuilt();
  })));
  uyir.forEach((letter) => uyirGrid.append(choiceLetter(letter, 'builder-choice', (button) => {
    selectedUyir = letter;
    panel.querySelector('#chosen-uyir').textContent = letter;
    uyirGrid.querySelectorAll('button').forEach((item) => item.classList.toggle('selected', item === button));
    updateBuilt();
  })));
  function updateBuilt() {
    const value = selectedMei && selectedUyir ? combine(selectedMei, selectedUyir) : '?';
    panel.querySelector('#built-uyirmei').textContent = value;
    if (value !== '?') speak(value);
  }
  panel.querySelector('#listen-built').addEventListener('click', () => {
    const value = panel.querySelector('#built-uyirmei').textContent;
    if (value === '?') showToast('முதலில் ஒரு மெய்யையும் உயிரையும் தேர்ந்தெடுக்கவும்.');
    else speak(value);
  });
}

function combine(meiLetter, uyirLetter) {
  const vowelIndex = uyir.indexOf(uyirLetter);
  return `${meiLetter.slice(0, -1)}${vowelSigns[vowelIndex]}`;
}

function choiceLetter(letter, className, handler) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = letter;
  button.addEventListener('click', () => handler(button));
  return button;
}

function renderMatchOptions() {
  const options = [
    { id: 'match-uyir', title: 'உயிர் எழுத்துகளுடன் படத்தைப் பொருத்து', description: 'உயிர் எழுத்தில் தொடங்கும் படத்தைப் பொருத்து.', icon: '🟢' },
    { id: 'match-mei', title: 'மெய் எழுத்துகளுடன் படத்தைப் பொருத்து', description: 'மெய் எழுத்தில் தொடங்கும் படத்தைப் பொருத்து.', icon: '🔵' }
  ];
  makeSubmenu('எழுத்துடன் படத்தைப் பொருத்து', options, (option) => openActivity(option));
}

function renderMatchActivity(pairs) {
  const session = shuffle(pairs).slice(0, 6);
  currentRound = 0;
  roundScore = 0;
  showMatchRound(session, pairs);
}

function showMatchRound(session, pairs) {
  if (currentRound >= session.length) return showActivityResult(roundScore, session.length, () => renderMatchActivity(pairs));
  const pair = session[currentRound];
  const panel = makeQuizPanel('படத்தைப் பார்த்து சரியான எழுத்தைத் தேர்ந்தெடு.', currentRound + 1, session.length);
  const picture = document.createElement('div');
  picture.className = 'picture-prompt';
  picture.innerHTML = `<span aria-hidden="true">${pair[1]}</span>`;
  const choices = document.createElement('div');
  choices.className = 'choice-grid';
  const optionLetters = shuffle([pair[2], ...shuffle(pairs.map((item) => item[2]).filter((item) => item !== pair[2])).slice(0, 2)]);
  optionLetters.forEach((letter) => choices.append(choiceLetter(letter, 'answer-choice', (button) => {
    if (choices.dataset.answered) return;
    choices.dataset.answered = 'true';
    const correct = letter === pair[2];
    button.classList.add(correct ? 'correct' : 'incorrect');
    if (!correct) [...choices.children].find((option) => option.textContent === pair[2])?.classList.add('correct');
    if (correct) roundScore += 1;
    panel.querySelector('.quiz-feedback').textContent = correct ? 'சரி! அருமை!' : `சரியான எழுத்து ${pair[2]}`;
    panel.querySelector('.quiz-next').classList.remove('hidden');
    speak(correct ? pair[2] : pair[0]);
  })));
  panel.querySelector('.quiz-prompt').after(picture, choices);
  panel.querySelector('.quiz-next').addEventListener('click', () => { currentRound += 1; showMatchRound(session, pairs); });
  lessonStage.replaceChildren(panel);
}

function renderFirstLetterActivity() {
  const session = shuffle(firstLetterWords).slice(0, 5);
  currentRound = 0;
  roundScore = 0;
  showFirstRound(session);
}

function showFirstRound(session) {
  if (currentRound >= session.length) return showActivityResult(roundScore, session.length, renderFirstLetterActivity);
  const item = session[currentRound];
  const panel = makeQuizPanel('சரியான முதல் எழுத்தை இடைவெளியில் விடு.', currentRound + 1, session.length);
  const prompt = panel.querySelector('.quiz-prompt');
  prompt.textContent = 'படத்திற்கான சொல்லின் முதல் எழுத்தை நிரப்புக.';
  const card = document.createElement('div');
  card.className = 'drag-word-card';
  card.innerHTML = `<span class="drag-picture" aria-hidden="true">${item.picture}</span><div class="word-with-blank"><span class="drop-zone" tabindex="0" role="button" aria-label="முதல் எழுத்தை இங்கே விடவும்">?</span><span>${item.word.slice(1)}</span></div>`;
  const answerChoices = document.createElement('div');
  answerChoices.className = 'drag-options';
  const options = shuffle([item.letter, ...shuffle(firstLetterWords.map((word) => word.letter).filter((letter) => letter !== item.letter)).slice(0, 2)]);
  options.forEach((letter) => {
    const tile = choiceLetter(letter, 'drag-letter', (button) => selectDroppedLetter(letter, button));
    tile.draggable = true;
    tile.addEventListener('dragstart', (event) => {
      activePointer = letter;
      event.dataTransfer.setData('text/plain', letter);
      event.dataTransfer.effectAllowed = 'copy';
    });
    answerChoices.append(tile);
  });
  const drop = card.querySelector('.drop-zone');
  drop.addEventListener('dragover', (event) => { event.preventDefault(); drop.classList.add('drag-over'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('drag-over'));
  drop.addEventListener('drop', (event) => {
    event.preventDefault();
    drop.classList.remove('drag-over');
    const value = event.dataTransfer.getData('text/plain') || activePointer;
    const button = [...answerChoices.children].find((item) => item.textContent === value);
    if (button) selectDroppedLetter(value, button);
  });
  drop.addEventListener('click', () => {
    if (activePointer) {
      const button = [...answerChoices.children].find((item) => item.textContent === activePointer);
      if (button) selectDroppedLetter(activePointer, button);
    } else showToast('ஒரு எழுத்தைத் தொட்டு, இங்கே இழுத்து விடுங்கள்.');
  });
  drop.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') drop.click(); });
  let answered = false;
  function selectDroppedLetter(letter, tile) {
    if (answered) return;
    answered = true;
    drop.textContent = letter;
    const correct = letter === item.letter;
    drop.classList.add(correct ? 'correct' : 'incorrect');
    tile.classList.add(correct ? 'correct' : 'incorrect');
    if (!correct) [...answerChoices.children].find((button) => button.textContent === item.letter)?.classList.add('correct');
    if (correct) roundScore += 1;
    panel.querySelector('.quiz-feedback').textContent = correct ? 'சரி! அருமை!' : `சரியான எழுத்து ${item.letter}`;
    panel.querySelector('.quiz-next').classList.remove('hidden');
    speak(item.word);
  }
  panel.querySelector('.quiz-prompt').after(card, answerChoices);
  panel.querySelector('.quiz-next').addEventListener('click', () => { currentRound += 1; activePointer = null; showFirstRound(session); });
  lessonStage.replaceChildren(panel);
}

function renderNextOptions() {
  const options = [
    { id: 'next-uyir', title: 'உயிர் எழுத்து வரிசை', description: 'உயிர் எழுத்துகளில் அடுத்து வருவதைத் தேர்ந்தெடு.', icon: 'அ' },
    { id: 'next-mei', title: 'மெய் எழுத்து வரிசை', description: 'மெய் எழுத்துகளில் அடுத்து வருவதைத் தேர்ந்தெடு.', icon: 'க்' }
  ];
  makeSubmenu('அடுத்த எழுத்தைக் கண்டுபிடி', options, (option) => openActivity(option));
}

function renderNextActivity(letters) {
  const session = shuffle(letters.slice(0, -2)).slice(0, 6);
  currentRound = 0;
  roundScore = 0;
  showNextRound(session, letters);
}

function showNextRound(session, letters) {
  if (currentRound >= session.length) return showActivityResult(roundScore, session.length, () => renderNextActivity(letters));
  const current = session[currentRound];
  const index = letters.indexOf(current);
  const following = letters[index + 1];
  const answer = letters[index + 2];
  const panel = makeQuizPanel('வரிசையில் அடுத்து வரும் எழுத்தைத் தேர்ந்தெடு.', currentRound + 1, session.length);
  const sequence = document.createElement('div');
  sequence.className = 'sequence-row';
  sequence.innerHTML = `<span>${current}</span><span class="sequence-arrow">→</span><span>${following}</span><span class="sequence-arrow">→</span><span class="sequence-blank">?</span>`;
  const choices = document.createElement('div');
  choices.className = 'choice-grid';
  const distractors = shuffle(letters.filter((letter) => letter !== answer && letter !== current && letter !== following)).slice(0, 2);
  shuffle([answer, ...distractors]).forEach((letter) => choices.append(choiceLetter(letter, 'answer-choice', (button) => {
    if (choices.dataset.answered) return;
    choices.dataset.answered = 'true';
    const correct = letter === answer;
    button.classList.add(correct ? 'correct' : 'incorrect');
    if (!correct) [...choices.children].find((option) => option.textContent === answer)?.classList.add('correct');
    if (correct) roundScore += 1;
    panel.querySelector('.quiz-feedback').textContent = correct ? 'சரி! வரிசையைத் தொடர்ந்தீர்கள்.' : `சரியான அடுத்த எழுத்து ${answer}`;
    panel.querySelector('.quiz-next').classList.remove('hidden');
    speak(answer);
  })));
  panel.querySelector('.quiz-prompt').after(sequence, choices);
  panel.querySelector('.quiz-next').addEventListener('click', () => { currentRound += 1; showNextRound(session, letters); });
  lessonStage.replaceChildren(panel);
}

function renderWritingOptions() {
  const options = [
    { id: 'writing-uyir', title: 'உயிர் எழுத்துகளை எழுதிப் பழகு', description: 'பன்னிரண்டு உயிர் எழுத்துகளையும் விரலால் எழுது.', icon: 'அ' },
    { id: 'writing-mei', title: 'மெய் எழுத்துகளை எழுதிப் பழகு', description: 'பதினெட்டு மெய் எழுத்துகளையும் விரலால் எழுது.', icon: 'க்' }
  ];
  makeSubmenu('எழுத்துப் பயிற்சி', options, (option) => openActivity(option));
}

function startWritingPractice(letters) {
  currentWritingSet = letters;
  currentWritingIndex = 0;
  const panel = document.createElement('div');
  panel.className = 'writing-panel';
  panel.innerHTML = '<p class="practice-instruction">வெளிர் நிற எழுத்தின் மீது விரலால் எழுதி பயிற்சி செய்.</p><div class="writing-topline"><button id="writing-prev" class="secondary-button" type="button">← முந்தைய</button><div class="writing-count" id="writing-count"></div><button id="writing-next" class="primary-button" type="button">அடுத்தது →</button></div><div class="canvas-wrap"><canvas id="writing-canvas" aria-label="எழுத்து எழுதும் பயிற்சி பலகை"></canvas></div><div class="writing-actions"><button id="writing-clear" class="secondary-button" type="button">அழி</button><button id="writing-listen" class="listen-button" type="button">🔊 எழுத்தைக் கேள்</button></div>';
  lessonStage.append(panel);
  const canvas = panel.querySelector('#writing-canvas');
  panel.querySelector('#writing-prev').addEventListener('click', () => moveWriting(-1));
  panel.querySelector('#writing-next').addEventListener('click', () => moveWriting(1));
  panel.querySelector('#writing-clear').addEventListener('click', () => drawGuide(canvas, currentWritingSet[currentWritingIndex]));
  panel.querySelector('#writing-listen').addEventListener('click', () => speak(currentWritingSet[currentWritingIndex]));
  canvas.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    activePointer = event.pointerId;
    canvas.setPointerCapture(event.pointerId);
    const ctx = canvas.getContext('2d');
    const point = canvasPoint(canvas, event);
    ctx.beginPath(); ctx.moveTo(point.x, point.y);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (activePointer !== event.pointerId) return;
    const ctx = canvas.getContext('2d');
    const point = canvasPoint(canvas, event);
    ctx.lineTo(point.x, point.y); ctx.stroke();
  });
  const stopDrawing = () => { activePointer = null; };
  canvas.addEventListener('pointerup', stopDrawing);
  canvas.addEventListener('pointercancel', stopDrawing);
  if (writingResizeHandler) window.removeEventListener('resize', writingResizeHandler);
  writingResizeHandler = () => drawGuide(canvas, currentWritingSet[currentWritingIndex]);
  window.addEventListener('resize', writingResizeHandler, { passive: true });
  updateWritingCanvas(canvas);
  function moveWriting(step) {
    currentWritingIndex = (currentWritingIndex + step + currentWritingSet.length) % currentWritingSet.length;
    updateWritingCanvas(canvas);
  }
  function updateWritingCanvas(target) {
    panel.querySelector('#writing-count').textContent = `${currentWritingIndex + 1} / ${currentWritingSet.length}`;
    drawGuide(target, currentWritingSet[currentWritingIndex]);
  }
}

function canvasPoint(canvas, event) {
  const bounds = canvas.getBoundingClientRect();
  return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
}

function drawGuide(canvas, letter) {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, rect.width, rect.height);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#087c73';
  ctx.lineWidth = Math.max(7, rect.width * .012);
  ctx.fillStyle = 'rgba(8,124,115,.16)';
  const fontSize = Math.min(rect.height * .76, rect.width * .5);
  ctx.font = `700 ${fontSize}px "Noto Sans Tamil", "Latha", "Nirmala UI", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  const metrics = ctx.measureText(letter);
  const ascent = metrics.actualBoundingBoxAscent || fontSize * .72;
  const descent = metrics.actualBoundingBoxDescent || fontSize * .18;
  const baseline = (rect.height + ascent - descent) / 2;
  ctx.fillText(letter, rect.width / 2, baseline);
  ctx.strokeStyle = 'rgba(8,124,115,.12)';
  ctx.setLineDash([8, 10]);
  ctx.beginPath(); ctx.moveTo(rect.width * .08, rect.height * .78); ctx.lineTo(rect.width * .92, rect.height * .78); ctx.stroke();
  ctx.setLineDash([]);
}

function makeQuizPanel(instruction, questionNumber, total) {
  const panel = document.createElement('div');
  panel.className = 'quiz-panel';
  panel.innerHTML = `<div class="quiz-progress"><div class="quiz-progress-fill" style="width:${(questionNumber / total) * 100}%"></div></div><div class="quiz-count">${questionNumber} / ${total}</div><p class="quiz-prompt"></p><div class="quiz-feedback" role="status" aria-live="polite"></div><button class="quiz-next hidden" type="button">அடுத்தது →</button>`;
  panel.querySelector('.quiz-prompt').textContent = instruction;
  return panel;
}

function showActivityResult(score, total, playAgain) {
  const panel = document.createElement('div');
  panel.className = 'result-panel';
  panel.innerHTML = `<div class="result-star" aria-hidden="true">🌟</div><h2>பயிற்சி முடிந்தது!</h2><p class="result-score">${score} / ${total}</p><p>${score === total ? 'அருமை! எல்லா விடைகளும் சரி.' : 'நல்ல முயற்சி! மீண்டும் பயிற்சி செய்யலாம்.'}</p><button class="primary-button" type="button">மீண்டும் விளையாடு</button>`;
  panel.querySelector('button').addEventListener('click', playAgain);
  lessonStage.replaceChildren(panel);
}

function setSound(button) {
  soundEnabled = !soundEnabled;
  button.textContent = soundEnabled ? '🔊' : '🔇';
  button.setAttribute('aria-label', soundEnabled ? 'ஒலியை அணைக்க' : 'ஒலியை இயக்க');
  if (!soundEnabled && 'speechSynthesis' in window) window.speechSynthesis.cancel();
}

document.querySelector('#back-categories').addEventListener('click', () => showHomeView('categories'));
document.querySelector('#back-to-picker').addEventListener('click', showPicker);
document.querySelector('#top-home-logo').addEventListener('click', goHome);
document.querySelector('#center-home-logo').addEventListener('click', goHome);
document.querySelector('#sound-toggle').addEventListener('click', (event) => setSound(event.currentTarget));
document.querySelector('#lesson-sound').addEventListener('click', () => speak(currentLessonSound));
document.querySelector('#help-button').addEventListener('click', () => showToast('எழுத்துப் பகுதியைத் தேர்ந்தெடுத்து, விரும்பிய செயல்பாட்டைத் தொடங்குங்கள்.'));
renderAreas();

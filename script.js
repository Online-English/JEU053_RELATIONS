// ====================================================================================
// --- BASE DE DONNÉES DU CORPS SOCIAL (140 Mots des Relations sur 7 Niveaux distincts) ---
// ====================================================================================
const relationshipData = [
    // NIVEAU 1 : La Famille Proche & Noyau Familial (20 mots)
    { en: "Mother", fr: "Mère", emoji: "👩‍🍼", level: 1 },
    { en: "Father", fr: "Père", emoji: "👨‍🍼", level: 1 },
    { en: "Sister", fr: "Sœur", emoji: "👧", level: 1 },
    { en: "Brother", fr: "Frère", emoji: "👦", level: 1 },
    { en: "Daughter", fr: "Fille (Enfant)", emoji: "👧", level: 1 },
    { en: "Son", fr: "Fils", emoji: "👦", level: 1 },
    { en: "Parents", fr: "Parents", emoji: "👨‍👩‍👦", level: 1 },
    { en: "Child", fr: "Enfant", emoji: "👶", level: 1 },
    { en: "Baby", fr: "Bébé", emoji: "👶", level: 1 },
    { en: "Grandmother", fr: "Grand-mère", emoji: "👵", level: 1 },
    { en: "Grandfather", fr: "Grand-père", emoji: "👴", level: 1 },
    { en: "Aunt", fr: "Tante", emoji: "👩", level: 1 },
    { en: "Uncle", fr: "Oncle", emoji: "👨", level: 1 },
    { en: "Cousin", fr: "Cousin / Cousine", emoji: "🧑", level: 1 },
    { en: "Niece", fr: "Nièce", emoji: "👧", level: 1 },
    { en: "Nephew", fr: "Neveu", emoji: "👦", level: 1 },
    { en: "Family", fr: "Famille", emoji: "👨‍👩‍👧‍👦", level: 1 },
    { en: "Home", fr: "Foyer / Maison", emoji: "🏠", level: 1 },
    { en: "Twin", fr: "Jumeau / Jumelle", emoji: "👥", level: 1 },
    { en: "Relative", fr: "Membre de la famille", emoji: "🧑", level: 1 },

    // NIVEAU 2 : L'Amitié & Le Cercle Social (20 mots)
    { en: "Friend", fr: "Ami / Ami-e", emoji: "🤝", level: 2 },
    { en: "Best friend", fr: "Meilleur / Meilleure ami-e", emoji: "🌟", level: 2 },
    { en: "Buddy", fr: "Pote / Copain", emoji: "🧑", level: 2 },
    { en: "Classmate", fr: "Camarade de classe", emoji: "🏫", level: 2 },
    { en: "Neighbor", fr: "Voisin / Voisine", emoji: "🏠", level: 2 },
    { en: "Peer", fr: "Pair / Égal (Groupe d'âge)", emoji: "🔲", level: 2 },
    { en: "Acquaintance", fr: "Connaissance", emoji: "👤", level: 2 },
    { en: "Circle", fr: "Cercle social", emoji: "⭕", level: 2 },
    { en: "Crew", fr: "Bande / Groupe d'amis", emoji: "👥", level: 2 },
    { en: "Pal", fr: "Copain / Pote", emoji: "🧑", level: 2 },
    { en: "Companion", fr: "Compagnon", emoji: "🚶", level: 2 },
    { en: "Group", fr: "Groupe", emoji: "👥", level: 2 },
    { en: "Community", fr: "Communauté", emoji: "🌍", level: 2 },
    { en: "Team", fr: "Équipe", emoji: "🤝", level: 2 },
    { en: "Network", fr: "Réseau de relations", emoji: "🌐", level: 2 },
    { en: "Guest", fr: "Invité / Invitée", emoji: "🚪", level: 2 },
    { en: "Host", fr: "Hôte", emoji: "🚪", level: 2 },
    { en: "Roommate", fr: "Colocataire", emoji: "🛏️", level: 2 },
    { en: "Partner", fr: "Partenaire / Associé", emoji: "🤝", level: 2 },
    { en: "Crowd", fr: "Foule / Groupe de gens", emoji: "👥", level: 2 },

    // NIVEAU 3 : Sentiments, Émotions & Échanges Positifs (20 mots)
    { en: "Love", fr: "Amour", emoji: "❤️", level: 3 },
    { en: "Affection", fr: "Affection", emoji: "❤️", level: 3 },
    { en: "Trust", fr: "Confiance", emoji: "🔒", level: 3 },
    { en: "Kindness", fr: "Gentillesse", emoji: "✨", level: 3 },
    { en: "Respect", fr: "Respect", emoji: "⚖️", level: 3 },
    { en: "Smile", fr: "Sourire", emoji: "😊", level: 3 },
    { en: "Hug", fr: "Câlin / Étreinte", emoji: "🫂", level: 3 },
    { en: "Laugh", fr: "Rire", emoji: "😂", level: 3 },
    { en: "Support", fr: "Soutien", emoji: "🛡️", level: 3 },
    { en: "Help", fr: "Aide / Assister", emoji: "🤝", level: 3 },
    { en: "Share", fr: "Partager", emoji: "🍕", level: 3 },
    { en: "Care", fr: "Prendre soin de quelqu'un", emoji: "🩹", level: 3 },
    { en: "Listen", fr: "Écouter", emoji: "👂", level: 3 },
    { en: "Talk", fr: "Parler", emoji: "💬", level: 3 },
    { en: "Loyalty", fr: "Fidélité", emoji: "🐕", level: 3 },
    { en: "Honesty", fr: "Honnêteté", emoji: "👁️‍🗨️", level: 3 },
    { en: "Sympathy", fr: "Sympathie", emoji: "🤝", level: 3 },
    { en: "Empathy", fr: "Empathie", emoji: "🧠", level: 3 },
    { en: "Happiness", fr: "Bonheur", emoji: "☀️", level: 3 },
    { en: "Gratitude", fr: "Gratitude", emoji: "🎁", level: 3 },

    // NIVEAU 4 : Relations Amoureuses & Rendez-vous (20 mots)
    { en: "Girlfriend", fr: "Petite amie", emoji: "👧", level: 4 },
    { en: "Boyfriend", fr: "Petit ami", emoji: "👦", level: 4 },
    { en: "Crush", fr: "Coup de cœur / Crush", emoji: "🔥", level: 4 },
    { en: "Date", fr: "Rendez-vous amoureux", emoji: "📅", level: 4 },
    { en: "Relationship", fr: "Relation", emoji: "🔗", level: 4 },
    { en: "Couple", fr: "Couple", emoji: "👥", level: 4 },
    { en: "Romantic", fr: "Romantique", emoji: "🌹", level: 4 },
    { en: "Kiss", fr: "Baiser / Bisou", emoji: "💋", level: 4 },
    { en: "Heart", fr: "Cœur", emoji: "❤️", level: 4 },
    { en: "Secret", fr: "Secret", emoji: "🔒", level: 4 },
    { en: "Attraction", fr: "Attraction", emoji: "⚡", level: 4 },
    { en: "Flirt", fr: "Flirter", emoji: "💬", level: 4 },
    { en: "Proposal", fr: "Demande en mariage", emoji: "💍", level: 4 },
    { en: "Engagement", fr: "Fiançailles", emoji: "💍", level: 4 },
    { en: "Wedding", fr: "Mariage (Cérémonie)", emoji: "💒", level: 4 },
    { en: "Spouse", fr: "Époux / Épouse", emoji: "👑", level: 4 },
    { en: "Bride", fr: "Mariée", emoji: "👰", level: 4 },
    { en: "Groom", fr: "Marié", emoji: "🤵", level: 4 },
    { en: "Honeymoon", fr: "Lune de miel", emoji: "🏝️", level: 4 },
    { en: "Soulmate", fr: "Âme sœur", emoji: "🤍", level: 4 },

    // NIVEAU 5 : Communication, Réunions & Vie Sociale (20 mots)
    { en: "Conversation", fr: "Conversation", emoji: "💬", level: 5 },
    { en: "Chat", fr: "Discuter / Chatter", emoji: "📱", level: 5 },
    { en: "Meeting", fr: "Réunion / Rencontre", emoji: "📅", level: 5 },
    { en: "Gathering", fr: "Rassemblement / Réunion amicale", emoji: "👥", level: 5 },
    { en: "Party", fr: "Fête", emoji: "🎉", level: 5 },
    { en: "Invitation", fr: "Invitation", emoji: "🎫", level: 5 },
    { en: "Joke", fr: "Blague", emoji: "😂", level: 5 },
    { en: "Welcome", fr: "Accueillir / Bienvenue", emoji: "🚪", level: 5 },
    { en: "Introduce", fr: "Présenter (Quelqu'un)", emoji: "🤝", level: 5 },
    { en: "Greet", fr: "Saluer", emoji: "👋", level: 5 },
    { en: "Promise", fr: "Promesse", emoji: "📜", level: 5 },
    { en: "Advice", fr: "Conseil", emoji: "🧠", level: 5 },
    { en: "Secret code", fr: "Code secret", emoji: "🔢", level: 5 },
    { en: "Message", fr: "Message", emoji: "📄", level: 5 },
    { en: "Call", fr: "Appeler", emoji: "📞", level: 5 },
    { en: "Visit", fr: "Rendre visite", emoji: "🏠", level: 5 },
    { en: "Together", fr: "Ensemble", emoji: "👥", level: 5 },
    { en: "Share dynamic", fr: "Partage", emoji: "🔄", level: 5 },
    { en: "Network bond", fr: "Lien de réseau", emoji: "🌐", level: 5 },
    { en: "Harmony", fr: "Harmonie", emoji: "✨", level: 5 },

    // NIVEAU 6 : Conflits, Tensions & Malentendus (20 mots)
    { en: "Argument", fr: "Dispute / Argumentation", emoji: "💥", level: 6 },
    { en: "Fight", fr: "Querelle / Bagarre", emoji: "⚔️", level: 6 },
    { en: "Lie", fr: "Mensonge", emoji: "🦊", level: 6 },
    { en: "Betrayal", fr: "Traine / Trahison", emoji: "💀", level: 6 },
    { en: "Jealousy", fr: "Jalousie", emoji: "💥", level: 6 },
    { en: "Anger", fr: "Colère", emoji: "😡", level: 6 },
    { en: "Sadness", fr: "Tristesse", emoji: "😢", level: 6 },
    { en: "Loneliness", fr: "Solitude", emoji: "🧍", level: 6 },
    { en: "Breakup", fr: "Rupture", emoji: "✂️", level: 6 },
    { en: "Tear", fr: "Larme", emoji: "💧", level: 6 },
    { en: "Disagreement", fr: "Désaccord", emoji: "❌", level: 6 },
    { en: "Misunderstanding", fr: "Malentendu", emoji: "🌫️", level: 6 },
    { en: "Envy", fr: "Envie / Jalousie envieuse", emoji: "💥", level: 6 },
    { en: "Gossip", fr: "Ragots / Commérages", emoji: "🗣️", level: 6 },
    { en: "Apology", fr: "Excuses", emoji: "🧾", level: 6 },
    { en: "Forgive", fr: "Pardonner", emoji: "🤝", level: 6 },
    { en: "Distance", fr: "Distance / Éloignement", emoji: "↔️", level: 6 },
    { en: "Regret", fr: "Regret", emoji: "📜", level: 6 },
    { en: "Separation", fr: "Séparation", emoji: "🔲", level: 6 },
    { en: "Rival", fr: "Rival / Rivale", emoji: "⚔️", level: 6 },

    // NIVEAU 7 : Liens Profonds, Psychologie & Évolution Sociale (20 mots)
    { en: "Connection", fr: "Connexion / Lien", emoji: "🌐", level: 7 },
    { en: "Bond", fr: "Lien profond", emoji: "🔗", level: 7 },
    { en: "Friendship", fr: "Amitié", emoji: "🤝", level: 7 },
    { en: "Kinship", fr: "Affinité / Parenté", emoji: "🧱", level: 7 },
    { en: "Attachment", fr: "Attachement", emoji: "🪢", level: 7 },
    { en: "Understanding", fr: "Compréhension", emoji: "🧠", level: 7 },
    { en: "Fellowship", fr: "Camaraderie / Fraternité", emoji: "🏛️", level: 7 },
    { en: "Brotherhood", fr: "Fraternité", emoji: "👑", level: 7 },
    { en: "Sisterhood", fr: "Sororité", emoji: "👑", level: 7 },
    { en: "Generosity", fr: "Générosité", emoji: "🎁", level: 7 },
    { en: "Altruism", fr: "Altruisme", emoji: "✨", level: 7 },
    { en: "Personality", fr: "Personnalité", emoji: "🆔", level: 7 },
    { en: "Influence", fr: "Influence", emoji: "📈", level: 7 },
    { en: "Behavior", fr: "Comportement", emoji: "📊", level: 7 },
    { en: "Intimacy", fr: "Intimité", emoji: "🤍", level: 7 },
    { en: "Reconciliation", fr: "Réconciliation", emoji: "✨", level: 7 },
    { en: "Maturity", fr: "Maturité", emoji: "⏳", level: 7 },
    { en: "Tolerance", fr: "Tolérance", emoji: "🤝", level: 7 },
    { en: "Inclusion", fr: "Inclusion", emoji: "🟢", level: 7 },
    { en: "Solidarity", fr: "Solidarité", emoji: "💯", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES ULTRA-GAMING ---
const badgesDatabase = [
    { id: "first_perfect", title: "Empathie Pure ! 🎯", desc: "Un perfect de 10/10 en Cohésion Stable. Zéro malentendu ni lien rompu.", icon: "🤍", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Médiateur Suprême ! 🔥", desc: "Série légendaire de 15 profils synchronisés à la suite sans aucune crise.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Réseautage Éclair 🕒", desc: "20 noeuds relationnels stabilisés au pas de course sous tension !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(0,255,187,0.4)]" },
    { id: "polyglotte", title: "Grand Maître G.O.A.T 🦾", desc: "Tu as ouvert l'accès complet aux sciences sociales du niveau 7.", icon: "🏆", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = relationshipData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_social', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-heart text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-heart text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF007F', '#00FFBB', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES LIENS BRISÉS ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_social', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_social', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- GRADATIONS RPG DU PROFIL ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Profil Isolé 👥";
    if (pLevel >= 3) title = "Membre de la Tribu 🏠";
    if (pLevel >= 6) title = "Médiateur du Réseau 🤝";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Architecte Social Senior 🌐";
    if (pLevel >= 12) title = "Psychologue Spécialisé Pro 🧠";
    if (pLevel >= 15) title = "Maître Suprême des Relations G.O.A.T 👑";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la rupture définitive des liens d'Atelier et la remise à zéro complète de ton ELO relationnel ?")) {
        const keysToRemove = ['oe_total_points_social', 'oe_high_quiz_social', 'oe_high_speak_social', 'oe_high_timeattack_social', 'oe_max_streak_social', 'oe_fav_social', 'oe_error_history_social', 'oe_unlocked_badges_social'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Matrice réinitialisée ! Console parée pour un nouveau cycle.");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_social', totalPoints);
    localStorage.setItem('oe_high_quiz_social', highScores.quiz);
    localStorage.setItem('oe_high_speak_social', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_social', highScores.timeattack);
    localStorage.setItem('oe_max_streak_social', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_social')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_social')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_social')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_social')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_social')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_social')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_social')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_social')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}
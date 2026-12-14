// AUTHENTICATION DEMO

const authPage = document.getElementById("authPage");
const dashboard = document.getElementById("dashboard");
const authMessage = document.getElementById("authMessage");

function showRegisterForm() {
    document.getElementById("registerForm").classList.remove("hidden");
    document.getElementById("loginForm").classList.add("hidden");

    document.getElementById("registerTab").classList.add("active");
    document.getElementById("loginTab").classList.remove("active");

    authMessage.textContent = "";
}

function showLoginForm() {
    document.getElementById("loginForm").classList.remove("hidden");
    document.getElementById("registerForm").classList.add("hidden");

    document.getElementById("loginTab").classList.add("active");
    document.getElementById("registerTab").classList.remove("active");

    authMessage.textContent = "";
}

function normalizePhone(phone) {
    return String(phone || "").replace(/[\s\-()]/g, "").trim();
}

// REGISTER
document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!name) {
        authMessage.textContent = "Please enter your full name.";
        return;
    }

    if (password !== confirmPassword) {
        authMessage.textContent = "Passwords do not match!";
        return;
    }

    // Demo only. Never store real passwords in localStorage.
    const students = JSON.parse(localStorage.getItem("prepMateStudents") || "[]");

    const nameLower = name.toLowerCase();
    const emailLower = email.toLowerCase();
    const phoneNorm = normalizePhone(phone);

    // Rule 1: One full name / username can only be used once
    if (students.some(s => (s.name || "").trim().toLowerCase() === nameLower)) {
        authMessage.textContent = "This username is already taken. Please choose another name.";
        return;
    }

    // Rule 2: One email and contact number can only create up to 3 accounts
    const emailCount = students.filter(s => (s.email || "").trim().toLowerCase() === emailLower).length;
    if (emailCount >= 3) {
        authMessage.textContent = "Maximum limit reached: only 3 accounts can be created with this email address.";
        return;
    }

    const phoneCount = students.filter(s => normalizePhone(s.phone) === phoneNorm).length;
    if (phoneCount >= 3) {
        authMessage.textContent = "Maximum limit reached: only 3 accounts can be created with this contact number.";
        return;
    }

    const student = { name, email, phone, password };
    students.push(student);
    localStorage.setItem("prepMateStudents", JSON.stringify(students));

    const accountsUsed = Math.max(emailCount, phoneCount) + 1;
    this.reset();
    showLoginForm();
    authMessage.textContent = `Registration successful! (${name} — account ${accountsUsed} of 3). Please login.`;
});

// LOGIN
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const identifier = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const students = JSON.parse(localStorage.getItem("prepMateStudents") || "[]");

    const student = students.find(s =>
        ((s.name || "").trim().toLowerCase() === identifier ||
            (s.email || "").trim().toLowerCase() === identifier) &&
        s.password === password
    );

    if (!student) {
        authMessage.textContent = "Incorrect full name/email or password!";
        return;
    }

    authMessage.textContent = "";
    localStorage.setItem("prepMateCurrentStudent", student.name || student.email);
    openDashboard(student);
});

let currentLoggedInStudent = null;

// OPEN DASHBOARD
function openDashboard(student) {
    currentLoggedInStudent = student || null;
    authPage.classList.add("hidden");
    dashboard.classList.remove("hidden");

    document.getElementById("welcomeStudent").textContent =
        "Welcome, " + student.name + "! Start your interview preparation today.";
    renderDashboardHistory();
}

// LOGOUT
function logout() {
    currentLoggedInStudent = null;
    localStorage.removeItem("prepMateCurrentStudent");

    dashboard.classList.add("hidden");
    authPage.classList.remove("hidden");

    showLoginForm();
}

// CHECK LOGIN WHEN PAGE OPENS
function checkLogin() {
    const currentId = (localStorage.getItem("prepMateCurrentStudent") || "").trim().toLowerCase();
    const students = JSON.parse(localStorage.getItem("prepMateStudents") || "[]");

    const student = currentId
        ? students.find(s =>
            (s.name || "").trim().toLowerCase() === currentId ||
            (s.email || "").trim().toLowerCase() === currentId
        )
        : null;

    if (student) {
        openDashboard(student);
    } else {
        authPage.classList.remove("hidden");
        dashboard.classList.add("hidden");
    }
}

// ============================================================================
// PREPMATE UNLIMITED INTERVIEW QUESTION ENGINE (CURATED + PRACTICE MATRIX)
// ============================================================================

const PRACTICED_STORAGE = "prepMatePracticedQuestions";
const SEEN_HISTORY_STORAGE = "prepMateSeenQuestions";

let currentLoadedState = {
    language: "",
    count: 0,
    difficulty: "All",
    questions: [],
    allAnswersVisible: false,
    sourcesUsed: []
};

// Stores the latest prepared questions per language so Mock Test always tests
// the exact questions the student prepared for that language.
const preparedQuestionsByLanguage = {};

let activeMockTest = {
    language: "",
    questions: []
};

let isStudyLoading = false;
let isMockLoading = false;

function normalizeTopicKey(language) {
    const resolved = typeof resolveCuratedBankKey === "function"
        ? resolveCuratedBankKey(language)
        : null;
    return (resolved || String(language || "Java").trim()).toLowerCase();
}

function getSeenHistoryMap() {
    try {
        return JSON.parse(localStorage.getItem(SEEN_HISTORY_STORAGE) || "{}");
    } catch {
        return {};
    }
}

function getSeenHistorySet(language) {
    const key = normalizeTopicKey(language);
    const map = getSeenHistoryMap();
    const arr = Array.isArray(map[key]) ? map[key] : [];
    return new Set(arr);
}

function recordSeenQuestions(language, questions) {
    const key = normalizeTopicKey(language);
    const map = getSeenHistoryMap();
    const existing = Array.isArray(map[key]) ? map[key] : [];
    const seenSet = new Set(existing);

    for (const item of questions) {
        if (item && item.q) {
            seenSet.add(item.q.toLowerCase().trim());
        }
    }

    // Keep recent 350 entries per language so localStorage stays compact while avoiding repeats
    const updated = Array.from(seenSet);
    map[key] = updated.length > 350 ? updated.slice(-350) : updated;
    localStorage.setItem(SEEN_HISTORY_STORAGE, JSON.stringify(map));
}

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function getPracticedMap() {
    try {
        return JSON.parse(localStorage.getItem(PRACTICED_STORAGE) || "{}");
    } catch {
        return {};
    }
}

function setQuestionPracticed(questionKey, checked) {
    const map = getPracticedMap();
    if (checked) {
        map[questionKey] = true;
    } else {
        delete map[questionKey];
    }
    localStorage.setItem(PRACTICED_STORAGE, JSON.stringify(map));
}

function getQuestionStorageKey(language, qText) {
    return `${language.toLowerCase()}::${qText.slice(0, 120).toLowerCase()}`;
}

// --- UNIFIED QUESTION COLLECTOR ---

async function fetchInterviewQuestions({
    language,
    count,
    difficulty = "All",
    extraExcludeQuestions = [],
    onProgress,
    onBatch
}) {
    const cleanLang = String(language || "Java").trim() || "Java";
    const targetCount = Math.max(1, Math.min(500, parseInt(count, 10) || 10));
    const curatedKey = resolveCuratedBankKey(cleanLang);
    const displayLang = curatedKey || cleanLang;

    const historySeen = getSeenHistorySet(displayLang);
    for (const qText of extraExcludeQuestions) {
        if (qText) historySeen.add(String(qText).toLowerCase().trim());
    }

    const collected = [];
    const seenQuestions = new Set();
    const sourcesUsed = new Set();

    const pushUnique = (items, respectHistory = true) => {
        const added = [];
        for (const item of items) {
            const norm = item.q.toLowerCase().trim();
            if (seenQuestions.has(norm)) continue;
            if (respectHistory && historySeen.has(norm)) continue;
            seenQuestions.add(norm);
            historySeen.add(norm);
            collected.push(item);
            added.push(item);
            if (item.source) sourcesUsed.add(item.source);
        }
        return added;
    };

    if (onProgress) {
        onProgress(1, targetCount, `Preparing ${targetCount} fresh ${displayLang} interview questions...`);
    }

    // 1. Built-in Curated Bank (shuffled, skipping previously seen questions so every load is fresh!)
    if (collected.length < targetCount && curatedKey && CURATED_QUESTION_BANK[curatedKey]) {
        let curatedPool = CURATED_QUESTION_BANK[curatedKey].map(q => ({
            ...q,
            source: "Curated Bank"
        }));

        if (difficulty && difficulty !== "All") {
            const filtered = curatedPool.filter(q => q.difficulty === difficulty);
            if (filtered.length > 0) curatedPool = filtered;
        }

        const shuffledUnseen = shuffleArray(curatedPool).filter(
            q => !historySeen.has(q.q.toLowerCase().trim())
        );

        const needed = targetCount - collected.length;
        const added = pushUnique(shuffledUnseen.slice(0, needed), true);
        if (added.length > 0 && onBatch) {
            onBatch([...collected], Array.from(sourcesUsed));
        }
    }

    // 2. Interview Practice Matrix Expander (fresh unseen combinations for exact requested count)
    if (collected.length < targetCount) {
        const remaining = targetCount - collected.length;
        const expanded = generateOfflineExpansionQuestions(
            displayLang,
            remaining,
            difficulty,
            collected,
            historySeen
        );
        const added = pushUnique(expanded, false);
        if (added.length > 0 && onBatch) {
            onBatch([...collected], Array.from(sourcesUsed));
        }
    }

    const finalQuestions = collected.slice(0, targetCount);
    recordSeenQuestions(displayLang, finalQuestions);

    if (onProgress) {
        onProgress(finalQuestions.length, targetCount, `Ready: ${finalQuestions.length} ${displayLang} interview questions loaded.`);
    }

    return {
        language: displayLang,
        questions: finalQuestions,
        sourcesUsed: Array.from(sourcesUsed),
        warningNote: ""
    };
}

// --- STUDY MODE (QUESTIONS SECTION) ---

function highlightSelectedTopic(language) {
    const cards = document.querySelectorAll(".topic-card");
    const lower = String(language || "").toLowerCase();
    const resolvedTarget = typeof resolveCuratedBankKey === "function"
        ? (resolveCuratedBankKey(language) || "").toLowerCase()
        : lower;
    cards.forEach(card => {
        const cardLang = (card.dataset.lang || "").toLowerCase();
        const cardResolved = typeof resolveCuratedBankKey === "function"
            ? (resolveCuratedBankKey(cardLang) || "").toLowerCase()
            : cardLang;
        card.classList.toggle("selected-topic", cardLang === lower || (resolvedTarget && cardResolved === resolvedTarget));
    });
}

function selectTopicCard(cardOrLanguage) {
    const language = (cardOrLanguage && typeof cardOrLanguage === "object" && typeof cardOrLanguage.querySelector === "function")
        ? (cardOrLanguage.querySelector("h3")?.textContent?.trim() || cardOrLanguage.dataset.lang || "Java")
        : String(cardOrLanguage || "Java").trim();
    const langInput = document.getElementById("customLanguageInput");
    if (langInput) langInput.value = language;

    const mockSelect = document.getElementById("testTechnology");
    if (mockSelect) {
        const match = Array.from(mockSelect.options).find(opt => opt.value.toLowerCase() === language.toLowerCase());
        if (match) {
            mockSelect.value = match.value;
            syncCustomSelect(mockSelect);
            handleMockTechChange();
        }
    }

    const count = parseInt(document.getElementById("questionCountInput")?.value, 10) || 10;
    const difficulty = document.getElementById("questionDifficulty")?.value || "All";
    loadQuestions(language, count, difficulty);
    document.getElementById("questions")?.scrollIntoView({ behavior: "smooth" });
}

function loadQuestionsFromControls() {
    const langInput = document.getElementById("customLanguageInput");
    const countInput = document.getElementById("questionCountInput");
    const diffSelect = document.getElementById("questionDifficulty");

    const language = (langInput?.value || "").trim() || "Java";
    const count = Math.max(1, parseInt(countInput?.value, 10) || 10);
    if (countInput) countInput.value = count;
    const difficulty = diffSelect?.value || "All";

    loadQuestions(language, count, difficulty);
    document.getElementById("questions")?.scrollIntoView({ behavior: "smooth" });
}

async function loadQuestions(language, count = null, difficulty = null) {
    if (isStudyLoading) return;
    isStudyLoading = true;

    const resolvedLang = String(language || "Java").trim() || "Java";
    const resolvedCount = count ?? (parseInt(document.getElementById("questionCountInput")?.value, 10) || 10);
    const resolvedDiff = difficulty ?? (document.getElementById("questionDifficulty")?.value || "All");

    highlightSelectedTopic(resolvedLang);

    const loadBtn = document.getElementById("loadQuestionsBtn");
    const loadingBar = document.getElementById("questionLoadingBar");
    const loadingText = document.getElementById("questionLoadingText");
    const progressFill = document.getElementById("questionProgressFill");
    const titleEl = document.getElementById("questionTitle");
    const metaEl = document.getElementById("questionMeta");
    const toolbarEl = document.getElementById("questionToolbar");
    const searchInput = document.getElementById("questionSearchInput");

    if (loadBtn) loadBtn.disabled = true;
    if (searchInput) searchInput.value = "";
    loadingBar.classList.remove("hidden");
    toolbarEl.classList.add("hidden");
    metaEl.classList.add("hidden");
    progressFill.style.width = "10%";
    loadingText.textContent = `Loading ${resolvedCount} ${resolvedLang} interview questions...`;
    titleEl.textContent = `${resolvedLang} Interview Questions (${resolvedCount})`;

    try {
        const result = await fetchInterviewQuestions({
            language: resolvedLang,
            count: resolvedCount,
            difficulty: resolvedDiff,
            onProgress: (done, total, msg) => {
                const pct = Math.max(10, Math.min(100, Math.round((done / total) * 100)));
                progressFill.style.width = pct + "%";
                loadingText.textContent = msg;
            },
            onBatch: (partialQuestions, sources) => {
                currentLoadedState = {
                    language: resolvedLang,
                    count: partialQuestions.length,
                    difficulty: resolvedDiff,
                    questions: partialQuestions,
                    allAnswersVisible: false,
                    sourcesUsed: sources
                };
                renderQuestionList(partialQuestions, resolvedLang);
            }
        });

        currentLoadedState = {
            language: result.language,
            count: result.questions.length,
            difficulty: resolvedDiff,
            questions: result.questions,
            allAnswersVisible: false,
            sourcesUsed: result.sourcesUsed
        };

        // Save prepared questions for this language and sync Mock Test controls
        preparedQuestionsByLanguage[normalizeTopicKey(result.language)] = result.questions;
        syncMockControlsWithPrepared(result.language, result.questions.length);

        titleEl.textContent = `${result.language} Interview Questions (${result.questions.length})`;
        renderQuestionMeta(result.sourcesUsed, result.questions.length, result.warningNote);
        renderQuestionList(result.questions, result.language);
        toolbarEl.classList.remove("hidden");
        document.getElementById("toggleAllAnswersBtn").textContent = "Show All Answers";
    } finally {
        isStudyLoading = false;
        if (loadBtn) loadBtn.disabled = false;
        setTimeout(() => loadingBar.classList.add("hidden"), 400);
    }
}

function renderQuestionMeta(sources, total, warningNote) {
    const metaEl = document.getElementById("questionMeta");
    const hasGemini = sources.includes("Gemini AI");
    const badges = [
        `<span class="meta-badge">${total} Questions Ready</span>`,
        ...sources.map(src =>
            `<span class="meta-badge ${src === "Gemini AI" ? "gemini" : ""}">${escapeHtml(src)}</span>`
        )
    ];

    if (warningNote) {
        badges.push(`<span class="meta-badge">${escapeHtml(warningNote)}</span>`);
    }

    metaEl.innerHTML = badges.join("");
    metaEl.classList.remove("hidden");
}

function renderQuestionList(questions, language) {
    const listEl = document.getElementById("questionList");
    if (!questions || questions.length === 0) {
        listEl.innerHTML = `<p class="empty-state">No questions matched your filter.</p>`;
        return;
    }

    const practicedMap = getPracticedMap();
    const html = questions.map((item, index) => {
        const diffClass = item.difficulty === "Easy"
            ? "diff-easy"
            : item.difficulty === "Hard"
                ? "diff-hard"
                : "diff-medium";

        const key = getQuestionStorageKey(language, item.q);
        const isPracticed = Boolean(practicedMap[key]);
        const answerHiddenClass = currentLoadedState.allAnswersVisible ? "" : "hidden";
        const btnText = currentLoadedState.allAnswersVisible ? "Hide Answer" : "Show Answer";

        return `
            <div class="question-card" data-index="${index}">
                <div class="question-card-top">
                    <div class="q-badges">
                        <span class="q-num">Q${index + 1}</span>
                        <span class="diff-badge ${diffClass}">${escapeHtml(item.difficulty || "Medium")}</span>
                        <span class="topic-tag">${escapeHtml(item.topic || language)}</span>
                    </div>
                    <label class="practice-check">
                        <input type="checkbox" ${isPracticed ? "checked" : ""} onchange="togglePracticed('${escapeHtml(key)}', this.checked)">
                        Practiced
                    </label>
                </div>
                <h3>${escapeHtml(item.q)}</h3>
                <button type="button" class="answer-toggle-btn" onclick="toggleSingleAnswer(${index}, this)">${btnText}</button>
                <div class="answer-box ${answerHiddenClass}" id="answerBox-${index}">
                    <strong>Answer:</strong> ${escapeHtml(item.a)}
                </div>
            </div>
        `;
    }).join("");

    listEl.innerHTML = html;
}

function togglePracticed(key, checked) {
    setQuestionPracticed(key, checked);
}

function toggleSingleAnswer(index, btn) {
    const box = document.getElementById(`answerBox-${index}`);
    if (!box) return;
    const isHidden = box.classList.toggle("hidden");
    btn.textContent = isHidden ? "Show Answer" : "Hide Answer";
}

function toggleAllAnswers() {
    currentLoadedState.allAnswersVisible = !currentLoadedState.allAnswersVisible;
    const btn = document.getElementById("toggleAllAnswersBtn");
    btn.textContent = currentLoadedState.allAnswersVisible ? "Hide All Answers" : "Show All Answers";

    document.querySelectorAll("#questionList .answer-box").forEach(box => {
        box.classList.toggle("hidden", !currentLoadedState.allAnswersVisible);
    });
    document.querySelectorAll("#questionList .answer-toggle-btn").forEach(b => {
        b.textContent = currentLoadedState.allAnswersVisible ? "Hide Answer" : "Show Answer";
    });
}

function filterRenderedQuestions() {
    const query = (document.getElementById("questionSearchInput")?.value || "").trim().toLowerCase();
    if (!query) {
        renderQuestionList(currentLoadedState.questions, currentLoadedState.language);
        return;
    }

    const filtered = currentLoadedState.questions.filter(item =>
        item.q.toLowerCase().includes(query) ||
        item.a.toLowerCase().includes(query) ||
        (item.topic || "").toLowerCase().includes(query) ||
        (item.difficulty || "").toLowerCase().includes(query)
    );
    renderQuestionList(filtered, currentLoadedState.language);
}

function sendCurrentToMockTest() {
    if (!currentLoadedState.questions.length) return;

    const mockSelect = document.getElementById("testTechnology");
    const customInput = document.getElementById("mockCustomLanguage");
    const countInput = document.getElementById("testCount");

    const matchingOpt = Array.from(mockSelect.options).find(
        opt => opt.value.toLowerCase() === currentLoadedState.language.toLowerCase()
    );

    if (matchingOpt) {
        mockSelect.value = matchingOpt.value;
    } else {
        mockSelect.value = "__custom__";
        customInput.value = currentLoadedState.language;
    }
    syncCustomSelect(mockSelect);
    handleMockTechChange();
    countInput.value = currentLoadedState.questions.length;

    document.getElementById("mock")?.scrollIntoView({ behavior: "smooth" });
    startTest(currentLoadedState.questions, currentLoadedState.language);
}

// --- MOCK INTERVIEW TEST SECTION ---

function handleMockTechChange() {
    const select = document.getElementById("testTechnology");
    const customGroup = document.getElementById("mockCustomTechGroup");
    if (!select || !customGroup) return;

    if (select.value === "__custom__") {
        customGroup.classList.remove("hidden");
    } else {
        customGroup.classList.add("hidden");
    }
}

function shuffleQuestionOptions(question) {
    const indexed = question.options.map((text, idx) => ({
        text,
        isCorrect: idx === question.correct
    }));
    for (let i = indexed.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    return {
        ...question,
        options: indexed.map(o => o.text),
        correct: Math.max(0, indexed.findIndex(o => o.isCorrect))
    };
}

function syncMockControlsWithPrepared(language, count) {
    const mockSelect = document.getElementById("testTechnology");
    const customInput = document.getElementById("mockCustomLanguage");
    const countInput = document.getElementById("testCount");
    if (!mockSelect || !countInput) return;

    const matchingOpt = Array.from(mockSelect.options).find(
        opt => opt.value.toLowerCase() === String(language || "").toLowerCase()
    );
    if (matchingOpt) {
        mockSelect.value = matchingOpt.value;
    } else {
        mockSelect.value = "__custom__";
        if (customInput) customInput.value = language;
    }
    syncCustomSelect(mockSelect);
    handleMockTechChange();
    countInput.value = count;
}

async function startTest(preloadedQuestions = null, preloadedLanguage = null) {
    if (isMockLoading) return;

    const selectVal = document.getElementById("testTechnology").value;
    const customVal = document.getElementById("mockCustomLanguage").value.trim();
    const language = preloadedLanguage || (selectVal === "__custom__" ? (customVal || "Java") : selectVal);
    const topicKey = normalizeTopicKey(language);
    const countInput = document.getElementById("testCount");
    const count = preloadedQuestions
        ? preloadedQuestions.length
        : Math.max(1, parseInt(countInput.value, 10) || 10);

    if (!preloadedQuestions) {
        countInput.value = count;
    }

    const startBtn = document.getElementById("startTestBtn");
    const loadingBar = document.getElementById("mockLoadingBar");
    const loadingText = document.getElementById("mockLoadingText");
    const progressFill = document.getElementById("mockProgressFill");
    const testArea = document.getElementById("testArea");
    const resultArea = document.getElementById("resultArea");

    isMockLoading = true;
    startBtn.disabled = true;
    resultArea.innerHTML = "";
    testArea.innerHTML = "";
    loadingBar.classList.remove("hidden");
    progressFill.style.width = "15%";
    loadingText.textContent = `Preparing ${count} ${language} mock interview questions...`;

    try {
        let questions;
        let fromPrepared = false;

        if (Array.isArray(preloadedQuestions) && preloadedQuestions.length > 0) {
            questions = preloadedQuestions;
            fromPrepared = true;
            progressFill.style.width = "100%";
        } else if (Array.isArray(preparedQuestionsByLanguage[topicKey]) && preparedQuestionsByLanguage[topicKey].length > 0) {
            const preparedPool = preparedQuestionsByLanguage[topicKey];
            fromPrepared = true;

            if (count <= preparedPool.length) {
                questions = preparedPool.slice(0, count);
                progressFill.style.width = "100%";
            } else {
                const extraNeeded = count - preparedPool.length;
                const extraRes = await fetchInterviewQuestions({
                    language,
                    count: extraNeeded,
                    difficulty: "All",
                    extraExcludeQuestions: preparedPool.map(q => q.q),
                    onProgress: (done, total, msg) => {
                        const pct = Math.max(15, Math.min(100, Math.round(((preparedPool.length + done) / count) * 100)));
                        progressFill.style.width = pct + "%";
                        loadingText.textContent = msg;
                    }
                });
                questions = [...preparedPool, ...extraRes.questions];
                preparedQuestionsByLanguage[topicKey] = questions;
            }
        } else {
            const res = await fetchInterviewQuestions({
                language,
                count,
                difficulty: "All",
                onProgress: (done, total, msg) => {
                    const pct = Math.max(15, Math.min(100, Math.round((done / total) * 100)));
                    progressFill.style.width = pct + "%";
                    loadingText.textContent = msg;
                }
            });
            questions = res.questions;
        }

        const prepared = questions.map(shuffleQuestionOptions);
        activeMockTest = { language, questions: prepared };
        renderMockTestQuestions(prepared, language, fromPrepared);
    } finally {
        isMockLoading = false;
        startBtn.disabled = false;
        setTimeout(() => loadingBar.classList.add("hidden"), 350);
    }
}

function renderMockTestQuestions(questions, language, fromPrepared = false) {
    const testArea = document.getElementById("testArea");
    const total = questions.length;
    const preparedTag = fromPrepared ? " • Based on Your Prepared Questions" : "";

    const statusHtml = `
        <div class="mock-status-bar">
            <span>Topic: ${escapeHtml(language)} (${total} Questions${preparedTag})</span>
            <span id="mockAnsweredCounter">Answered: 0 / ${total}</span>
        </div>
    `;

    const questionsHtml = questions.map((item, qIdx) => {
        const diffClass = item.difficulty === "Easy"
            ? "diff-easy"
            : item.difficulty === "Hard"
                ? "diff-hard"
                : "diff-medium";

        const optionsHtml = item.options.map((opt, optIdx) => `
            <label class="option-label">
                <input type="radio" name="mockQ-${qIdx}" value="${optIdx}" onchange="updateMockAnsweredCount()">
                <span>${escapeHtml(opt)}</span>
            </label>
        `).join("");

        return `
            <div class="test-question">
                <div class="question-card-top">
                    <div class="q-badges">
                        <span class="q-num">Question ${qIdx + 1} of ${total}</span>
                        <span class="diff-badge ${diffClass}">${escapeHtml(item.difficulty || "Medium")}</span>
                    </div>
                    <span class="topic-tag">${escapeHtml(item.topic || language)}</span>
                </div>
                <h3>${escapeHtml(item.q)}</h3>
                ${optionsHtml}
            </div>
        `;
    }).join("");

    const submitHtml = `
        <div class="submit-test-wrap">
            <button type="button" class="main-btn" onclick="submitMockTest()">Submit Mock Test (${total} Questions)</button>
        </div>
    `;

    testArea.innerHTML = statusHtml + questionsHtml + submitHtml;
}

function updateMockAnsweredCount() {
    const total = activeMockTest.questions.length;
    let answered = 0;
    for (let i = 0; i < total; i++) {
        if (document.querySelector(`input[name="mockQ-${i}"]:checked`)) {
            answered++;
        }
    }
    const counter = document.getElementById("mockAnsweredCounter");
    if (counter) {
        counter.textContent = `Answered: ${answered} / ${total}`;
    }
}

function submitMockTest() {
    const questions = activeMockTest.questions;
    if (!questions.length) return;

    let correctCount = 0;
    const reviewItems = questions.map((item, idx) => {
        const selected = document.querySelector(`input[name="mockQ-${idx}"]:checked`);
        const chosenIdx = selected ? parseInt(selected.value, 10) : -1;
        const isCorrect = chosenIdx === item.correct;
        if (isCorrect) correctCount++;

        return {
            idx,
            item,
            chosenIdx,
            isCorrect
        };
    });

    const total = questions.length;
    const percent = Math.round((correctCount / total) * 100);

    saveResultToHistory({
        language: activeMockTest.language,
        correct: correctCount,
        total,
        percent
    });
    renderDashboardHistory();

    const verdict = percent >= 80
        ? "Interview Ready! Great command of the topic."
        : percent >= 50
            ? "Good Progress! Review the missed concepts below."
            : "Keep Practicing! Study the explanations below and retry.";

    const summaryHtml = `
        <div class="result-summary-card">
            <h3>Mock Interview Results — ${escapeHtml(activeMockTest.language)}</h3>
            <div class="score-pill">${correctCount} / ${total} (${percent}%)</div>
            <p>${verdict}</p>
        </div>
    `;

    const reviewHtml = reviewItems.map(({ idx, item, chosenIdx, isCorrect }) => {
        const yourAnswer = chosenIdx >= 0 ? item.options[chosenIdx] : "Not answered";
        const correctAnswer = item.options[item.correct];
        return `
            <div class="review-card ${isCorrect ? "correct" : "incorrect"}">
                <p><strong>Q${idx + 1}: ${escapeHtml(item.q)}</strong></p>
                <p>Your Answer: <strong>${escapeHtml(yourAnswer)}</strong> ${isCorrect ? "✅" : "❌"}</p>
                ${!isCorrect ? `<p>Correct Answer: <strong>${escapeHtml(correctAnswer)}</strong></p>` : ""}
                <div class="review-explain"><strong>Interview Explanation:</strong> ${escapeHtml(item.a)}</div>
            </div>
        `;
    }).join("");

    const resultArea = document.getElementById("resultArea");
    resultArea.innerHTML = summaryHtml + reviewHtml;
    resultArea.scrollIntoView({ behavior: "smooth" });
}

// --- RESULT HISTORY & PERFORMANCE GRAPH ---

const RESULT_HISTORY_STORAGE = "prepMateResultHistory";

function getCurrentStudentHistoryKey() {
    const activeId = currentLoggedInStudent
        ? (currentLoggedInStudent.name || currentLoggedInStudent.email || "")
        : "";
    const id = (activeId || localStorage.getItem("prepMateCurrentStudent") || "guest").trim().toLowerCase();
    return id || "guest";
}

function getAllResultHistoryMap() {
    try {
        return JSON.parse(localStorage.getItem(RESULT_HISTORY_STORAGE) || "{}");
    } catch {
        return {};
    }
}

function getStudentResultHistory() {
    const map = getAllResultHistoryMap();
    const key = getCurrentStudentHistoryKey();
    const list = map[key];
    return Array.isArray(list) ? list : [];
}

function saveResultToHistory({ language, correct, total, percent }) {
    const now = new Date();
    const entry = {
        id: now.getTime(),
        language: String(language || "General"),
        correct,
        total,
        percent,
        day: now.toLocaleDateString(undefined, { weekday: "long" }),
        date: now.toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" }),
        time: now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    };

    const map = getAllResultHistoryMap();
    const key = getCurrentStudentHistoryKey();
    const list = Array.isArray(map[key]) ? map[key] : [];
    list.push(entry);
    map[key] = list;
    localStorage.setItem(RESULT_HISTORY_STORAGE, JSON.stringify(map));
    return entry;
}

function clearResultHistory() {
    const map = getAllResultHistoryMap();
    const key = getCurrentStudentHistoryKey();
    if (!map[key] || map[key].length === 0) return;
    if (typeof confirm === "function" && !confirm("Clear all your mock test result history and graph data?")) {
        return;
    }
    delete map[key];
    localStorage.setItem(RESULT_HISTORY_STORAGE, JSON.stringify(map));
    renderDashboardHistory();
}

function renderPerformanceGraph(history) {
    const container = document.getElementById("performanceGraphContainer");
    if (!container) return;

    if (!history.length) {
        container.innerHTML = `<p class="empty-state">Complete a Mock Test to see your performance graph.</p>`;
        return;
    }

    // Show chronological order (oldest -> newest) so increases and decreases read left-to-right
    const pointsData = history.slice(-20);
    const width = Math.max(680, pointsData.length * 68);
    const height = 270;
    const padLeft = 50;
    const padRight = 32;
    const padTop = 34;
    const padBottom = 56;
    const chartW = width - padLeft - padRight;
    const chartH = height - padTop - padBottom;

    const getX = (idx) => {
        if (pointsData.length === 1) return padLeft + chartW / 2;
        return padLeft + (idx / (pointsData.length - 1)) * chartW;
    };
    const getY = (pct) => padTop + chartH - (Math.max(0, Math.min(100, pct)) / 100) * chartH;

    // Grid lines at 0%, 25%, 50%, 75%, 100%
    const gridLines = [0, 25, 50, 75, 100].map(pct => {
        const y = getY(pct);
        return `
            <line x1="${padLeft}" y1="${y}" x2="${width - padRight}" y2="${y}" stroke="#efe6f2" stroke-width="1" />
            <text x="${padLeft - 10}" y="${y + 4}" text-anchor="end" font-size="11" fill="#8b7a90">${pct}%</text>
        `;
    }).join("");

    const coords = pointsData.map((item, idx) => ({
        x: getX(idx),
        y: getY(item.percent),
        item,
        idx,
        attemptNum: history.length - pointsData.length + idx + 1
    }));

    // Build area path
    const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(" ");
    const areaPath = coords.length > 1
        ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(padTop + chartH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + chartH).toFixed(1)} Z`
        : "";

    // Color-coded segments between consecutive points (green when increasing/equal, red when decreasing)
    const segments = coords.slice(1).map((c, i) => {
        const prev = coords[i];
        const isUp = c.item.percent >= prev.item.percent;
        const color = isUp ? "#28a745" : "#dc3545";
        return `<line x1="${prev.x.toFixed(1)}" y1="${prev.y.toFixed(1)}" x2="${c.x.toFixed(1)}" y2="${c.y.toFixed(1)}" stroke="${color}" stroke-width="3" stroke-linecap="round" />`;
    }).join("");

    const pointsSvg = coords.map((c, i) => {
        const prev = i > 0 ? coords[i - 1] : null;
        const color = !prev
            ? "#795486"
            : c.item.percent >= prev.item.percent
                ? "#28a745"
                : "#dc3545";

        const scoreLabel = `${c.item.correct}/${c.item.total}`;
        const labelY = Math.max(16, c.y - 12);
        const tooltip = `Test #${c.attemptNum} • ${c.item.language}: ${c.item.correct}/${c.item.total} (${c.item.percent}%) on ${c.item.day}, ${c.item.date} at ${c.item.time}`;

        return `
            <g>
                <circle class="graph-point" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="6.5" fill="${color}" stroke="#ffffff" stroke-width="2.5">
                    <title>${escapeHtml(tooltip)}</title>
                </circle>
                <text x="${c.x.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#44304e">${scoreLabel}</text>
                <text x="${c.x.toFixed(1)}" y="${(height - 26).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#5c4962">#${c.attemptNum}</text>
                <text x="${c.x.toFixed(1)}" y="${(height - 11).toFixed(1)}" text-anchor="middle" font-size="10" fill="#8b7a90">${escapeHtml(c.item.language.slice(0, 10))}</text>
            </g>
        `;
    }).join("");

    container.innerHTML = `
        <svg class="performance-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Mock Test Performance Graph">
            <defs>
                <linearGradient id="perfAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#bd789d" stop-opacity="0.28" />
                    <stop offset="100%" stop-color="#795486" stop-opacity="0.02" />
                </linearGradient>
            </defs>
            ${gridLines}
            ${areaPath ? `<path d="${areaPath}" fill="url(#perfAreaGrad)" />` : ""}
            ${segments}
            ${pointsSvg}
        </svg>
    `;
}

function renderDashboardHistory() {
    const history = getStudentResultHistory();
    const statsEl = document.getElementById("historyStats");
    const listEl = document.getElementById("resultHistoryList");
    const clearBtn = document.getElementById("clearHistoryBtn");

    if (!statsEl || !listEl) return;

    if (clearBtn) {
        clearBtn.classList.toggle("hidden", history.length === 0);
    }

    if (!history.length) {
        statsEl.innerHTML = "";
        renderPerformanceGraph([]);
        listEl.innerHTML = `<p class="empty-state">No mock test results recorded yet. Take a test above to start tracking your progress!</p>`;
        renderResumeHistory();
        return;
    }

    const totalTests = history.length;
    const avgPercent = Math.round(history.reduce((sum, r) => sum + r.percent, 0) / totalTests);
    const best = history.reduce((top, r) => (r.percent > top.percent ? r : top), history[0]);
    const latest = history[history.length - 1];
    const previous = history.length > 1 ? history[history.length - 2] : null;

    let trendText = "First Test";
    let trendClass = "";
    if (previous) {
        const diff = latest.percent - previous.percent;
        if (diff > 0) {
            trendText = `+${diff}% ↑`;
            trendClass = "trend-up";
        } else if (diff < 0) {
            trendText = `${diff}% ↓`;
            trendClass = "trend-down";
        } else {
            trendText = "0% (Steady)";
        }
    }

    statsEl.innerHTML = `
        <div class="stat-card">
            <div class="stat-label">Tests Completed</div>
            <div class="stat-value">${totalTests}</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">Average Score</div>
            <div class="stat-value">${avgPercent}%</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">Best Score</div>
            <div class="stat-value">${best.correct}/${best.total} (${best.percent}%)</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">Latest Performance</div>
            <div class="stat-value ${trendClass}">${trendText}</div>
        </div>
    `;

    renderPerformanceGraph(history);

    // Show newest results at the top of the table
    const rowsHtml = [...history].reverse().map((item, revIdx) => {
        const chronologicalIdx = history.length - 1 - revIdx;
        const prevItem = chronologicalIdx > 0 ? history[chronologicalIdx - 1] : null;
        let trendBadge = `<span class="trend-pill flat">First</span>`;

        if (prevItem) {
            const diff = item.percent - prevItem.percent;
            if (diff > 0) {
                trendBadge = `<span class="trend-pill up">+${diff}% ↑</span>`;
            } else if (diff < 0) {
                trendBadge = `<span class="trend-pill down">${diff}% ↓</span>`;
            } else {
                trendBadge = `<span class="trend-pill flat">Same</span>`;
            }
        }

        return `
            <tr>
                <td>#${chronologicalIdx + 1}</td>
                <td><strong>${escapeHtml(item.language)}</strong></td>
                <td><span class="score-badge">${item.correct} / ${item.total} (${item.percent}%)</span></td>
                <td>${trendBadge}</td>
                <td>${escapeHtml(item.day)}</td>
                <td>${escapeHtml(item.date)}</td>
                <td>${escapeHtml(item.time)}</td>
            </tr>
        `;
    }).join("");

    listEl.innerHTML = `
        <table class="history-table">
            <thead>
                <tr>
                    <th>Test</th>
                    <th>Technology</th>
                    <th>Score</th>
                    <th>Trend</th>
                    <th>Day</th>
                    <th>Date</th>
                    <th>Time</th>
                </tr>
            </thead>
            <tbody>
                ${rowsHtml}
            </tbody>
        </table>
    `;
    renderResumeHistory();
}

// --- RESUME PDF & CAMERA AI CHECKER ---

const RESUME_HISTORY_STORAGE = "prepMateResumeHistory";
const RESUME_LAYOUT_OPTIONS = [
    { id: "split-info-qual", label: "Info Left • Qual Right" },
    { id: "left-photo-right-all", label: "Left Photo • Right All" },
    { id: "left-all-right-photo", label: "Left All • Right Photo" },
    { id: "split-left-info-right-top-photo", label: "Info Left • Top Photo + Edu" }
];
const RESUME_DESIGN_OPTIONS = [
    { id: "design-terracotta", label: "Terracotta" },
    { id: "design-navy", label: "Navy & Gold" },
    { id: "design-emerald", label: "Emerald" },
    { id: "design-plum", label: "Charcoal & Plum" }
];
const PHOTO_FIRST_LAYOUTS = new Set([
    "left-photo-right-all",
    "left-all-right-photo",
    "split-left-info-right-top-photo"
]);

let selectedResumePayload = null; // { file, fileName, sourceType, imageDataUrl, mimeType, plainText }
let builderPhotoDataUrl = "";
let lastGeneratedResumeText = "";
let lastGeneratedResumeData = null;

function getPerformanceRatingTier(score) {
    const n = Number(score) || 0;
    if (n > 90) return { label: "Excellent", cls: "excellent" };
    if (n > 70) return { label: "Very Good", cls: "very-good" };
    if (n > 65) return { label: "Good", cls: "good" };
    if (n > 40) return { label: "Poor", cls: "poor" };
    return { label: "Poor (Needs Improvement)", cls: "poor" };
}

function getAllResumeHistoryMap() {
    try {
        return JSON.parse(localStorage.getItem(RESUME_HISTORY_STORAGE) || "{}");
    } catch {
        return {};
    }
}

function getStudentResumeHistory() {
    const map = getAllResumeHistoryMap();
    const key = getCurrentStudentHistoryKey();
    return Array.isArray(map[key]) ? map[key] : [];
}

function saveResumeCheckHistory(record) {
    const map = getAllResumeHistoryMap();
    const key = getCurrentStudentHistoryKey();
    const list = Array.isArray(map[key]) ? map[key] : [];
    list.push(record);
    map[key] = list;
    localStorage.setItem(RESUME_HISTORY_STORAGE, JSON.stringify(map));
}

function renderResumeHistory() {
    const container = document.getElementById("resumeCheckHistory");
    if (!container) return;

    const list = getStudentResumeHistory();
    if (!list.length) {
        container.innerHTML = "";
        return;
    }

    const rows = [...list].reverse().map(item => `
        <tr>
            <td><strong>${escapeHtml(item.fileName)}</strong></td>
            <td>${escapeHtml(item.sourceType)}</td>
            <td><span class="score-badge">${item.resumeScore}%</span></td>
            <td>${item.testAvg !== null ? `${item.testAvg}%` : "No Test Yet"}</td>
            <td><span class="rating-badge ${escapeHtml(item.ratingCls)}">${item.overallScore}% • ${escapeHtml(item.ratingLabel)}</span></td>
            <td>${escapeHtml(item.day)}, ${escapeHtml(item.date)} ${escapeHtml(item.time)}</td>
        </tr>
    `).join("");

    container.innerHTML = `
        <div class="resume-history-list">
            <h4>Saved Resume Check History</h4>
            <div class="history-table-wrap">
                <table class="history-table">
                    <thead>
                        <tr>
                            <th>Resume File</th>
                            <th>Method</th>
                            <th>Resume Score</th>
                            <th>Test Avg</th>
                            <th>Final Rating</th>
                            <th>Checked On</th>
                        </tr>
                    </thead>
                    <tbody>${rows}</tbody>
                </table>
            </div>
        </div>
    `;
}

function showResumePreview({ fileName, statusText, imageDataUrl = null }) {
    const previewBox = document.getElementById("resumePreviewBox");
    const nameEl = document.getElementById("resumeFileName");
    const statusEl = document.getElementById("resumeFileStatus");
    const imgEl = document.getElementById("resumeImagePreview");

    if (nameEl) nameEl.textContent = fileName;
    if (statusEl) statusEl.textContent = statusText;
    if (imgEl) {
        if (imageDataUrl) {
            imgEl.src = imageDataUrl;
            imgEl.classList.remove("hidden");
        } else {
            imgEl.src = "";
            imgEl.classList.add("hidden");
        }
    }
    if (previewBox) previewBox.classList.remove("hidden");
}

function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(new Error("Could not read file."));
        reader.readAsDataURL(file);
    });
}

async function handleResumeFileSelected(inputEl) {
    const file = inputEl?.files?.[0];
    if (!file) return;

    const isImage = file.type.startsWith("image/");
    const sourceType = file.name.toLowerCase().endsWith(".pdf") ? "PDF Upload" : "File Upload";

    let imageDataUrl = null;
    if (isImage) {
        imageDataUrl = await readFileAsDataUrl(file);
    }

    selectedResumePayload = {
        file,
        fileName: file.name,
        sourceType,
        imageDataUrl,
        mimeType: file.type || (isImage ? "image/jpeg" : "application/pdf"),
        plainText: ""
    };

    showResumePreview({
        fileName: file.name,
        statusText: `${sourceType} • ${(file.size / 1024).toFixed(1)} KB — Ready for AI check`,
        imageDataUrl
    });
}

// --- GENERATE RESUME BUILDER (4 LAYOUTS, 4 DESIGNS, WITH OR WITHOUT PHOTO) ---

function getSelectedRadioValue(name, allowedOptions, fallback) {
    const val = document.querySelector(`input[name="${name}"]:checked`)?.value || fallback;
    return allowedOptions.some(opt => opt.id === val) ? val : fallback;
}

function setSelectedRadioValue(name, value) {
    const radio = document.querySelector(`input[name="${name}"][value="${value}"]`);
    if (radio) radio.checked = true;
}

function toggleResumeBuilder(forceState = null) {
    const panel = document.getElementById("resumeBuilderPanel");
    if (!panel) return;
    const willOpen = forceState !== null ? Boolean(forceState) : panel.classList.contains("hidden");
    panel.classList.toggle("hidden", !willOpen);

    if (willOpen && currentLoggedInStudent) {
        const nameEl = document.getElementById("rbName");
        const emailEl = document.getElementById("rbEmail");
        const phoneEl = document.getElementById("rbPhone");
        if (nameEl && !nameEl.value) nameEl.value = currentLoggedInStudent.name || "";
        if (emailEl && !emailEl.value) emailEl.value = currentLoggedInStudent.email || "";
        if (phoneEl && !phoneEl.value) phoneEl.value = currentLoggedInStudent.phone || "";
    }
}

function focusResumeBuilder() {
    toggleResumeBuilder(true);
    document.getElementById("resumeBuilderPanel")?.scrollIntoView({ behavior: "smooth" });
}

function onBuilderLayoutChange() {
    const layoutTheme = getSelectedRadioValue("rbLayoutTheme", RESUME_LAYOUT_OPTIONS, "split-info-qual");
    if (PHOTO_FIRST_LAYOUTS.has(layoutTheme)) {
        const currentPhotoMode = document.querySelector('input[name="rbPhotoMode"]:checked')?.value || "without";
        if (currentPhotoMode !== "with") {
            setSelectedRadioValue("rbPhotoMode", "with");
            toggleBuilderPhotoUpload();
        }
    }
    if (lastGeneratedResumeData) {
        lastGeneratedResumeData.layoutTheme = layoutTheme;
        renderGeneratedResumeSheet();
    }
}

function onBuilderDesignChange() {
    const designStyle = getSelectedRadioValue("rbDesignStyle", RESUME_DESIGN_OPTIONS, "design-terracotta");
    if (lastGeneratedResumeData) {
        lastGeneratedResumeData.designStyle = designStyle;
        renderGeneratedResumeSheet();
    }
}

function toggleBuilderPhotoUpload() {
    const selected = document.querySelector('input[name="rbPhotoMode"]:checked')?.value || "without";
    const wrap = document.getElementById("rbPhotoUploadWrap");
    if (wrap) {
        wrap.classList.toggle("hidden", selected !== "with");
    }
    if (lastGeneratedResumeData) {
        lastGeneratedResumeData.photoMode = selected;
        renderGeneratedResumeSheet();
    }
}

async function handleBuilderPhotoSelected(inputEl) {
    const file = inputEl?.files?.[0];
    if (!file) return;
    builderPhotoDataUrl = await readFileAsDataUrl(file);
    const thumb = document.getElementById("rbPhotoThumb");
    const nameEl = document.getElementById("rbPhotoFileName");
    if (thumb) {
        thumb.src = builderPhotoDataUrl;
        thumb.classList.remove("hidden");
    }
    if (nameEl) nameEl.textContent = file.name;

    if (lastGeneratedResumeData) {
        lastGeneratedResumeData.photoUrl = builderPhotoDataUrl;
        renderGeneratedResumeSheet();
    }
}

function getNameInitials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "CV";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function renderContactItemsHtml(data, wrapperClass = "rs-contact-list") {
    const items = [
        {
            value: data.email,
            icon: '<path d="M4 4h16v16H4z" fill="none"/><polyline points="22,6 12,13 2,6" fill="none"/><rect x="2" y="4" width="20" height="16" rx="2" fill="none"/>'
        },
        {
            value: data.phone,
            icon: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" fill="none"/>'
        },
        {
            value: data.address,
            icon: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z" fill="none"/><circle cx="12" cy="10" r="3" fill="none"/>'
        },
        {
            value: data.links,
            icon: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" fill="none"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" fill="none"/>'
        }
    ].filter(item => item.value);

    return `
        <div class="${wrapperClass}">
            ${items.map(item => `
                <div class="rs-contact-item">
                    <svg class="rs-contact-icon" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${item.icon}</svg>
                    <span>${escapeHtml(item.value)}</span>
                </div>
            `).join("")}
        </div>
    `;
}

function renderMainSection(title, contentHtml) {
    return `
        <section class="rs-section">
            <h4 class="rs-section-title">
                <span class="rs-section-marker" aria-hidden="true"></span>
                <span>${title}</span>
            </h4>
            ${contentHtml}
        </section>
    `;
}

function renderPhotoVisual(data, { allowMonogram = false } = {}) {
    const hasSafePhoto = data.photoMode === "with" && /^data:image\/[a-zA-Z0-9.+-]+/i.test(data.photoUrl || "");
    if (hasSafePhoto) {
        return `
            <div class="rs-photo-frame">
                <img src="${escapeHtml(data.photoUrl)}" alt="Profile Photo" class="rs-photo-img">
            </div>
        `;
    }
    if (!allowMonogram) return "";
    return `
        <div class="rs-monogram-crest">
            <span class="rs-monogram-initials">${escapeHtml(getNameInitials(data.name))}</span>
            <span class="rs-monogram-caption">Upload Photo</span>
        </div>
    `;
}

function buildResumeLayoutHtml(data) {
    const contactListHtml = renderContactItemsHtml(data, "rs-contact-list");
    const mainContactGridHtml = renderContactItemsHtml(data, "rs-main-contact-grid");
    const skillsChipsHtml = data.skills.length
        ? `<div class="rs-skill-list">${data.skills.map(s => `<span class="rs-skill-chip">${escapeHtml(s)}</span>`).join("")}</div>`
        : "";

    const sidebarIdentityHtml = `
        <div class="rs-sidebar-identity">
            <h2>${escapeHtml(data.name)}</h2>
            ${data.role ? `<span class="rs-role-pill">${escapeHtml(data.role)}</span>` : ""}
        </div>
    `;

    const sidebarContactBlock = `
        <div class="rs-side-block">
            <h4>Contact &amp; Address</h4>
            ${contactListHtml}
        </div>
    `;

    const sidebarSkillsBlock = skillsChipsHtml ? `
        <div class="rs-side-block">
            <h4>Core Skills</h4>
            ${skillsChipsHtml}
        </div>
    ` : "";

    const sidebarLanguagesBlock = data.languages ? `
        <div class="rs-side-block">
            <h4>Languages &amp; Details</h4>
            <p>${escapeHtml(data.languages)}</p>
        </div>
    ` : "";

    const summarySection = renderMainSection("Career Summary", `<p>${escapeHtml(data.summary)}</p>`);
    const educationSection = renderMainSection("Educational Qualification", `<p>${escapeHtml(data.qualification)}</p>`);
    const skillsSection = skillsChipsHtml ? renderMainSection("Technical &amp; Core Skills", skillsChipsHtml) : "";
    const experienceSection = data.experience ? renderMainSection("Projects &amp; Work Experience", `<p>${escapeHtml(data.experience)}</p>`) : "";
    const certificationsSection = data.certifications ? renderMainSection("Certifications &amp; Achievements", `<p>${escapeHtml(data.certifications)}</p>`) : "";
    const languagesSection = data.languages ? renderMainSection("Languages &amp; Personal Details", `<p>${escapeHtml(data.languages)}</p>`) : "";

    const fullHeaderHtml = `
        <header class="rs-full-header">
            <h2>${escapeHtml(data.name)}</h2>
            ${data.role ? `<div class="rs-full-role">${escapeHtml(data.role)}</div>` : ""}
            ${mainContactGridHtml}
        </header>
    `;

    const fullInfoMainHtml = `
        <div class="rs-main">
            ${fullHeaderHtml}
            ${summarySection}
            ${educationSection}
            ${skillsSection}
            ${experienceSection}
            ${certificationsSection}
            ${languagesSection}
        </div>
    `;

    const photoOnlyColumnHtml = `
        <aside class="rs-sidebar rs-photo-only-panel">
            <span class="rs-photo-only-decor" aria-hidden="true"></span>
            ${renderPhotoVisual(data, { allowMonogram: true })}
            <span class="rs-photo-only-decor" aria-hidden="true"></span>
        </aside>
    `;

    if (data.layoutTheme === "left-photo-right-all") {
        return `<div class="rs-grid">${photoOnlyColumnHtml}${fullInfoMainHtml}</div>`;
    }

    if (data.layoutTheme === "left-all-right-photo") {
        return `<div class="rs-grid">${fullInfoMainHtml}${photoOnlyColumnHtml}</div>`;
    }

    if (data.layoutTheme === "split-left-info-right-top-photo") {
        const upperPhoto = renderPhotoVisual(data, { allowMonogram: data.photoMode === "with" });
        return `
            <div class="rs-grid">
                <aside class="rs-sidebar">
                    ${sidebarIdentityHtml}
                    ${sidebarContactBlock}
                    ${sidebarSkillsBlock}
                    ${sidebarLanguagesBlock}
                </aside>
                <div class="rs-main">
                    <div class="rs-upper-band">
                        <div class="rs-upper-summary">${summarySection}</div>
                        ${upperPhoto ? `<div class="rs-upper-photo-box">${upperPhoto}</div>` : ""}
                    </div>
                    <div class="rs-lower-band">
                        ${educationSection}
                        ${experienceSection}
                        ${certificationsSection}
                    </div>
                </div>
            </div>
        `;
    }

    // Default: split-info-qual (Left Info & Address • Right Summary & Qualification)
    const sidebarPhoto = renderPhotoVisual(data, { allowMonogram: false });
    return `
        <div class="rs-grid">
            <aside class="rs-sidebar">
                ${sidebarPhoto ? `<div class="rs-sidebar-photo-wrap">${sidebarPhoto}</div>` : ""}
                ${sidebarIdentityHtml}
                ${sidebarContactBlock}
                ${sidebarSkillsBlock}
                ${sidebarLanguagesBlock}
            </aside>
            <div class="rs-main">
                ${summarySection}
                ${educationSection}
                ${experienceSection}
                ${certificationsSection}
            </div>
        </div>
    `;
}

function switchGeneratedResumeTheme({ layoutTheme = null, designStyle = null }) {
    if (!lastGeneratedResumeData) return;
    if (layoutTheme && RESUME_LAYOUT_OPTIONS.some(opt => opt.id === layoutTheme)) {
        lastGeneratedResumeData.layoutTheme = layoutTheme;
        setSelectedRadioValue("rbLayoutTheme", layoutTheme);
        if (PHOTO_FIRST_LAYOUTS.has(layoutTheme) && lastGeneratedResumeData.photoMode !== "with") {
            lastGeneratedResumeData.photoMode = "with";
            setSelectedRadioValue("rbPhotoMode", "with");
            const wrap = document.getElementById("rbPhotoUploadWrap");
            if (wrap) wrap.classList.remove("hidden");
        }
    }
    if (designStyle && RESUME_DESIGN_OPTIONS.some(opt => opt.id === designStyle)) {
        lastGeneratedResumeData.designStyle = designStyle;
        setSelectedRadioValue("rbDesignStyle", designStyle);
    }
    renderGeneratedResumeSheet();
}

function renderGeneratedResumeSheet() {
    const outputEl = document.getElementById("generatedResumeOutput");
    if (!outputEl || !lastGeneratedResumeData) return;

    const data = lastGeneratedResumeData;
    const layoutButtonsHtml = RESUME_LAYOUT_OPTIONS.map(opt => `
        <button type="button"
            class="live-pill-btn ${data.layoutTheme === opt.id ? "active" : ""}"
            onclick="switchGeneratedResumeTheme({ layoutTheme: '${opt.id}' })">${opt.label}</button>
    `).join("");

    const designButtonsHtml = RESUME_DESIGN_OPTIONS.map(opt => `
        <button type="button"
            class="live-pill-btn ${data.designStyle === opt.id ? "active" : ""}"
            onclick="switchGeneratedResumeTheme({ designStyle: '${opt.id}' })">${opt.label}</button>
    `).join("");

    outputEl.innerHTML = `
        <div class="generated-resume-wrap">
            <div class="generated-resume-toolbar">
                <h4>Your Generated Resume is Ready</h4>
                <div class="toolbar-actions">
                    <button type="button" class="secondary-btn small-btn" onclick="focusResumeBuilder()">Edit Details</button>
                    <button type="button" class="secondary-btn small-btn" onclick="printGeneratedResume()">Download / Print PDF</button>
                    <button type="button" class="main-btn small-btn" onclick="checkGeneratedResumeScore()">Check Score with AI</button>
                </div>
            </div>
            <div class="resume-live-customizer">
                <div class="live-switch-group">
                    <span class="live-switch-label">Layout:</span>
                    ${layoutButtonsHtml}
                </div>
                <div class="live-switch-group">
                    <span class="live-switch-label">Design:</span>
                    ${designButtonsHtml}
                </div>
            </div>
            <div class="generated-resume-sheet layout-${data.layoutTheme} ${data.designStyle}" id="generatedResumeSheet">
                ${buildResumeLayoutHtml(data)}
            </div>
        </div>
    `;
}

function generateResumePreview(event) {
    if (event) event.preventDefault();

    const name = document.getElementById("rbName").value.trim();
    const role = document.getElementById("rbRole").value.trim();
    const email = document.getElementById("rbEmail").value.trim();
    const phone = document.getElementById("rbPhone").value.trim();
    const address = document.getElementById("rbAddress").value.trim();
    const links = document.getElementById("rbLinks").value.trim();
    const summary = document.getElementById("rbSummary").value.trim();
    const qualification = document.getElementById("rbQualification").value.trim();
    const skillsRaw = document.getElementById("rbSkills").value.trim();
    const experience = document.getElementById("rbExperience").value.trim();
    const certifications = document.getElementById("rbCertifications").value.trim();
    const languages = document.getElementById("rbLanguages").value.trim();
    const photoMode = document.querySelector('input[name="rbPhotoMode"]:checked')?.value || "without";
    const layoutTheme = getSelectedRadioValue("rbLayoutTheme", RESUME_LAYOUT_OPTIONS, "split-info-qual");
    const designStyle = getSelectedRadioValue("rbDesignStyle", RESUME_DESIGN_OPTIONS, "design-terracotta");

    const skills = skillsRaw.split(",").map(s => s.trim()).filter(Boolean);

    lastGeneratedResumeText = [
        name,
        role,
        `Email: ${email} | Phone: ${phone}`,
        address ? `Address: ${address}` : "",
        links ? `Links: ${links}` : "",
        `Career Summary: ${summary}`,
        `Education: ${qualification}`,
        `Skills: ${skills.join(", ")}`,
        experience ? `Projects & Experience: ${experience}` : "",
        certifications ? `Certifications & Achievements: ${certifications}` : "",
        languages ? `Languages & Personal Details: ${languages}` : ""
    ].filter(Boolean).join("\n");

    lastGeneratedResumeData = {
        name,
        role,
        email,
        phone,
        address,
        links,
        summary,
        qualification,
        skills,
        experience,
        certifications,
        languages,
        photoMode,
        photoUrl: builderPhotoDataUrl,
        layoutTheme,
        designStyle
    };

    renderGeneratedResumeSheet();

    selectedResumePayload = {
        file: null,
        fileName: `${name || "Student"}-Generated-Resume`,
        sourceType: "Generated Resume",
        imageDataUrl: null,
        mimeType: "text/plain",
        plainText: lastGeneratedResumeText
    };

    document.getElementById("generatedResumeOutput")?.scrollIntoView({ behavior: "smooth" });
}

function checkGeneratedResumeScore() {
    if (!lastGeneratedResumeText) return;
    analyzeSelectedResume();
}

function printGeneratedResume() {
    const sheet = document.getElementById("generatedResumeSheet");
    const host = document.getElementById("printResumeHost");
    if (!sheet || !host) return;

    host.innerHTML = "";
    const clonedSheet = sheet.cloneNode(true);
    clonedSheet.removeAttribute("id");
    host.appendChild(clonedSheet);

    const cleanup = () => {
        document.body.classList.remove("printing-resume");
        host.innerHTML = "";
    };

    document.body.classList.add("printing-resume");
    window.addEventListener("afterprint", cleanup, { once: true });
    requestAnimationFrame(() => window.print());
}

async function extractTextAndImageFromResume(payload) {
    if (!payload) return { text: "", imageDataUrl: null, mimeType: "" };

    // 0. Generated resume plain text
    if (payload.plainText) {
        return {
            text: payload.plainText,
            imageDataUrl: null,
            mimeType: "text/plain"
        };
    }

    // 1. Uploaded image file
    if (payload.imageDataUrl) {
        return {
            text: "",
            imageDataUrl: payload.imageDataUrl,
            mimeType: payload.mimeType || "image/jpeg"
        };
    }

    const file = payload.file;
    if (!file) return { text: "", imageDataUrl: null, mimeType: "" };

    const lowerName = file.name.toLowerCase();

    // 2. Plain text / readable doc
    if (lowerName.endsWith(".txt") || file.type === "text/plain") {
        const text = await file.text();
        return { text, imageDataUrl: null, mimeType: "text/plain" };
    }

    // 3. PDF extraction using PDF.js (plus scanned-page image fallback if text is empty)
    if (lowerName.endsWith(".pdf") || file.type === "application/pdf") {
        const buffer = await file.arrayBuffer();
        if (typeof pdfjsLib !== "undefined") {
            try {
                pdfjsLib.GlobalWorkerOptions.workerSrc =
                    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
                const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
                const pagesText = [];
                for (let p = 1; p <= pdf.numPages; p++) {
                    const page = await pdf.getPage(p);
                    const tc = await page.getTextContent();
                    pagesText.push(tc.items.map(it => it.str).join(" "));
                }
                const combined = pagesText.join("\n").trim();
                if (combined.length >= 25) {
                    return { text: combined, imageDataUrl: null, mimeType: "application/pdf" };
                }

                // Scanned PDF with no selectable text -> render page 1 to JPEG for Gemini Vision
                const firstPage = await pdf.getPage(1);
                const viewport = firstPage.getViewport({ scale: 1.5 });
                const canvas = document.createElement("canvas");
                canvas.width = viewport.width;
                canvas.height = viewport.height;
                await firstPage.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
                return {
                    text: combined,
                    imageDataUrl: canvas.toDataURL("image/jpeg", 0.9),
                    mimeType: "image/jpeg"
                };
            } catch {
                // Fall through to basic raw text fallback
            }
        }

        // Offline fallback: extract readable ASCII strings if PDF.js is unavailable
        const raw = new TextDecoder("latin1").decode(buffer);
        const matches = raw.match(/[A-Za-z0-9@.,:+/()\-\s]{6,}/g) || [];
        return { text: matches.join(" ").slice(0, 8000), imageDataUrl: null, mimeType: "application/pdf" };
    }

    // 4. Generic fallback for .doc/.docx
    const fallbackText = await file.text().catch(() => "");
    return { text: fallbackText.replace(/[^\x20-\x7E\n]/g, " ").slice(0, 8000), imageDataUrl: null, mimeType: file.type };
}

function evaluateResumeOffline({ text, imageDataUrl, fileName }) {
    const clean = String(text || "").trim();
    const lower = clean.toLowerCase();

    if (!clean && imageDataUrl) {
        return {
            resumeScore: 72,
            summary: `Captured resume image "${fileName}" successfully. Upload a digital text PDF for instant keyword & bio-data section scoring.`,
            detectedSkills: ["Visual Resume Captured (Ready for Gemini Vision OCR)"],
            strengths: [
                "Resume photo captured clearly for review",
                "Ready for instant review"
            ],
            improvements: [
                "Upload a selectable-text PDF or enter your details in Generate Resume for full section scoring",
                "Or upload a digital text-based PDF for instant offline keyword & section scoring"
            ],
            engine: "Offline Camera Check"
        };
    }

    let score = 20;
    const strengths = [];
    const improvements = [];

    const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(clean);
    const hasPhone = /(\+?\d[\d\s\-()]{7,}\d)/.test(clean);
    if (hasEmail && hasPhone) {
        score += 14;
        strengths.push("Contact details (email & phone number) are clearly present.");
    } else {
        improvements.push("Include both a professional email address and contact number at the top.");
    }

    if (/(summary|objective|profile|about me)/.test(lower)) {
        score += 10;
        strengths.push("Includes a career summary/objective section.");
    } else {
        improvements.push("Add a concise 2–3 line Career Summary / Objective tailored to your target role.");
    }

    if (/(education|b\.tech|b\.e|bca|mca|b\.sc|m\.sc|diploma|degree|university|college|school|12th|10th)/.test(lower)) {
        score += 14;
        strengths.push("Education / academic qualification bio-data is documented.");
    } else {
        improvements.push("Add your Education / Degree, institution, and passing year.");
    }

    if (/(project|experience|internship|worked|developed|built|created|responsibilities)/.test(lower)) {
        score += 16;
        strengths.push("Mentions practical projects, internships, or work experience.");
    } else {
        improvements.push("Highlight 2–3 hands-on projects or internships with measurable outcomes.");
    }

    const skillKeywords = [
        "java", "python", "javascript", "react", "node", "html", "css", "sql", "dbms",
        "php", "laravel", "django", ".net", "c++", "typescript", "android", "ios", "swift",
        "kotlin", "tally", "gst", "busy", "excel", "photoshop", "illustrator", "premiere",
        "after effects", "figma", "seo", "digital marketing", "autocad", "blender", "vfx",
        "unity", "arduino", "power bi", "tableau", "git", "docker", "aws", "ai", "ml"
    ];
    const detectedSkills = skillKeywords.filter(k => lower.includes(k));
    if (detectedSkills.length >= 5) {
        score += 16;
        strengths.push(`Strong skill coverage detected (${detectedSkills.slice(0, 6).join(", ")}).`);
    } else if (detectedSkills.length >= 2) {
        score += 10;
        strengths.push(`Relevant skills detected (${detectedSkills.join(", ")}).`);
        improvements.push("List a few more role-specific tools, frameworks, or certifications.");
    } else {
        improvements.push("Add a dedicated Technical / Core Skills section with clear tool names.");
    }

    if (/(certification|certificate|award|achievement|github|linkedin|portfolio)/.test(lower)) {
        score += 10;
        strengths.push("Includes certifications, achievements, or portfolio/LinkedIn links.");
    } else {
        improvements.push("Include certifications, achievements, or GitHub/LinkedIn/portfolio links.");
    }

    const wordCount = clean.split(/\s+/).filter(Boolean).length;
    if (wordCount < 25) {
        score = Math.min(score, 45);
        improvements.push("Resume text appears very short—expand project details and key achievements.");
    }

    score = Math.max(15, Math.min(98, score));
    return {
        resumeScore: score,
        summary: `Evaluated ${wordCount} words across contact info, bio-data, skills, education, and project sections.`,
        detectedSkills: detectedSkills.length ? detectedSkills : ["General Bio-Data"],
        strengths: strengths.length ? strengths : ["Resume file uploaded and readable."],
        improvements: improvements.length ? improvements : ["Tailor bullet points with quantified impact (%, time saved) to push above 90%."],
        engine: "Built-in Bio-Data Analyzer"
    };
}

async function evaluateResumeWithGemini({ apiKey, text, imageDataUrl, mimeType, testAvg }) {
    const parts = [];
    const testContext = testAvg !== null
        ? `The student's current Mock Test average score is ${testAvg}%.`
        : "The student has not taken a Mock Test yet.";

    parts.push({
        text: `You are an expert HR recruiter & technical interviewer reviewing a student's resume / bio-data.
${testContext}
Analyze the whole resume carefully (contact info, career summary, education/bio-data, skills, projects/experience, clarity, and interview readiness).
Return ONLY valid JSON with:
- "resumeScore": integer 0 to 100 evaluating the resume/bio-data quality
- "summary": concise 2-sentence assessment
- "detectedSkills": array of up to 8 key skills/tools found
- "strengths": array of 2-4 specific strengths
- "improvements": array of 2-4 concrete improvements to make the resume stronger`
    });

    if (text && text.trim()) {
        parts.push({ text: `RESUME TEXT:\n${text.slice(0, 12000)}` });
    }
    if (imageDataUrl && imageDataUrl.includes(",")) {
        const base64Data = imageDataUrl.split(",")[1];
        parts.push({
            inlineData: {
                mimeType: mimeType || "image/jpeg",
                data: base64Data
            }
        });
    }

    const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
    let lastErr = null;
    for (const model of models) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
        try {
            const resp = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts }],
                    generationConfig: {
                        responseMimeType: "application/json",
                        temperature: 0.3
                    }
                })
            });
            if (!resp.ok) {
                const errText = await resp.text().catch(() => "");
                lastErr = new Error(`Gemini API ${resp.status}: ${errText.slice(0, 140)}`);
                if (resp.status === 404) continue;
                throw lastErr;
            }
            const data = await resp.json();
            const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
            const cleaned = raw.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
            const parsed = JSON.parse(cleaned);
            return {
                resumeScore: Math.max(0, Math.min(100, Math.round(Number(parsed.resumeScore) || 65))),
                summary: String(parsed.summary || "Resume analyzed by Gemini AI."),
                detectedSkills: Array.isArray(parsed.detectedSkills) ? parsed.detectedSkills.map(String) : [],
                strengths: Array.isArray(parsed.strengths) ? parsed.strengths.map(String) : [],
                improvements: Array.isArray(parsed.improvements) ? parsed.improvements.map(String) : [],
                engine: "Gemini AI"
            };
        } catch (err) {
            lastErr = err;
        }
    }
    throw lastErr || new Error("Gemini AI resume analysis failed.");
}

async function analyzeSelectedResume() {
    if (!selectedResumePayload) return;

    const btn = document.getElementById("analyzeResumeBtn");
    const loadingBar = document.getElementById("resumeLoadingBar");
    const loadingText = document.getElementById("resumeLoadingText");
    const progressFill = document.getElementById("resumeProgressFill");
    const resultEl = document.getElementById("resumeAnalysisResult");

    if (btn) btn.disabled = true;
    loadingBar.classList.remove("hidden");
    progressFill.style.width = "25%";
    loadingText.textContent = "Reading resume content...";

    try {
        const extracted = await extractTextAndImageFromResume(selectedResumePayload);
        progressFill.style.width = "55%";

        const testHistory = getStudentResultHistory();
        const testAvg = testHistory.length
            ? Math.round(testHistory.reduce((s, r) => s + r.percent, 0) / testHistory.length)
            : null;

        const evalResult = evalResult = evaluateResumeOffline({
                text: extracted.text,
                imageDataUrl: extracted.imageDataUrl,
                fileName: selectedResumePayload.fileName
            });

        progressFill.style.width = "100%";

        const overallScore = testAvg !== null
            ? Math.round(evalResult.resumeScore * 0.6 + testAvg * 0.4)
            : evalResult.resumeScore;

        const tier = getPerformanceRatingTier(overallScore);
        const now = new Date();
        saveResumeCheckHistory({
            fileName: selectedResumePayload.fileName,
            sourceType: selectedResumePayload.sourceType,
            resumeScore: evalResult.resumeScore,
            testAvg,
            overallScore,
            ratingLabel: tier.label,
            ratingCls: tier.cls,
            day: now.toLocaleDateString(undefined, { weekday: "long" }),
            date: now.toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" }),
            time: now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" })
        });

        const skillsHtml = evalResult.detectedSkills.length
            ? evalResult.detectedSkills.map(s => `<span class="topic-tag">${escapeHtml(s)}</span>`).join(" ")
            : `<span class="topic-tag">Bio-Data</span>`;

        resultEl.innerHTML = `
            <div class="resume-result-card">
                <div class="resume-score-row">
                    <div class="resume-score-main">
                        <span class="resume-score-number">${overallScore}%</span>
                        <span class="rating-badge ${tier.cls}">${escapeHtml(tier.label)}</span>
                    </div>
                    <div class="resume-sub-scores">
                        <span class="meta-badge">Resume Score: ${evalResult.resumeScore}%</span>
                        <span class="meta-badge">Test Result Avg: ${testAvg !== null ? testAvg + "%" : "Not Taken Yet"}</span>
                        <span class="meta-badge">${escapeHtml(evalResult.engine)}</span>
                    </div>
                </div>
                <p>${escapeHtml(evalResult.summary)}</p>
                <div style="margin-top:10px; display:flex; flex-wrap:wrap; gap:6px;">${skillsHtml}</div>
                <div class="resume-feedback-grid">
                    <div class="feedback-panel">
                        <h4>Strengths Found</h4>
                        <ul>${evalResult.strengths.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
                    </div>
                    <div class="feedback-panel">
                        <h4>Improvements to Reach 90%+</h4>
                        <ul>${evalResult.improvements.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
                    </div>
                </div>
            </div>
        `;

        renderResumeHistory();
    } finally {
        if (btn) btn.disabled = false;
        setTimeout(() => loadingBar.classList.add("hidden"), 350);
    }
}

// --- PURPLE THEME CUSTOM SELECTORS ---

const customSelectRegistry = new WeakMap();

function syncCustomSelect(selectEl) {
    if (!selectEl) return;
    const entry = customSelectRegistry.get(selectEl);
    if (!entry) return;

    const { labelEl, optionButtons } = entry;
    const selectedOpt = selectEl.options[selectEl.selectedIndex] || selectEl.options[0];
    if (selectedOpt) {
        labelEl.textContent = selectedOpt.textContent;
    }
    optionButtons.forEach((btn, idx) => {
        btn.classList.toggle("selected", idx === selectEl.selectedIndex);
    });
}

function closeAllCustomSelects(exceptWrapper = null) {
    document.querySelectorAll(".custom-select-wrapper.open, .lang-combo-wrapper.open").forEach(wrapper => {
        if (wrapper !== exceptWrapper) {
            wrapper.classList.remove("open");
            const trig = wrapper.querySelector(".custom-select-trigger");
            if (trig) trig.setAttribute("aria-expanded", "false");
        }
    });
}

function initPurpleLanguageCombo() {
    const wrapper = document.getElementById("langComboWrapper");
    const input = document.getElementById("customLanguageInput");
    const toggleBtn = document.getElementById("langComboToggle");
    const menu = document.getElementById("languageSuggestionMenu");
    if (!wrapper || !input || !toggleBtn || !menu || typeof document.createElement !== "function") return;

    const suggestions = [
        "Java",
        "Python",
        "JavaScript",
        "React",
        "Node.js",
        "HTML & CSS",
        "C / C++",
        "TypeScript",
        "SQL",
        "PHP & Laravel",
        "DSA",
        "AI & ML",
        "Cloud & DevOps",
        "Cyber Security",
        "Graphic Design",
        "Film & Video Editing",
        "UI/UX Design",
        "SEO & Digital Marketing",
        "Tally with GST",
        "Busy Accounting",
        "MS Office & Excel",
        "Django",
        ".NET",
        "DBMS",
        "Frontend Development",
        "Fullstack Development",
        "Website Design",
        "Android",
        "iOS",
        "Cordova",
        "Data Analytics",
        "2D-3D Gaming",
        "2D-3D Animation",
        "Visual Effects (VFX)",
        "AutoCAD Master",
        "Electronic Project",
        "Go",
        "C#",
        "System Design",
        "Spring Boot"
    ];

    const renderOptions = (filterText = "") => {
        const q = filterText.trim().toLowerCase();
        const currentVal = input.value.trim().toLowerCase();
        const matches = q
            ? suggestions.filter(item => item.toLowerCase().includes(q))
            : suggestions;

        const list = matches.length > 0 ? matches : suggestions;
        menu.innerHTML = "";

        list.forEach(lang => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "custom-select-option";
            if (lang.toLowerCase() === currentVal) {
                btn.classList.add("selected");
            }
            btn.setAttribute("role", "option");
            btn.textContent = lang;
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                input.value = lang;
                highlightSelectedTopic(lang);
                wrapper.classList.remove("open");
                input.focus();
            });
            menu.appendChild(btn);
        });
    };

    input.addEventListener("focus", () => {
        closeAllCustomSelects(wrapper);
        renderOptions("");
        wrapper.classList.add("open");
    });

    input.addEventListener("input", () => {
        renderOptions(input.value);
        wrapper.classList.add("open");
    });

    input.addEventListener("click", (e) => {
        e.stopPropagation();
        closeAllCustomSelects(wrapper);
        renderOptions("");
        wrapper.classList.add("open");
    });

    toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !wrapper.classList.contains("open");
        closeAllCustomSelects(wrapper);
        if (willOpen) {
            renderOptions("");
        }
        wrapper.classList.toggle("open", willOpen);
    });
}

function initPurpleSelects() {
    if (typeof document.createElement !== "function") return;

    document.querySelectorAll("select").forEach(selectEl => {
        if (customSelectRegistry.has(selectEl)) return;

        const wrapper = document.createElement("div");
        wrapper.className = "custom-select-wrapper";

        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "custom-select-trigger";
        trigger.setAttribute("aria-haspopup", "listbox");
        trigger.setAttribute("aria-expanded", "false");

        const labelEl = document.createElement("span");
        labelEl.className = "custom-select-label";

        const arrowEl = document.createElement("span");
        arrowEl.className = "custom-select-arrow";

        trigger.appendChild(labelEl);
        trigger.appendChild(arrowEl);

        const menu = document.createElement("div");
        menu.className = "custom-select-menu";
        menu.setAttribute("role", "listbox");

        const optionButtons = Array.from(selectEl.options).map((opt, idx) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "custom-select-option";
            btn.setAttribute("role", "option");
            btn.textContent = opt.textContent;

            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                selectEl.selectedIndex = idx;
                selectEl.dispatchEvent(new Event("change", { bubbles: true }));
                syncCustomSelect(selectEl);
                wrapper.classList.remove("open");
                trigger.setAttribute("aria-expanded", "false");
                trigger.focus();
            });

            menu.appendChild(btn);
            return btn;
        });

        trigger.addEventListener("click", (e) => {
            e.stopPropagation();
            const willOpen = !wrapper.classList.contains("open");
            closeAllCustomSelects(wrapper);
            wrapper.classList.toggle("open", willOpen);
            trigger.setAttribute("aria-expanded", String(willOpen));
        });

        selectEl.addEventListener("change", () => syncCustomSelect(selectEl));

        selectEl.parentNode.insertBefore(wrapper, selectEl);
        wrapper.appendChild(selectEl);
        wrapper.appendChild(trigger);
        wrapper.appendChild(menu);
        selectEl.classList.add("sr-only-select");
        selectEl.tabIndex = -1;

        customSelectRegistry.set(selectEl, { wrapper, trigger, labelEl, optionButtons });
        syncCustomSelect(selectEl);
    });

    if (!globalThis.__purpleSelectListenersAttached) {
        globalThis.__purpleSelectListenersAttached = true;
        document.addEventListener("click", () => closeAllCustomSelects());
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeAllCustomSelects();
        });
    }
}

initPurpleSelects();
initPurpleLanguageCombo();
checkLogin();
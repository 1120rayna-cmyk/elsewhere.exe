
// ===================================
// ELSEWHERE.EXE — DESKTOP SYSTEM
// ===================================


// ===================================
// APPLICATION CONTENT
// ===================================

const applications = {

    "mail-icon": {
        title: "cosmic.mail",
        content: `
            <div class="mail-app">
                <h2>♡ cosmic.mail</h2>
                <p>your little corner of the universe.</p>

                <div class="mail-inbox">
                    <p>INBOX — 03 messages</p>

                    <button class="mail-message" data-mail-open="1">
                        <span>✦</span> a message from the cosmos <3
                        <small>the universe</small>
                    </button>

                    <button class="mail-message" data-mail-open="2">
                        <span>✧</span> have you left something behind?
                        <small>somewhere.exe</small>
                    </button>

                    <button class="mail-message" data-mail-open="3">
                        <span>♡</span> welcome, traveller.
                        <small>unknown.sender</small>
                    </button>
                </div>

                <p class="mail-footer">
                    ✧ connected to another dimension ✧
                </p>
            </div>
        `
    },

    "notes-icon": {
        title: "my desktop",
        content: `
            <div class="diary-app">

                <div class="diary-heading">
                    <h2>♡ my little diary</h2>
                    <p>your thoughts live here safely <3</p>
                    <div class="diary-date-chip">
                        ✧ <span class="diary-current-date"></span>
                    </div>
                </div>

                <div id="diary-auth">
                    <h3>✧ a private little universe</h3>
                    <p id="diary-auth-message">
                        Create a password to protect your diary.
                    </p>

                    <input
                        type="password"
                        id="diary-password"
                        placeholder="enter your password..."
                        autocomplete="new-password"
                    >

                    <input
                        type="password"
                        id="diary-confirm-password"
                        placeholder="confirm your password..."
                        autocomplete="new-password"
                    >

                    <button id="diary-unlock">
                        unlock my diary ♡
                    </button>

                    <p id="diary-auth-status"></p>
                </div>

                <div id="diary-main" hidden>

                    <div class="diary-layout">

                        <aside class="diary-sidebar">

                            <div class="diary-sidebar-heading">
                                <span>MY ENTRIES</span>
                                <button id="new-diary-note">＋</button>
                            </div>

                            <div id="diary-note-list"></div>

                        </aside>

                        <main class="diary-editor">

                            <div id="diary-welcome">
                                <h3>✧ a space of your own</h3>
                                <p>choose a note or create a new one.</p>
                            </div>

                            <div id="diary-note-editor" hidden>

                                <input
                                    type="text"
                                    id="diary-note-title"
                                    placeholder="give your note a title..."
                                    maxlength="80"
                                >

                                <p id="diary-last-edited"></p>

                                <textarea
                                    id="diary-note-body"
                                    placeholder="start writing your thoughts..."
                                ></textarea>

                                <p id="diary-save-status">♡ saved</p>

                                <button id="delete-diary-note">
                                    delete note ♡
                                </button>

                            </div>

                        </main>

                    </div>

                    <button id="diary-lock">
                        🔒 lock diary
                    </button>

                </div>

                <p class="diary-footer">
                    ✧ a little universe of your own ✧
                </p>

            </div>
        `
    },

    "files-icon": {
        title: "hidden files",
        content: `
            <h2>✧ hidden files</h2>
            <button class="secret-button">open secret file :3</button>
        `
    },

    "about-icon": {
        title: "about.exe",
        content: `
            <h2>💿 about elsewhere.exe</h2>
            <p>by raynawayna ♡</p>
        `
    }

};


// ===================================
// APPLICATION WINDOW SYSTEM
// ===================================


function openApplication(iconId) {

    const app = applications[iconId];

    if (!app) return;

    const existing = document.querySelector(
        `[data-app="${iconId}"]`
    );

    if (existing) {
        existing.style.zIndex = Date.now();
        return;
    }

    const desktop = document.querySelector(".desktop");

    if (!desktop) return;

    const windowElement = document.createElement("section");

    windowElement.className = "app-window";
    windowElement.dataset.app = iconId;

    windowElement.innerHTML = `
        <div class="window-title">
            <span>✧ ${app.title}</span>
            <button class="close-window">×</button>
        </div>

        <div class="app-content">
            ${app.content}
        </div>
    `;

    desktop.appendChild(windowElement);

    // DIARY DATE DISPLAY
    const diaryDate = windowElement.querySelector(
        ".diary-current-date"
    );

    if (diaryDate) {
        diaryDate.textContent = new Date().toLocaleDateString(
            "en-IN",
            {
                weekday: "short",
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );
    }

    // SECRET FILE BUTTON
    windowElement.querySelector(".secret-button")
        ?.addEventListener("click", () => {

            // Prevent duplicate popups
            if (windowElement.querySelector(".secret-popup")) return;

            const secret = document.createElement("div");

            secret.className = "secret-popup";

            secret.innerHTML = `
                <div class="secret-card">

                    <div class="secret-star">✧</div>

                    <h3>you found me.</h3>

                    <p>
                        not everything lost wants to be found!
                        <br><br>
                        try again later <3
                    </p>

                    <button class="close-secret">
                        close this little secret ♡
                    </button>

                </div>
            `;

            windowElement.appendChild(secret);

            secret.querySelector(".close-secret")
                .addEventListener("click", () => {
                    secret.remove();
                });

        });

    // CLOSE WINDOW BUTTON
    windowElement.querySelector(".close-window")
        .addEventListener("click", () => {

            if (iconId === "notes-icon") {
                lockDiary(windowElement);
            }

            windowElement.remove();

        });

    windowElement.style.zIndex = Date.now();

}


// ===================================
// CONNECT DESKTOP ICONS
// ===================================

Object.keys(applications).forEach(iconId => {

    const icon = document.getElementById(iconId);

    if (icon) {
        icon.addEventListener("click", () => {
            openApplication(iconId);
        });
    }

});



// ===================================
// TASKBAR CLOCK
// ===================================

function updateClock() {

    const clock = document.getElementById("clock");

    if (!clock) return;

    clock.textContent = new Date().toLocaleTimeString(
        "en-IN",
        {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }
    );

}

updateClock();
setInterval(updateClock, 1000);


// ===================================
// DRAGGABLE APPLICATION WINDOWS
// ===================================

document.addEventListener("pointerdown", event => {

    const titleBar = event.target.closest(
        ".app-window .window-title"
    );

    if (!titleBar || event.target.closest("button")) return;

    const appWindow = titleBar.closest(".app-window");

    appWindow.style.zIndex = Date.now();

    const rect = appWindow.getBoundingClientRect();

    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;

    function moveWindow(e) {
        appWindow.style.left = `${e.clientX - offsetX}px`;
        appWindow.style.top = `${e.clientY - offsetY}px`;
    }

    function stopDragging() {
        document.removeEventListener("pointermove", moveWindow);
        document.removeEventListener("pointerup", stopDragging);
    }

    document.addEventListener("pointermove", moveWindow);
    document.addEventListener("pointerup", stopDragging);

});


// ===================================
// START MENU FUNCTIONALITY
// ===================================

const startButton = document.getElementById("start-button");
const startMenu = document.getElementById("start-menu");

if (startButton && startMenu) {

    startButton.addEventListener("click", () => {
        startMenu.classList.toggle("active");
    });

    document.querySelectorAll("[data-open]").forEach(button => {

        button.addEventListener("click", () => {

            openApplication(button.dataset.open);
            startMenu.classList.remove("active");

        });

    });

    document.addEventListener("click", event => {

        if (!event.target.closest(".start-container")) {
            startMenu.classList.remove("active");
        }

    });

}


// ===================================
// COSMIC.MAIL — MESSAGES
// ===================================

const cosmicMessages = {

    "1": {
        sender: "the universe",
        subject: "a message from the cosmos <3",
        time: "01:11 AM",
        body: `
time for new beginnings, adventures, and perspectives not considered before!
perfect time to trust in yourself, take that risk. manifest your result, take the leap of faith.
everything is meant for you, and everything is meant to be yours if you want it.

— the universe ♡
        `
    },

    "2": {
        sender: "somewhere.exe",
        subject: "have you left something behind?",
        time: "11:11 PM",
        body: `
what goes around, must always come around.
redirect your energy to what belongs to you, manifest it right, nurture your future.
you'll find what has been missing very soon ✧
        `
    },

    "3": {
        sender: "unknown.sender",
        subject: "welcome, traveller.",
        time: "just now",
        body: `
take a breath, let yourself be here, be present.
this has been a harsh journey, but you pushed through.
despite the obstacles, you made it. it is now time to rest for however much you like.

welcome home. ♡
        `
    }

};


document.addEventListener("click", event => {

    const messageButton = event.target.closest("[data-mail-open]");

    if (messageButton) {

        const message = cosmicMessages[messageButton.dataset.mailOpen];
        const mailContent = messageButton.closest(".app-content");

        if (!message || !mailContent) return;

        mailContent.innerHTML = `
            <div class="mail-reading">

                <button class="mail-back">
                    ← back to inbox
                </button>

                <h2>${message.subject}</h2>

                <p>FROM: ${message.sender}</p>
                <p>TIME: ${message.time}</p>

                <hr>

                <p class="mail-body">
                    ${message.body.trim().replace(/\n/g, "<br>")}
                </p>

                <p>♡ cosmic.mail</p>

            </div>
        `;

        return;
    }

    if (event.target.closest(".mail-back")) {

        const mailContent = event.target.closest(".app-content");

        if (mailContent) {
            mailContent.innerHTML = applications["mail-icon"].content;
        }

    }

});


// ===================================
// PRIVATE DIARY — ENCRYPTION SYSTEM
// ===================================

const DIARY_STORAGE_KEY = "elsewhere_private_diary_v1";

let diaryKey = null;
let diaryNotes = [];
let selectedDiaryNote = null;
let diarySaveTimer = null;


// Escape user-written text before displaying it as HTML

function escapeDiaryHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);

}


// Derive an encryption key from the password

async function createDiaryKey(password, salt) {

    const encoder = new TextEncoder();

    const passwordMaterial = await crypto.subtle.importKey(
        "raw",
        encoder.encode(password),
        "PBKDF2",
        false,
        ["deriveKey"]
    );

    return crypto.subtle.deriveKey(
        {
            name: "PBKDF2",
            salt: salt,
            iterations: 250000,
            hash: "SHA-256"
        },
        passwordMaterial,
        {
            name: "AES-GCM",
            length: 256
        },
        false,
        ["encrypt", "decrypt"]
    );

}


// Encrypt and save diary data

async function saveDiary() {

    if (!diaryKey) return;

    const status = document.getElementById("diary-save-status");

    try {

        if (status) status.textContent = "saving...";

        const encoder = new TextEncoder();

        const iv = crypto.getRandomValues(new Uint8Array(12));

        const encrypted = await crypto.subtle.encrypt(
            {
                name: "AES-GCM",
                iv: iv
            },
            diaryKey,
            encoder.encode(JSON.stringify(diaryNotes))
        );

        const data = {
            iv: Array.from(iv),
            encrypted: Array.from(new Uint8Array(encrypted))
        };

        localStorage.setItem(
            DIARY_STORAGE_KEY,
            JSON.stringify(data)
        );

        if (status) status.textContent = "♡ saved securely";

    } catch (error) {

        console.error("Diary save error:", error);

        if (status) status.textContent = "could not save :(";

    }

}


// Decrypt saved diary data

async function loadDiary(key, storedData) {

    const decoder = new TextDecoder();

    const decrypted = await crypto.subtle.decrypt(
        {
            name: "AES-GCM",
            iv: new Uint8Array(storedData.iv)
        },
        key,
        new Uint8Array(storedData.encrypted)
    );

    return JSON.parse(decoder.decode(decrypted));

}


// ===================================
// DIARY — AUTHENTICATION SCREEN
// ===================================

function showDiaryAuth(windowElement) {

    const auth = windowElement.querySelector("#diary-auth");
    const main = windowElement.querySelector("#diary-main");

    if (!auth || !main) return;

    auth.hidden = false;
    main.hidden = true;

    const stored = localStorage.getItem(DIARY_STORAGE_KEY);

    const message = windowElement.querySelector(
        "#diary-auth-message"
    );

    const confirm = windowElement.querySelector(
        "#diary-confirm-password"
    );

    const button = windowElement.querySelector("#diary-unlock");

    if (stored) {

        message.textContent = "Your diary is locked. Enter your password.";
        confirm.hidden = true;
        button.textContent = "unlock my diary ♡";

    } else {

        message.textContent = "Create a password to protect your diary.";
        confirm.hidden = false;
        button.textContent = "create my diary ♡";

    }

    windowElement.querySelector("#diary-password").value = "";
    confirm.value = "";

}


// ===================================
// DIARY — CREATE / UNLOCK
// ===================================

async function authenticateDiary(windowElement) {

    if (!window.crypto || !window.crypto.subtle) {

        alert("Diary encryption needs HTTPS or localhost. Please open the site using Live Server.");
        return;

    }

    const passwordInput = windowElement.querySelector(
        "#diary-password"
    );

    const confirmInput = windowElement.querySelector(
        "#diary-confirm-password"
    );

    const status = windowElement.querySelector(
        "#diary-auth-status"
    );

    const password = passwordInput.value;
    const stored = localStorage.getItem(DIARY_STORAGE_KEY);

    if (password.length < 8) {

        status.textContent = "Please use at least 8 characters.";
        return;

    }

    status.textContent = "please wait...";

    try {

        if (!stored) {

            if (password !== confirmInput.value) {

                status.textContent = "The passwords don't match!";
                return;

            }

            const salt = crypto.getRandomValues(
                new Uint8Array(16)
            );

            diaryKey = await createDiaryKey(password, salt);

            diaryNotes = [];

            const encrypted = await crypto.subtle.encrypt(
                {
                    name: "AES-GCM",
                    iv: crypto.getRandomValues(new Uint8Array(12))
                },
                diaryKey,
                new TextEncoder().encode("[]")
            );

            const iv = crypto.getRandomValues(new Uint8Array(12));

            // Save the initial encrypted empty diary with its salt.
            const initialEncrypted = await crypto.subtle.encrypt(
                {
                    name: "AES-GCM",
                    iv: iv
                },
                diaryKey,
                new TextEncoder().encode("[]")
            );

            localStorage.setItem(
                DIARY_STORAGE_KEY,
                JSON.stringify({
                    salt: Array.from(salt),
                    iv: Array.from(iv),
                    encrypted: Array.from(new Uint8Array(initialEncrypted))
                })
            );

        } else {

            const data = JSON.parse(stored);

            diaryKey = await createDiaryKey(
                password,
                new Uint8Array(data.salt)
            );

            diaryNotes = await loadDiary(diaryKey, data);

        }

        passwordInput.value = "";
        confirmInput.value = "";

        showDiaryMain(windowElement);

    } catch (error) {

        console.error("Diary authentication error:", error);

        diaryKey = null;
        diaryNotes = [];

        status.textContent = "Incorrect password or damaged diary. Try again.";

    }

}


// ===================================
// DIARY — ENCRYPTION STORAGE FORMAT
// ===================================

// Save using the existing salt so the same password
// can unlock the diary in future sessions.

async function saveEncryptedDiary() {

    if (!diaryKey) return;

    const status = document.getElementById("diary-save-status");

    try {

        if (status) status.textContent = "saving...";

        const existing = JSON.parse(
            localStorage.getItem(DIARY_STORAGE_KEY)
        );

        const iv = crypto.getRandomValues(new Uint8Array(12));

        const encrypted = await crypto.subtle.encrypt(
            {
                name: "AES-GCM",
                iv: iv
            },
            diaryKey,
            new TextEncoder().encode(JSON.stringify(diaryNotes))
        );

        localStorage.setItem(
            DIARY_STORAGE_KEY,
            JSON.stringify({
                salt: existing.salt,
                iv: Array.from(iv),
                encrypted: Array.from(new Uint8Array(encrypted))
            })
        );

        if (status) status.textContent = "♡ saved securely";

    } catch (error) {

        console.error(error);

        if (status) status.textContent = "save failed :(";

    }

}


// ===================================
// DIARY — MAIN VIEW
// ===================================

function showDiaryMain(windowElement) {

    windowElement.querySelector("#diary-auth").hidden = true;
    windowElement.querySelector("#diary-main").hidden = false;

    selectedDiaryNote = null;

    renderDiaryList(windowElement);

    windowElement.querySelector("#diary-welcome").hidden = false;
    windowElement.querySelector("#diary-note-editor").hidden = true;

}


// ===================================
// DIARY — NOTE LIST
// ===================================

function renderDiaryList(windowElement) {

    const list = windowElement.querySelector("#diary-note-list");

    if (!diaryNotes.length) {

        list.innerHTML = `
            <p class="diary-empty">no entries yet ♡</p>
        `;

        return;

    }

    const sortedNotes = [...diaryNotes].sort(
        (a, b) => b.editedAt - a.editedAt
    );

    list.innerHTML = sortedNotes.map(note => `

        <button
            class="diary-note-item ${note.id === selectedDiaryNote ? "selected" : ""}"
            data-diary-select="${escapeDiaryHTML(note.id)}"
        >

            <strong>${escapeDiaryHTML(note.title || "untitled note")}</strong>

            <small>${new Date(note.editedAt).toLocaleString()}</small>

        </button>

    `).join("");

}


// ===================================
// DIARY — SELECT NOTE
// ===================================

function selectDiaryNote(windowElement, noteId) {

    const note = diaryNotes.find(item => item.id === noteId);

    if (!note) return;

    selectedDiaryNote = noteId;

    windowElement.querySelector("#diary-welcome").hidden = true;

    const editor = windowElement.querySelector(
        "#diary-note-editor"
    );

    editor.hidden = false;

    windowElement.querySelector("#diary-note-title").value = note.title;

    windowElement.querySelector("#diary-note-body").value = note.body;

    windowElement.querySelector("#diary-last-edited").textContent =
        "LAST EDITED: " + new Date(note.editedAt).toLocaleString();

    renderDiaryList(windowElement);

}


// ===================================
// DIARY — CREATE NOTE
// ===================================

function createDiaryNote(windowElement) {

    const note = {
        id: crypto.randomUUID(),
        title: "",
        body: "",
        editedAt: Date.now()
    };

    diaryNotes.unshift(note);

    selectDiaryNote(windowElement, note.id);

    saveEncryptedDiary();

    windowElement.querySelector("#diary-note-title").focus();

}


// ===================================
// DIARY — EDIT NOTE
// ===================================

function editDiaryNote(windowElement) {

    const note = diaryNotes.find(
        item => item.id === selectedDiaryNote
    );

    if (!note) return;

    note.title = windowElement.querySelector(
        "#diary-note-title"
    ).value;

    note.body = windowElement.querySelector(
        "#diary-note-body"
    ).value;

    note.editedAt = Date.now();

    windowElement.querySelector("#diary-last-edited").textContent =
        "LAST EDITED: " + new Date(note.editedAt).toLocaleString();

    renderDiaryList(windowElement);

    const status = windowElement.querySelector("#diary-save-status");

    if (status) status.textContent = "saving...";

    clearTimeout(diarySaveTimer);

    diarySaveTimer = setTimeout(() => {
        saveEncryptedDiary();
    }, 500);

}


// ===================================
// DIARY — DELETE NOTE
// ===================================


function deleteDiaryNote(windowElement) {

    if (!selectedDiaryNote) return;

    // Prevent multiple popups
    if (windowElement.querySelector(".diary-delete-popup")) return;

    const popup = document.createElement("div");

    popup.className = "diary-delete-popup";

    popup.innerHTML = `
        <div class="diary-delete-card">

            <div class="diary-delete-star">✧</div>

            <h3>let this memory go?</h3>

            <div class="diary-delete-actions">

                <button class="diary-keep-button">
                    keep this memory ♡
                </button>

                <button class="diary-confirm-delete">
                    let it go ✧
                </button>

            </div>

        </div>
    `;

    windowElement.appendChild(popup);

    // Keep the note
    popup.querySelector(".diary-keep-button")
        .addEventListener("click", () => {
            popup.remove();
        });

    // Actually delete the note
    popup.querySelector(".diary-confirm-delete")
        .addEventListener("click", () => {

            diaryNotes = diaryNotes.filter(
                note => note.id !== selectedDiaryNote
            );

            selectedDiaryNote = null;

            windowElement.querySelector(
                "#diary-note-editor"
            ).hidden = true;

            windowElement.querySelector(
                "#diary-welcome"
            ).hidden = false;

            renderDiaryList(windowElement);

            popup.remove();

            saveEncryptedDiary();

        });

}



// ===================================
// DIARY — LOCK
// ===================================

function lockDiary(windowElement) {

    clearTimeout(diarySaveTimer);

    if (diaryKey) {
        saveEncryptedDiary();
    }

    diaryKey = null;
    diaryNotes = [];
    selectedDiaryNote = null;

    showDiaryAuth(windowElement);

}


// ===================================
// DIARY — BUTTONS AND INPUTS
// ===================================

document.addEventListener("click", event => {

    const diaryWindow = event.target.closest(
        '[data-app="notes-icon"]'
    );

    if (!diaryWindow) return;

    if (event.target.closest("#diary-unlock")) {

        authenticateDiary(diaryWindow);
        return;

    }

    if (event.target.closest("#new-diary-note")) {

        createDiaryNote(diaryWindow);
        return;

    }

    if (event.target.closest("#delete-diary-note")) {

        deleteDiaryNote(diaryWindow);
        return;

    }

    if (event.target.closest("#diary-lock")) {

        lockDiary(diaryWindow);
        return;

    }

    const selected = event.target.closest("[data-diary-select]");

    if (selected) {

        selectDiaryNote(
            diaryWindow,
            selected.dataset.diarySelect
        );

    }

});


// Save changes as the user types.

document.addEventListener("input", event => {

    const diaryWindow = event.target.closest(
        '[data-app="notes-icon"]'
    );

    if (!diaryWindow || !diaryKey) return;

    if (
        event.target.id === "diary-note-title" ||
        event.target.id === "diary-note-body"
    ) {

        editDiaryNote(diaryWindow);

    }

});


// ===================================
// INITIALISE DIARY WINDOWS
// ===================================

const originalOpenApplication = openApplication;

openApplication = function(iconId) {

    originalOpenApplication(iconId);

    if (iconId === "notes-icon") {

        const windowElement = document.querySelector(
            '[data-app="notes-icon"]'
        );

        if (windowElement) {
            showDiaryAuth(windowElement);
        }

    }

};

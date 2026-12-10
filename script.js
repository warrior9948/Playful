
/* ==========================================
   THE BEGINNING OF US ♡
   Main JavaScript
========================================== */

/* ==========================================
   1. EASY CUSTOMIZATION
========================================== */

const CONFIG = {
    personName: "Her Name",

    question: "Will you be my girlfriend? 🥺💗",

    letter: `Thank you for making this little moment so special.
I don't know how to explain how happy your YES made me.
I hope we create countless beautiful memories,
share endless laughter, support each other,
and make even the smallest moments special.
Thank you for being you.
Here's to a beautiful new chapter! 💗`,

    signature: "— From me, with a smile ♡",

    compliments: [
        "Your smile makes everything brighter. 🌷",
        "You make ordinary moments magical. ✨",
        "Your kindness is something special. 💗",
        "Never stop being your wonderful self. 🌸",
        "You deserve all the happiness in the world. 🦋"
    ],

    memories: [
        "A little moment worth remembering. ♡",
        "Here's to countless future memories. 🌷",
        "May every day bring you a reason to smile. ✨",
        "Some people make life a little more beautiful. 💗",
        "This is just the beginning of our story. 🥹"
    ],

    giftMessage:
        "A little gift for someone who deserves countless reasons to smile. 🎀",

    backgroundMusicUrl: ""
};


/* ==========================================
   2. ELEMENT SELECTOR
========================================== */

const $ = id => document.getElementById(id);

const screens = document.querySelectorAll(".screen");

function showScreen(id) {

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    $(id).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* ==========================================
   3. NOTIFICATION
========================================== */

function toast(message) {

    const element = $("toast");

    element.textContent = message;

    element.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        element.classList.remove("show");
    }, 2800);
}


/* ==========================================
   4. FLOATING PARTICLES
========================================== */

function particle(
    symbol,
    parent = document.body,
    x = Math.random() * 100,
    y = 100
) {

    const element = document.createElement("span");

    element.className = "particle";

    element.textContent = symbol;

    element.style.left = `${x}%`;
    element.style.top = `${y}%`;

    element.style.fontSize =
        `${12 + Math.random() * 22}px`;

    element.style.animationDuration =
        `${5 + Math.random() * 6}s`;

    parent.appendChild(element);

    setTimeout(() => {
        element.remove();
    }, 12000);
}


/* Ambient animation */

const ambientSymbols = [
    "♡",
    "💗",
    "✧",
    "🌸",
    "🦋",
    "✨"
];

setInterval(() => {

    particle(
        ambientSymbols[
            Math.floor(Math.random() * ambientSymbols.length)
        ],
        $("ambient-particles")
    );

}, 600);


/* ==========================================
   5. SOUND SYSTEM
========================================== */

let soundEnabled = false;

let audioContext = null;

let musicAudio = null;


function playTone(
    frequency = 660,
    duration = 0.15,
    type = "sine",
    volume = 0.035
) {

    if (!soundEnabled) return;

    try {

        audioContext ||= new (
            window.AudioContext ||
            window.webkitAudioContext
        )();

        const oscillator =
            audioContext.createOscillator();

        const gain =
            audioContext.createGain();

        oscillator.type = type;

        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(
            volume,
            audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + duration
        );

        oscillator.connect(gain);

        gain.connect(audioContext.destination);

        oscillator.start();

        oscillator.stop(
            audioContext.currentTime + duration
        );

    } catch (error) {

        console.log("Audio unavailable:", error);

    }
}


function happySound() {

    [523, 659, 784, 1046].forEach(
        (frequency, index) => {

            setTimeout(() => {

                playTone(
                    frequency,
                    0.25,
                    "sine",
                    0.045
                );

            }, index * 130);

        }
    );

}


$("soundToggle").addEventListener("click", async () => {

    soundEnabled = !soundEnabled;

    $("soundToggle").textContent =
        soundEnabled
            ? "♫ Sound: On"
            : "♪ Sound: Off";

    if (soundEnabled) {

        if (audioContext?.state === "suspended") {
            await audioContext.resume();
        }

        playTone(660);

        if (CONFIG.backgroundMusicUrl) {

            if (!musicAudio) {

                musicAudio = new Audio(
                    CONFIG.backgroundMusicUrl
                );

                musicAudio.loop = true;

                musicAudio.volume = 0.18;

            }

            musicAudio.play().catch(() => {
                toast("Tap the sound button to enable music.");
            });

        }

    } else {

        if (musicAudio) {
            musicAudio.pause();
        }

    }

});


/* ==========================================
   6. PERSONALIZATION
========================================== */

$("questionText").textContent = CONFIG.question;

$("signature").textContent = CONFIG.signature;

if (CONFIG.personName.trim()) {

    document.title =
        `The Beginning of Us - ${CONFIG.personName} ♡`;

    $("questionSubtext").textContent =
        `${CONFIG.personName}, whatever your answer, thank you for hearing me out.`;

}


/* ==========================================
   7. OPENING ENVELOPE
========================================== */

$("openQuestion").addEventListener("click", () => {

    $("introEnvelope").classList.add("opened");

    playTone(740, 0.2);

    setTimeout(() => {

        showScreen("questionScreen");

    }, 450);

});


/* ==========================================
   8. FUNNY NO BUTTON
========================================== */

const noMessages = [

    "Are you sure? 🥺",

    "Think again! 💗",

    "That wasn't the answer I was hoping for! 😂",

    "Give me another chance? 🥹",

    "My little heart is waiting...",

    "Pretty please? 🌷",

    "You're making this difficult! 😂",

    "A little plot twist, perhaps? ✨",

    "Take your time! 💗"

];

let noClicks = 0;


$("noButton").addEventListener("click", () => {

    const button = $("noButton");

    const message =
        noMessages[noClicks % noMessages.length];

    $("reaction").textContent = message;

    noClicks++;

    const scale = Math.max(
        0.65,
        1 - noClicks * 0.045
    );

    button.style.transform =
        `scale(${scale}) translate(
            ${Math.random() * 12 - 6}px,
            ${Math.random() * 8 - 4}px
        )`;

    playTone(
        420 + noClicks * 35,
        0.12,
        "triangle"
    );

});


/* ==========================================
   9. YES CELEBRATION
========================================== */

$("yesButton").addEventListener("click", () => {

    showScreen("celebrationScreen");

    happySound();

    const celebration =
        $("celebration-particles");

    const symbols = [
        "💗",
        "💕",
        "💖",
        "🌸",
        "✨",
        "🎀",
        "🦋"
    ];

    for (let i = 0; i < 120; i++) {

        setTimeout(() => {

            particle(
                symbols[
                    Math.floor(Math.random() * symbols.length)
                ],
                celebration,
                Math.random() * 100,
                50 + Math.random() * 50
            );

        }, i * 20);

    }

});


/* ==========================================
   10. ANIMATED THANK YOU LETTER
========================================== */

$("readLetter").addEventListener("click", () => {

    showScreen("letterScreen");

    const target = $("typedLetter");

    target.textContent = "";

    let index = 0;

    const text = CONFIG.letter;

    clearInterval(window.typingTimer);

    window.typingTimer = setInterval(() => {

        target.textContent += text[index] || "";

        index++;

        if (index >= text.length) {

            clearInterval(window.typingTimer);

        }

    }, 30);


    for (let i = 0; i < 20; i++) {

        setTimeout(() => {
            particle("💗");
        }, i * 150);

    }

});


/* ==========================================
   11. SURPRISE SECTION
========================================== */

$("showSurprises").addEventListener("click", () => {

    showScreen("surprisesScreen");

});


/* ==========================================
   12. MEMORY JAR
========================================== */

let memoryIndex = 0;

$("jarCard").addEventListener("click", () => {

    const memory =
        CONFIG.memories[
            memoryIndex % CONFIG.memories.length
        ];

    memoryIndex++;

    $("surpriseResult").textContent =
        `💌 A little note: "${memory}"`;

    playTone(660, 0.18);

    particle("💗");

});


/* ==========================================
   13. REASONS TO SMILE
========================================== */

$("reasonsCard").addEventListener("click", () => {

    const area = $("flipArea");

    area.hidden = false;

    area.innerHTML = "";

    $("surpriseResult").textContent =
        "Tap each card to discover a little compliment! 🌸";


    CONFIG.compliments.forEach((compliment, index) => {

        const card =
            document.createElement("button");

        card.className = "flip-card";

        card.type = "button";

        card.textContent =
            `Tap to reveal ${index + 1} ✿`;


        card.addEventListener("click", () => {

            card.textContent = compliment;

            card.style.transform =
                "rotateY(360deg)";

            playTone(
                700 + index * 50,
                0.15
            );

        });


        area.appendChild(card);

    });

});


/* ==========================================
   14. VIRTUAL HUG
========================================== */

$("hugCard").addEventListener("click", () => {

    $("surpriseResult").textContent =
        "Sending you the biggest virtual hug! 🤗💗";


    for (let i = 0; i < 45; i++) {

        setTimeout(() => {

            particle("💗");

        }, i * 35);

    }

    happySound();

});


/* ==========================================
   15. OUR LITTLE UNIVERSE
========================================== */

$("universeCard").addEventListener("click", () => {

    const modal = $("universeModal");

    modal.classList.add("open");

    modal.setAttribute("aria-hidden", "false");

    const stars = $("universeStars");

    stars.innerHTML = "";


    for (let i = 0; i < 55; i++) {

        const star =
            document.createElement("span");

        star.className = "star";

        star.textContent =
            Math.random() > 0.5 ? "✦" : "·";

        star.style.left =
            `${Math.random() * 100}%`;

        star.style.top =
            `${Math.random() * 100}%`;

        star.style.fontSize =
            `${8 + Math.random() * 18}px`;

        star.style.animationDelay =
            `${Math.random() * 2}s`;

        stars.appendChild(star);

    }

});


function closeUniverse() {

    $("universeModal").classList.remove("open");

    $("universeModal").setAttribute(
        "aria-hidden",
        "true"
    );

}


$("closeUniverse").addEventListener(
    "click",
    closeUniverse
);


$("universeModal").addEventListener(
    "click",
    event => {

        if (event.target === $("universeModal")) {

            closeUniverse();

        }

    }
);


/* ==========================================
   16. ONE MORE SURPRISE
========================================== */

$("giftCard").addEventListener("click", () => {

    $("surpriseResult").textContent =
        `🎁 ${CONFIG.giftMessage}`;

    playTone(880, 0.25);

    for (let i = 0; i < 15; i++) {

        setTimeout(() => {
            particle("✨");
        }, i * 100);

    }

});


/* ==========================================
   17. KEYBOARD ACCESSIBILITY
========================================== */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeUniverse();

    }

});


/* ==========================================
   END OF SCRIPT
   The Beginning of Us ♡
========================================== */

console.log(
    "The Beginning of Us ♡ is ready!"
);

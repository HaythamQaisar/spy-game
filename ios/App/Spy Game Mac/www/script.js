const startButton = document.getElementById("start-button");

const startScreen = document.querySelector(".game-container");
const setupScreen = document.getElementById("setup-screen");

const playerCountInput = document.getElementById("player-count");
const playerCountButton = document.getElementById("player-count-button");

const playersScreen = document.getElementById("players-screen");
const playerInputs = document.getElementById("player-inputs");
const playersContinueButton = document.getElementById("players-continue-button");

const spyScreen = document.getElementById("spy-screen");

const spyCountInput = document.getElementById("spy-count");

function restrictToPositiveInteger(input) {

    input.addEventListener("input", function () {

        let value = input.value.replace(/\D/g, "");

        value = value.replace(/^0+/, "");

        input.value = value;

    });

}

restrictToPositiveInteger(playerCountInput);
restrictToPositiveInteger(spyCountInput);

const spyLimitText = document.getElementById("spy-limit");

const spyContinueButton = document.getElementById("spy-continue-button");

const wordPackScreen = document.getElementById("word-pack-screen");

const wordPackButtons = document.querySelectorAll(".word-pack-button");

const wordPackContinueButton = document.getElementById("word-pack-continue-button");

const customPackButton = document.getElementById("custom-pack-button");

const customPackScreen = document.getElementById("custom-pack-screen");

const wordPackRound =
    document.getElementById("word-pack-round");

const roundReadyNumber =
    document.getElementById("round-ready-number");

const customPackNameInput =
    document.getElementById("custom-pack-name");

const customPackWordsInput =
    document.getElementById("custom-pack-words");

const customPackBackButton =
    document.getElementById("custom-pack-back-button");

const customPackSaveButton =
    document.getElementById("custom-pack-save-button");

const customPackList =
    document.getElementById("custom-pack-list");

const customPackEmojiPicker =
    document.getElementById("custom-pack-emoji-picker");

const roundScreen =
    document.getElementById("round-screen");

const roundInfo =
    document.getElementById("round-info");

const startRoundButton =
    document.getElementById("start-round-button");

const roleScreen =
    document.getElementById("role-screen");

const roleRoundBadge =
    document.getElementById("role-round-badge");

const roleTitle =
    document.getElementById("role-title");

const roleMessage =
    document.getElementById("role-message");

const roleButton =
    document.getElementById("role-button");

const recapScreen =
    document.getElementById("recap-screen");

const spiesRecap =
    document.getElementById("spies-recap");

const normalRecap =
    document.getElementById("normal-recap");

const wordRecap =
    document.getElementById("word-recap");

const playAgainButton =
    document.getElementById("play-again-button");

const soundToggle = document.getElementById("sound-toggle");

const volumeControl = document.querySelector(".volume-control");

const volumeToggle = document.getElementById("volume-toggle");

const volumeSlider = document.getElementById("volume-slider");

let masterVolume = 1;

let soundEnabled = true;

const volumeValue = document.getElementById("volume-value");

const wordPacks = {

    fruits: [
        "apple",
        "banana",
        "orange",
        "mango"
    ],

    animals: [
        "lion",
        "tiger",
        "elephant",
        "giraffe"
    ]

};

let selectedPack = null;

const customPackEmojis = {};

let selectedCustomPackEmoji = "📦";

let players = [];

let spiesAssigned = [];

let spiesCount = 0;

let chosenWord = null;

let currentPlayerIndex = 0;

let roundNumber = 1;

function switchScreen(currentScreen, nextScreen) {

    currentScreen.classList.add("screen-exiting");

    function handleExit(event) {

        if (event.target !== currentScreen ||
            event.animationName !== "screenExit") {
            return;
        }

        currentScreen.removeEventListener("animationend", handleExit);

        currentScreen.style.display = "none";
        currentScreen.classList.remove("screen-exiting");

        nextScreen.style.display = "block";
        nextScreen.classList.add("screen-entering");

        function handleEnter(event) {

            if (event.target !== nextScreen ||
                event.animationName !== "screenEnter") {
                return;
            }

            nextScreen.removeEventListener("animationend", handleEnter);

            nextScreen.classList.remove("screen-entering");

        }

        nextScreen.addEventListener("animationend", handleEnter);

    }

    currentScreen.addEventListener("animationend", handleExit);

}

startButton.addEventListener("click", function () {

    switchScreen(startScreen, setupScreen);

});



playerCountButton.addEventListener("click", function () {

    const playerCountValue = playerCountInput.value.trim();

    if (!/^[1-9]\d*$/.test(playerCountValue)) {

        alert("Please enter a valid positive whole number!");

        return;
    }

    const playerCount = Number(playerCountValue);

    if (!Number.isSafeInteger(playerCount) || playerCount < 3) {

        alert("You need at least 3 players!");

        return;
    }

    playerInputs.innerHTML = "";

    for (let i = 1; i <= playerCount; i++) {

        const playerContainer = document.createElement("div");

        playerContainer.classList.add("player-input");

        const label = document.createElement("label");

        label.textContent = "Player " + i;

        const input = document.createElement("input");

        input.type = "text";

        input.placeholder = "Enter player name";

        input.classList.add("player-name");

        playerContainer.appendChild(label);

        playerContainer.appendChild(input);

        playerInputs.appendChild(playerContainer);
    }

    switchScreen(setupScreen, playersScreen);

});


playersContinueButton.addEventListener("click", function () {

    const nameInputs = document.querySelectorAll(".player-name");

    players = [];

    for (let input of nameInputs) {

        const name = input.value.trim();

        if (name === "") {
            alert("Please enter a name for every player.");
            return;
        }

        players.push(name);
    }

    console.log(players);

    switchScreen(playersScreen, spyScreen);

    spyLimitText.textContent =
        "You have " + players.length + " players.";

});

spyContinueButton.addEventListener("click", function () {

    const spyCountValue = spyCountInput.value.trim();

    if (!/^[1-9]\d*$/.test(spyCountValue)) {

        alert("Please enter a valid positive whole number!");

        return;
    }

    const newSpiesCount = Number(spyCountValue);

    if (!Number.isSafeInteger(newSpiesCount)) {

        alert("Please enter a smaller number of spies.");

        return;
    }

    if (newSpiesCount < 1) {

        alert("You need at least 1 spy.");

        return;
    }

    const playerCount = players.length;

    if (newSpiesCount >= playerCount / 2) {

        alert(
            "Too many spies! Spies must be fewer than the normal players."
        );

        return;
    }

    spiesCount = newSpiesCount;

    console.log("Number of spies:", spiesCount);

    displayCustomPacks();

    switchScreen(spyScreen, wordPackScreen);

});

wordPackButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        wordPackButtons.forEach(function (otherButton) {
            otherButton.classList.remove("selected");
        });

        button.classList.add("selected");

        selectedPack = button.dataset.pack;

        console.log("Selected pack:", selectedPack);

    });

});

wordPackContinueButton.addEventListener("click", function () {

    if (selectedPack === null) {

        alert("Please choose a word pack.");

        return;
    }

    console.log("Final selected pack:", selectedPack);

    chosenWord = chooseRandomWord();

    console.log("Chosen word:", chosenWord);

    spiesAssigned = assignSpies();

    console.log("Spies assigned:", spiesAssigned);

    roundReadyNumber.textContent =
        "ROUND " + roundNumber;

    switchScreen(wordPackScreen, roundScreen);

    roundInfo.textContent =
        players.length + " players • " +
        spiesCount + " spy" +
        (spiesCount === 1 ? "" : "ies");

});

startRoundButton.addEventListener("click", function () {

    currentPlayerIndex = 0;

    showPassDeviceScreen();

});

customPackButton.addEventListener("click", function () {

    switchScreen(wordPackScreen, customPackScreen);

});

customPackEmojiPicker.addEventListener("click", function (event) {

    const emojiButton = event.target.closest(".emoji-option");

    if (!emojiButton) {
        return;
    }

    customPackEmojiPicker
        .querySelectorAll(".emoji-option")
        .forEach(function (button) {

            button.classList.remove("selected");

        });

    emojiButton.classList.add("selected");

    selectedCustomPackEmoji = emojiButton.dataset.emoji;

});

customPackBackButton.addEventListener("click", function () {

    switchScreen(customPackScreen, wordPackScreen);

});

customPackSaveButton.addEventListener("click", function () {

    const packName = customPackNameInput.value.trim();

    const wordsText = customPackWordsInput.value.trim();

    if (packName === "") {

        alert("Please enter a name for your pack.");

        return;
    }

    if (wordsText === "") {

        alert("Please enter at least one word.");

        return;
    }

    const words = wordsText
        .split(",")
        .map(function (word) {
            return word.trim();
        })
        .filter(function (word) {
            return word !== "";
        });

    if (words.length === 0) {

        alert("Please enter at least one valid word.");

        return;
    }

    wordPacks[packName] = words;

    customPackEmojis[packName] = selectedCustomPackEmoji;

    displayCustomPacks();

    console.log("Custom pack created:", wordPacks[packName]);

    alert(
        "Pack '" + packName + "' created with " +
        words.length + " words!"
    );

});

function displayCustomPacks() {

    customPackList.innerHTML = "";

    for (const packName in wordPacks) {

        if (packName === "fruits" || packName === "animals") {
            continue;
        }

        const button = document.createElement("button");

        button.classList.add("word-pack-button");

        button.dataset.pack = packName;

        const packEmoji = customPackEmojis[packName] || "📦";

        button.innerHTML = `
            ${packEmoji}
            <span>${packName.toUpperCase()}</span>
        `;

        button.addEventListener("click", function () {

            wordPackButtons.forEach(function (otherButton) {
                otherButton.classList.remove("selected");
            });

            document.querySelectorAll(".word-pack-button")
                .forEach(function (otherButton) {
                    otherButton.classList.remove("selected");
                });

            button.classList.add("selected");

            selectedPack = packName;

            console.log("Selected pack:", selectedPack);

        });

        customPackList.appendChild(button);
    }
}

function chooseRandomWord() {

    const words = wordPacks[selectedPack];

    const randomIndex = Math.floor(Math.random() * words.length);

    return words[randomIndex];

}

function assignSpies() {

    spiesAssigned = [];

    const availablePlayers = [...players];

    for (let i = 0; i < spiesCount; i++) {

        const randomIndex =
            Math.floor(Math.random() * availablePlayers.length);

        const selectedPlayer =
            availablePlayers[randomIndex];

        spiesAssigned.push(selectedPlayer);

        availablePlayers.splice(randomIndex, 1);
    }

    return spiesAssigned;
}

function showPassDeviceScreen() {

    console.log("Showing pass screen for:", players[currentPlayerIndex]);

    const playerName = players[currentPlayerIndex];

    playPassSound();

    roleRoundBadge.textContent =
        "ROUND " + roundNumber;

    roleButton.textContent =
        "I'M READY";

    // First player: transition from round screen
    if (currentPlayerIndex === 0) {

        roleTitle.style.color = "";

        roleTitle.textContent =
            "PASS THE DEVICE";

        roleMessage.textContent =
            "Hand the device to\n\n" +
            playerName +
            "\n\n" +
            "Make sure nobody else is looking.";

        switchScreen(roundScreen, roleScreen);

    } else {

        // Fade out the previous player's message
        roleScreen.classList.add("screen-exiting");

        setTimeout(function () {

            roleScreen.classList.remove("screen-exiting");

            // Update the message after fading out
            roleTitle.style.color = "";

            roleTitle.textContent =
                "PASS THE DEVICE";

            roleMessage.textContent =
                "Hand the device to\n\n" +
                playerName +
                "\n\n" +
                "Make sure nobody else is looking.";

            // Fade in the new message
            roleScreen.classList.add("role-screen-entering");

            setTimeout(function () {
                roleScreen.classList.remove("role-screen-entering");
            }, 650);

        }, 300);

    }

}


function showPlayerRole() {

    const playerName =
        players[currentPlayerIndex];

    const isSpy =
        spiesAssigned.includes(playerName);

    roleScreen.classList.add("screen-exiting");

    setTimeout(function () {

        roleScreen.classList.remove("screen-exiting");

        roleTitle.textContent = playerName;

        if (isSpy) {

            playSpyRevealSound();

            roleTitle.textContent = playerName;
            roleTitle.style.color = "#f87171";

            roleMessage.textContent =
                "🕵️\n\n" +
                "YOU ARE THE SPY\n\n" +
                "You don't know the secret word.";

        } else {

            playNormalRevealSound();

            roleTitle.textContent = playerName;
            roleTitle.style.color = "#4ade80";

            roleMessage.textContent =
                "🔐\n\n" +
                "YOUR SECRET WORD\n\n" +
                chosenWord.toUpperCase();

        }

        roleButton.textContent = "PASS DEVICE";

        roleScreen.classList.add("role-reveal-entering");

        setTimeout(function () {
            roleScreen.classList.remove("role-reveal-entering");
        }, 750);

    }, 300);

}



// This listener must be OUTSIDE showPlayerRole()
roleButton.addEventListener("click", function () {

    if (roleButton.textContent === "I'M READY") {

        showPlayerRole();

    } else {

        nextPlayer();

    }

});

function nextPlayer() {

    console.log("Current player index BEFORE increment:", currentPlayerIndex);
    console.log("Total players:", players.length);
    console.log("Players:", players);

    currentPlayerIndex++;

    console.log("Current player index AFTER increment:", currentPlayerIndex);

    if (currentPlayerIndex >= players.length) {

        showRecap();

        return;
    }

    showPassDeviceScreen();

}

function showRecap() {

    playRoundCompleteSound();

    switchScreen(roleScreen, recapScreen);

    spiesRecap.innerHTML = "";

    normalRecap.innerHTML = "";

    wordRecap.innerHTML = "";

    const spiesTitle =
        document.createElement("h3");

    spiesTitle.textContent = "🕵️ SPIES";

    spiesRecap.appendChild(spiesTitle);


    spiesAssigned.forEach(function (spy) {

        const player = document.createElement("p");

        player.textContent = spy;

        spiesRecap.appendChild(player);

    });


    const normalTitle =
        document.createElement("h3");

    normalTitle.textContent = "🟢 NORMAL PLAYERS";

    normalRecap.appendChild(normalTitle);


    players.forEach(function (player) {

        if (!spiesAssigned.includes(player)) {

            const playerElement =
                document.createElement("p");

            playerElement.textContent = player;

            normalRecap.appendChild(playerElement);

        }

    });


    wordRecap.textContent =
        "The word was: " + chosenWord;

}

playAgainButton.addEventListener("click", function () {

    playAgainSound();

    roundNumber++;

    switchScreen(recapScreen, wordPackScreen);

    selectedPack = null;

    currentPlayerIndex = 0;

    spiesAssigned = [];

    wordPackRound.textContent =
        "ROUND " + roundNumber;

});

function playSound(frequency, duration, type = "sine", volume = 0.08) {

    if (!soundEnabled) return;

    const audioContext = new AudioContext();

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gainNode.gain.setValueAtTime(
        volume * masterVolume,
        audioContext.currentTime
    );

    gainNode.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
    );

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);

    oscillator.onended = function () {
        audioContext.close();
    };
}

function playButtonSound() {
    playSound(800, 0.06, "sine", 0.04);
}

function playStartSound() {
    playSound(523, 0.12, "sine", 0.06);
    setTimeout(() => playSound(659, 0.15, "sine", 0.06), 120);
    setTimeout(() => playSound(784, 0.2, "sine", 0.06), 250);
}

function playPassSound() {
    playSound(500, 0.18, "triangle", 0.04);
}

function playNormalRevealSound() {
    playSound(523, 0.15, "sine", 0.06);
    setTimeout(() => playSound(659, 0.15, "sine", 0.06), 150);
    setTimeout(() => playSound(784, 0.25, "sine", 0.06), 300);
}

function playSpyRevealSound() {
    playSound(392, 0.2, "triangle", 0.06);
    setTimeout(() => playSound(349, 0.2, "triangle", 0.06), 200);
    setTimeout(() => playSound(294, 0.35, "triangle", 0.06), 400);
}

function playRoundCompleteSound() {
    playSound(523, 0.12, "sine", 0.06);
    setTimeout(() => playSound(659, 0.12, "sine", 0.06), 130);
    setTimeout(() => playSound(784, 0.12, "sine", 0.06), 260);
    setTimeout(() => playSound(1047, 0.35, "sine", 0.06), 390);
}

function playAgainSound() {
    playSound(659, 0.12, "sine", 0.05);
    setTimeout(() => playSound(784, 0.12, "sine", 0.05), 140);
    setTimeout(() => playSound(880, 0.25, "sine", 0.05), 280);
}

soundToggle.addEventListener("click", function () {

    soundEnabled = !soundEnabled;

    if (soundEnabled) {

        soundToggle.textContent = "🔊 SOUND ON";

    } else {

        soundToggle.textContent = "🔇 SOUND OFF";

    }

});

volumeToggle.addEventListener("click", function () {

    volumeControl.classList.toggle("hidden");

});

volumeSlider.addEventListener("input", function () {

    masterVolume = volumeSlider.value / 100;
    volumeValue.textContent = volumeSlider.value + "%";

});

startButton.addEventListener("click", function () {
    playStartSound();
});

// Register the service worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(registration => {
                console.log("Service Worker registered:", registration.scope);
            })
            .catch(error => {
                console.error("Service Worker registration failed:", error);
            });
    });
}
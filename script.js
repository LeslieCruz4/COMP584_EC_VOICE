
/*
 * COMP 584 - Extra Credit: AccessVoice
 * Leslie Cruz
 *
 * Overall approach:
 * Use the annyang.js library to recognize spoken commands
 * and connect them to JavaScript functions that modify
 * webpage accessibility settings. Manual buttons provide
 * an alternative when voice recognition is unavailable.
 */

// Reference the status and transcript elements.
const status = document.getElementById("status");
const transcript = document.getElementById("transcript");

// Store the current root font size.
let fontSize = 16;

// Display feedback after a command is performed.
function showStatus(message) {
    status.textContent = message;
}

// Increase text size up to 32 pixels.
function increaseText() {
    if (fontSize < 32) {
        fontSize += 2;
        document.documentElement.style.fontSize = fontSize + "px";
    }

    showStatus("Text size: " + fontSize + "px");
}

// Decrease text size without going below 16 pixels.
function decreaseText() {
    if (fontSize > 16) {
        fontSize -= 2;
        document.documentElement.style.fontSize = fontSize + "px";
    }

    showStatus("Text size: " + fontSize + "px");
}

// Activate dark mode by changing the body's CSS class.
function darkMode() {
    document.body.classList.remove("high-contrast");
    document.body.classList.add("dark-mode");
    showStatus("Dark mode activated");
}

// Remove alternative themes to restore light mode.
function lightMode() {
    document.body.classList.remove("dark-mode", "high-contrast");
    showStatus("Light mode activated");
}

// Activate the high-contrast color theme.
function highContrast() {
    document.body.classList.remove("dark-mode");
    document.body.classList.add("high-contrast");
    showStatus("High contrast activated");
}

// Scroll the webpage downward.
function scrollDown() {
    window.scrollBy(0, 400);
    showStatus("Scrolling down");
}

// Scroll the webpage upward.
function scrollUp() {
    window.scrollBy(0, -400);
    showStatus("Scrolling up");
}

// Restore the default theme, font size, and scroll position.
function resetSettings() {
    fontSize = 16;
    document.documentElement.style.fontSize = "16px";

    document.body.classList.remove("dark-mode", "high-contrast");

    window.scrollTo(0, 0);
    showStatus("Settings restored");
}

// Stop speech recognition using annyang's abort method.
function stopListening() {
    if (window.annyang) {
        annyang.abort();
        showStatus("Microphone stopped");
    }
}

// Connect manual buttons to the accessibility functions.
document.getElementById("increase-btn")
    .addEventListener("click", increaseText);

document.getElementById("decrease-btn")
    .addEventListener("click", decreaseText);

document.getElementById("dark-btn")
    .addEventListener("click", darkMode);

document.getElementById("light-btn")
    .addEventListener("click", lightMode);

document.getElementById("contrast-btn")
    .addEventListener("click", highContrast);

document.getElementById("reset-btn")
    .addEventListener("click", resetSettings);

document.getElementById("down-btn")
    .addEventListener("click", scrollDown);

document.getElementById("up-btn")
    .addEventListener("click", scrollUp);

// Check whether annyang speech recognition is supported.
if (window.annyang) {

    // Map spoken phrases to their corresponding functions.
    const commands = {
        "increase text": increaseText,
        "decrease text": decreaseText,
        "dark mode": darkMode,
        "light mode": lightMode,
        "high contrast": highContrast,
        "scroll down": scrollDown,
        "scroll up": scrollUp,
        "reset settings": resetSettings,
        "stop listening": stopListening
    };

    // Register the command object with the external library.
    annyang.addCommands(commands);

    // Configure speech recognition for American English.
    annyang.setLanguage("en-US");

    // Display feedback when recognition begins.
    annyang.addCallback("start", function() {
        showStatus("Listening... Speak a command.");
    });

    // Display the recognized phrase when a command matches.
    annyang.addCallback("resultMatch", function(userSaid) {
        transcript.textContent = "You said: " + userSaid;
    });

    // Provide feedback when a spoken phrase is not recognized.
    annyang.addCallback("resultNoMatch", function(phrases) {
        transcript.textContent = "You said: " + phrases[0];
        showStatus("Command not recognized. Please try again.");
    });

    // Handle genuine recognition errors while ignoring intentional stops.
    annyang.addCallback("error", function(event) {
        if (event.error === "aborted") {
            showStatus("Microphone stopped");
            return;
        }

        showStatus("Speech recognition error. Check your microphone.");
    });

    // Handle denied microphone permissions.
    annyang.addCallback("errorPermissionDenied", function() {
        showStatus("Microphone permission denied.");
    });

    // Start recognition when the user clicks the microphone button.
    document.getElementById("start-btn")
        .addEventListener("click", function() {

            // Avoid starting recognition if it is already active.
            if (!annyang.isListening()) {
                annyang.start({
                    autoRestart: true,
                    continuous: true
                });
            } else {
                showStatus("Already listening...");
            }
        });

    // Stop recognition when the stop button is clicked.
    document.getElementById("stop-btn")
        .addEventListener("click", stopListening);

} else {

    // Keep manual controls available in unsupported browsers.
    showStatus("Voice recognition unavailable. Try Google Chrome.");

    document.getElementById("start-btn").disabled = true;
    document.getElementById("stop-btn").disabled = true;
}
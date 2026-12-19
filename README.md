AccessVoice – Voice-Controlled Accessibility Assistant

Leslie Cruz
Course: COMP 584 – Fall 2026
Assignment: Extra Credit Project

# Overview

AccessVoice is a web-based accessibility assistant that uses the annyang.js speech recognition library to allow users to interact with a webpage through voice commands or manual controls.

# Technologies

- HTML5
- CSS3
- JavaScript
- annyang.js

# Features

- Voice-controlled navigation
- Adjustable text size
- Light and dark modes
- High-contrast mode
- Voice-controlled scrolling
- Reset accessibility settings
- Manual accessibility controls
- Responsive layout
- Speech recognition feedback

# Library Methods

Method                                  Purpose

addCommands()                           Registers voice commands

start()                                 Starts speech recognition

abort()                                 Stops speech recognition

addCallback()                           Handles recognition events

setLanguage()                           Configures recognition language

isListening()                           Checks recognition status

## Testing

The application was tested in Google Chrome. Voice commands and accessibility controls were reported to work successfully. An issue involving an intentional speech recognition stop was identified, corrected, and retested.

## Limitations

Speech recognition requires a compatible browser, microphone permission, and internet connectivity for loading the external library. Manual controls remain available when speech recognition is unsupported.

## Documentation

https://www.talater.com/annyang/

https://github.com/TalAter/annyang

## Link
https://lesliecruz4.github.io/COMP584_EC_VOICE/

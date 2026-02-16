// Easter eggs - universal phone numbers that work in all mysteries
// Mystery creators can override these by using the same number in mystery-data.js

export const EASTER_EGGS = {
  8675309: {
    name: 'Jenny',
    transcript: '🎵 I got it! I got it! 867-5309! 🎵 ',
    isEasterEgg: true
  },
  '*69': {
    name: 'Last Call Return',
    transcript: 'The last number to call this line was... ERROR: SERVICE NOT AVAILABLE.',
    isEasterEgg: true,
    isDynamic: true // Special flag - handled in game logic
  },
  411: {
    name: 'Directory Assistance',
    transcript: "Directory assistance. What city and listing? ...I'm sorry, I didn't catch that. Please hang up and try your call again.",
    isEasterEgg: true
  },
  611: {
    name: 'Repair Service',
    transcript: "Thank you for calling repair service. We've run diagnostics on your line. Everything appears to be functioning normally. Have a nice day.",
    isEasterEgg: true
  },
  911: {
    name: 'Emergency Services',
    transcript: '911, what is your emergency? ...This is not an emergency line for detective work, sir. Please use directory assistance.',
    isEasterEgg: true
  },
  78225: {
    name: 'Duck Hotline',
    transcript: '*QUACK*',
    isEasterEgg: true,
    audioFile: 'data/easter-eggs/audio/duck.mp3'
  },
  5551212: {
    name: 'Information',
    transcript: 'You have reached information. The time is... *static* ...temperature is... *static* ...Thank you for calling.',
    isEasterEgg: true
  },
  // vintage phone error recordings from telephoneworld.org
  5550001: {
    name: 'Not In Service (MCI)',
    transcript: "We're sorry. Your call cannot be completed as dialed. Please check the number and dial again.",
    audioFile: 'data/easter-eggs/audio/mcinotcomp.mp3',
    isEasterEgg: true
  },
  5550002: {
    name: 'Technical Difficulties (MCI)',
    transcript: "We're sorry. Your call cannot be completed at this time due to technical difficulties. Please try your call again later.",
    audioFile: 'data/easter-eggs/audio/mcitech.mp3',
    isEasterEgg: true
  },
  5550003: {
    name: 'Cannot Be Completed (Sprint)',
    transcript: "We're sorry. Your call cannot be completed as entered. Please check the number and dial again.",
    audioFile: 'data/easter-eggs/audio/sprintnotcomp.mp3',
    isEasterEgg: true
  }
}

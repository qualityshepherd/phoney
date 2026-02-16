// Mystery data - copy and edit this file to create new mysteries
export const GAME_DATA = {
  config: {
    title: 'The Missing Cat',
    description: "You found a flyer: 'MISSING CAT - REWARD - Call 555-HELP'",
    startingNumbers: ['5554357'],
    victoryMessage: 'Mr. Whiskers has been found!'
  },
  phoneDirectory: {
    5554357: {
      name: 'Mrs. Chen',
      keywords: ['chen', 'help', 'cat', 'missing'],
      audioFile: 'data/missing-cat/audio/5554357.mp3',
      transcript: "Oh thank god someone called! My cat, Mr. Whiskers, has been missing for two days! He's a tabby with a white chest. If you see him, please... *sob* ...my daughter works at the library, you can reach her at 555-0891. Please help!",
      unlocksNumbers: ['5550891']
    },
    5550891: {
      name: "Chen's Daughter - Library",
      keywords: ['library', 'daughter', 'lisa', 'chen'],
      audioFile: 'data/missing-cat/audio/5550891.mp3',
      transcript: "Hi, this is Lisa Chen. If you're calling about my mom's cat - I actually saw something weird yesterday. There was a van parked outside our place, license plate started with 7TK. The driver was putting out food for cats. Seemed off. You should call the vet to see if anyone brought in a tabby - their number is 555-VETS, that's 555-8387.",
      unlocksNumbers: ['5558387']
    },
    5558387: {
      name: 'Paws & Claws Veterinary',
      keywords: ['vet', 'veterinary', 'paws', 'claws', 'animal', 'doctor'],
      audioFile: 'data/missing-cat/audio/5558387.mp3',
      transcript: "You've reached Paws & Claws Veterinary Clinic. We're currently closed, but if this is an emergency, please call our after-hours line. Oh, and to whoever is looking for the tabby cat - yes, someone brought one in this morning for a checkup. They seemed confused when we mentioned the missing cat posters. They left a callback number: 555-7821.",
      unlocksNumbers: ['5557821']
    },
    5557821: {
      name: 'Unknown Caller',
      keywords: ['stranger', 'unknown'],
      audioFile: 'data/missing-cat/audio/5557821.mp3',
      transcript: "Um, hi... this is really embarrassing. I think I accidentally catnapped someone's pet. I'm new to the neighborhood and I saw this friendly tabby, thought it was a stray. I've been feeding him for a week. Just saw the missing posters today. The cat is fine! He's at my place - 742 Elm Street. I'm so sorry! Please come get him, he's been meowing a lot.",
      unlocksNumbers: [],
      solvesMystery: true
    },
    0: {
      name: 'Operator',
      isOperator: true,
      messages: [
        'Pacific Bell. All circuits are currently busy. Please hang up and try your call again.',
        'You have reached the operator. How may I direct your call?',
        'The number you have dialed is not in service. Please check the number and dial again.',
        'Please hold for the next available operator... *muzak plays*',
        'Thank you for using Pacific Bell. Your call is important to us.',
        'Operator speaking. What number would you like?'
      ]
    }
  }
}

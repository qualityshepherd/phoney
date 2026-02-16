// Game Registry - Lists all available mystery games
// Add new games here to make them selectable from the dropdown

export const AVAILABLE_GAMES = [
  {
    id: 'missing-cat',
    title: 'The Missing Cat',
    description: 'A wholesome mystery about finding a lost tabby.',
    difficulty: 'Easy',
    dataPath: './missing-cat/data.js'
  },
  {
    id: 'the-vanishing',
    title: 'The Vanishing',
    description: 'A noir mystery. Your neighbor disappeared. The truth is darker than you think.',
    difficulty: 'Medium',
    dataPath: './the-vanishing/data.js'
  }
  // Add more games here
]

export const DEFAULT_GAME = 'missing-cat'

// Pure operator assistant functions - no classes, no state

export const formatNumber = (number) => {
  if (number === '0') return '0 (Operator)'
  if (number.length === 7) return `555-${number.slice(3)}`
  if (number.length === 10) return `${number.slice(0, 3)}-${number.slice(3)}`
  return number
}

export const extractKeywords = (name) => {
  return name.toLowerCase().split(/\s+/)
}

export const findSuggestedNumbers = (phoneDirectory, callHistory, knownNumbers, maxResults = 3) => {
  const historyText = callHistory
    .map(call => call.transcript || '')
    .join(' ')
    .toLowerCase()

  const scored = []

  for (const [number, contact] of Object.entries(phoneDirectory)) {
    if (number === '0' || contact.isOperator) continue
    if (contact.isEasterEgg) continue
    if (knownNumbers.has(number)) continue

    const keywords = contact.keywords || extractKeywords(contact.name)
    let score = 0

    for (const keyword of keywords) {
      if (historyText.includes(keyword.toLowerCase())) {
        score += keyword.length
      }
    }

    if (score > 0) {
      scored.push({ number, contact, score })
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, maxResults)
    .map(({ number, contact }) => ({ number, contact }))
}

export const getMainMenu = () => ({
  type: 'menu',
  message: `OPERATOR: How may I assist?
Press 1 for directory assistance
Press 2 for discovered numbers
Press 3 to hear a duck quack
Press 9 to repeat menu`
})

export const buildDirectoryMenu = (phoneDirectory, callHistory, knownNumbers) => {
  const suggestions = findSuggestedNumbers(phoneDirectory, callHistory, knownNumbers, 3)

  if (suggestions.length === 0) {
    return {
      type: 'menu',
      message: `OPERATOR: Directory assistance.
No new numbers available based on your call history.
Press 9 to return to main menu`
    }
  }

  let menuText = 'OPERATOR: Directory assistance.\n'
  suggestions.forEach((match, index) => {
    menuText += `Press ${index + 1} for ${match.contact.name} - ${formatNumber(match.number)}\n`
  })
  menuText += 'Press 9 to return to main menu'

  return {
    type: 'menu',
    message: menuText,
    suggestions
  }
}

export const buildDiscoveredMenu = (phoneDirectory, knownNumbers) => {
  const knownArray = Array.from(knownNumbers).filter(num => num !== '0')

  if (knownArray.length === 0) {
    return {
      type: 'menu',
      message: `OPERATOR: Discovered numbers.
No numbers in your directory yet.
Press 9 to return to main menu`
    }
  }

  let menuText = 'OPERATOR: Discovered numbers.\n'
  knownArray.slice(0, 9).forEach((number, index) => {
    const contact = phoneDirectory[number]
    menuText += `Press ${index + 1} for ${contact.name} - ${formatNumber(number)}\n`
  })
  menuText += 'Press 9 to return to main menu'

  return {
    type: 'menu',
    message: menuText,
    knownArray
  }
}

export const handleMainMenu = (digit, phoneDirectory, callHistory, knownNumbers) => {
  switch (digit) {
    case '1':
      return buildDirectoryMenu(phoneDirectory, callHistory, knownNumbers)
    case '2':
      return buildDiscoveredMenu(phoneDirectory, knownNumbers)
    case '3':
      return { type: 'duck', message: '*QUACK QUACK*' }
    case '9':
      return getMainMenu()
    default:
      return { type: 'error', message: 'Invalid selection. Press 9 to repeat menu.' }
  }
}

export const handleDirectoryMenu = (digit, directoryCache) => {
  if (digit === '9') {
    return { type: 'back_to_main' }
  }

  const selection = parseInt(digit)
  if (selection >= 1 && selection <= directoryCache.length) {
    const match = directoryCache[selection - 1]
    return {
      type: 'found',
      number: match.number,
      contact: match.contact,
      message: `The number for ${match.contact.name} is ${formatNumber(match.number)}.`,
      autoConnect: true
    }
  }

  return { type: 'error', message: 'Invalid selection. Press 9 to return to main menu.' }
}

export const handleDiscoveredMenu = (digit, phoneDirectory, knownArray) => {
  if (digit === '9') {
    return { type: 'back_to_main' }
  }

  const selection = parseInt(digit)
  if (selection >= 1 && selection <= knownArray.length) {
    const number = knownArray[selection - 1]
    const contact = phoneDirectory[number]
    return {
      type: 'found',
      number,
      contact,
      message: `${contact.name}: ${formatNumber(number)}`,
      autoConnect: false
    }
  }

  return { type: 'error', message: 'Invalid selection. Press 9 to return to main menu.' }
}

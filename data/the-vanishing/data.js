// THE VANISHING - A noir mystery
export const GAME_DATA = {
  config: {
    title: 'The Vanishing',
    description: "Your neighbor hasn't been seen in three days. The apartment smells wrong. Her door is ajar. You find a phone number scrawled on the wall: 555-9147. This doesn't feel right.",
    startingNumbers: ['5559147'],
    victoryMessage: 'You found her. But some things are better left buried.'
  },
  phoneDirectory: {
    5559147: {
      name: 'Detective Morrison',
      keywords: ['detective', 'police', 'morrison', 'cop', 'missing'],
      transcript: "Morrison, homicide. Look, I can't discuss an ongoing investigation, but... off the record? Your neighbor didn't just disappear. We found her car at the quarry. Driver's seat was empty. Engine still running. If you know something, call the crime tip line at 555-TIPS. And watch your back.",
      unlocksNumbers: ['5558477']
    },
    5558477: {
      name: 'Crime Tip Line',
      keywords: ['tips', 'crime', 'anonymous', 'hotline'],
      transcript: 'Anonymous tip line. Your information is recorded and encrypted. *beep* ...Someone knows you called the detective. A silver sedan has been parked across from your building for two hours. License plate: 7TK-9147. Check her apartment. Look for a journal. She knew something. The hospital might have records. Their number is 555-HOSP.',
      unlocksNumbers: ['5554677']
    },
    5554677: {
      name: 'County Hospital',
      keywords: ['hospital', 'medical', 'records', 'doctor', 'patient'],
      transcript: "County Hospital records. I'm not supposed to say this, but your neighbor was here two weeks ago. Overdose. Barely survived. She kept saying 'they're watching' over and over. Security escort walked her out at 3 AM. We never saw her again. There was a man in the lobby. Suit. Sunglasses indoors. He made a call after she left. Try the motel on Route 9. Someone there might talk. 555-6663.",
      unlocksNumbers: ['5556663']
    },
    5556663: {
      name: 'Route 9 Motel - Night Clerk',
      keywords: ['motel', 'route9', 'clerk', 'room', 'witness'],
      transcript: '*sound of TV static in background* Yeah, I remember her. Checked in three days ago. Room 12. Paid cash. Looked scared. Some guy came asking about her the next morning. Corporate type. Angry. She left that night through the window. Left her stuff. Found a business card in the trash: Nexus Pharmaceuticals. Main office is downtown. 555-CORP. Listen... people who ask questions about Nexus tend to have accidents. Maybe forget you called.',
      unlocksNumbers: ['5552677']
    },
    5552677: {
      name: 'Nexus Pharmaceuticals',
      keywords: ['nexus', 'pharmaceutical', 'company', 'corporate', 'office'],
      transcript: '*automated* Thank you for calling Nexus Pharmaceuticals. Your call may be recorded for quality assurance. For clinical trial information, press 1. For adverse event reporting, press 2. For all other inquiries... *voice cuts to human* You need to stop looking. She signed an NDA. She saw things she shouldn\'t have seen during the trial. Stage 4 remission cases turning terminal overnight. We paid her to keep quiet. She didn\'t. Now she\'s gone. You should be too. The quarry is deep. Very deep.',
      solvesMystery: true
    },
    0: {
      name: 'Operator',
      isOperator: true,
      messages: [
        'All circuits are busy. Please hang up and try your call again.',
        'You have reached the operator. How may I direct your call?',
        'The number you have dialed is not in service. Please check the number and dial again.',
        'Please hold for the next available operator... *muzak plays*',
        'Operator speaking. What number would you like?'
      ]
    }
  }
}

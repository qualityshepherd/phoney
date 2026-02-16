# Easter Egg Audio Files

Download these vintage phone error recordings from telephoneworld.org and place them in this folder.

## Required Files

### mci-not-completed.mp3
**Source:** http://telephoneworld.org/wp-content/uploads/2021/01/mcinotcomp.mp3
**Description:** MCI's "Call cannot be completed as dialed" recording (2002)
**Dial:** 555-0001

### mci-technical.mp3
**Source:** http://telephoneworld.org/wp-content/uploads/2021/01/mcitech.mp3
**Description:** MCI's "Technical difficulties" recording (Sept. 1999)
**Dial:** 555-0002

### sprint-not-completed.mp3
**Source:** http://telephoneworld.org/wp-content/uploads/2021/01/sprintnotcomp.mp3
**Description:** Sprint's "Cannot be completed as entered" recording (2002)
**Dial:** 555-0003

## How to Download

1. Right-click each source URL above
2. Save file with the filename shown (e.g., `mci-not-completed.mp3`)
3. Place in this folder: `data/easter-eggs/audio/`

## Optional Additional Recordings

You can add more from telephoneworld.org and update `data/easter-eggs.js`:
- Verizon Long Distance errors
- Frontier "Number is invalid"
- International call errors
- WTC facility trouble recordings

Just follow the pattern in `easter-eggs.js`:
```javascript
"5550004": {
  name: "Your Recording Name",
  transcript: "Text version of the message",
  audioFile: "data/easter-eggs/audio/your-file.mp3",
  isEasterEgg: true
}
```

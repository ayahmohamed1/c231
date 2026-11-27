// ★ EDIT THIS FILE ONLY ★

const content = {
  // --- Background music ---
  // Put your .mp3 file in public/music/ and set the filename here
  // Set to null to hide the music button
  music: '/music/music.mp3',

  welcome: {
    greeting: 'hello ',
    name: 'my love',
    question: 'would you like to open your gift?',
    yesButton: 'YES PLEASE',
    noButton: 'NO THANKS',
  },

  noThanks: {
    message: "i promise you'll like it",
    tryAgainButton: 'TRY AGAIN',
  },

  menu: {
    title: 'pick a gift',
    subtitle: 'choose one to open ↓',
    items: [
      { id: 'memories', icon: '📸', label: 'Captured\nMemories' },
      { id: 'flowers',  icon: '🌷', label: 'Virtual\nFlowers'   },
      { id: 'song',   icon: '🎵', label: 'our\nsong'       },
      { id: 'letter',   icon: '💌', label: 'Love\nLetter'       },
      
    ],
  },

  memories: {
    title: 'our memories',
    returnButton: 'RETURN',
    images: [
      { src: '/images/memory1.jpg', label: '❤️',    tag: 'my fav' },
      { src: '/images/memory2.jpg', label: '❤️',  tag: 'cute'   },
      { src: '/images/memory3.jpg', label: '❤️', tag: 'forever' },
      { src: '/images/memory4.jpg', label: '❤️',       tag: 'love'   },
      { src: '/images/memory5.jpg', label: '❤️', tag: 'always'  },
      { src: '/images/memory6.jpg', label: '❤️',    tag: 'mine'   },
    ],
  },

  

  flowers: {
    title: 'for you',
    returnButton: 'RETURN',
    flowerName: 'TULIP',
    flowerSubtitle: 'just like you — rare & beautiful',
    poems: [
      'كل سنة وانتي معايا❣️',
      'انتي اغلي حاجة ف حياتي💕',
      'ابتسامتك دايما بتخليني مبسوط❤️',
      'بحبك اوي💗',
      '"اغلي حد عندي❣️',
      'يارب اشوفك مبسوطة دايما 🫂',
      'ربنا يخليكي ليا ونفضل دايما مع بعض♥️',
      'يارب الهدية تعجبك 😂❤️',
    ],
  },

  song: {
    title: 'our song',
    returnButton: 'RETURN',
    // Put your .mp3 in public/music/ and update this path:
    audioSrc: '/music/music.mp3',
    remindsText: 'this song always makes me think of you',
    songTitle: 'our song',
    artist: 'for you 🎵',
    highlight: 'every lyric feels like us 💕',
  },

  letter: {
    title: 'a letter',
    returnButton: 'RETURN',
    message: `  كل سنة وإنتي طيبة يا ست البنات  ♥️🫂

كل سنة وإنتي طيبة، ويارب السنادي تكون مليانة فرحة ونجاح وحاجات جميلة شبهك. أتمنى تحققي كل اللي نفسك فيه، وتفضلي دايمًا مبسوطة ومرتاحة ويجمعنا يارب على خير ♥️

عايزك تعرفي إنك اجمل حاجة ف حياتي، وانك احلي حاجة حصلتلي ف حياتي. يارب أشوفك دايمًا ناجحة ومحققة كل أحلامك، وتكون كل أيامك أحلى من اللي قبلها.
عقبال كل سنة واحنا مع بعض ♥️
Happy birthday habibty🥰♥️♥️♥️"`,
    signoff: 'with all my love,',
    signature: 'yours love ♡',
  },


}

export default content

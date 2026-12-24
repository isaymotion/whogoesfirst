/* How to Use: this app's own guide topics and tour steps. This small game uses none of the shared topics in js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>.
   Tours only point. Touches on the card, the guide and the tour never count as players: see isTouchInGarden in app.js. */
window.HOWTO_STRINGS = {
  offerText: 'See how to play in 3 short steps.',
  offerLater: 'You can find it later in Settings, under How to Use.',
  finText: 'To see it again, open Settings at the top right and tap How to Use.'
};
window.HOWTO = {
  app: 'Who Goes First?',
  prefix: 'who-goes-first-',
  shared: [],
  quick: ['play', 'settings'],
  topics: [   // shared: true lists a topic under The basics
    {
      id: 'play', title: 'Pick who goes first', summary: 'For 2 to 6 players',
      body: [
        { steps: ['Lay the phone or tablet flat where everyone can reach it.', 'Each player holds one finger anywhere on the screen.', 'When no new finger joins for two seconds, the plants start to grow. Keep holding.', 'One plant blooms into a sunflower. That player goes first.', 'Tap **Play again** for another round.'] },
        'If you lift your finger before the plants start to grow, you leave the round. If nothing happens, check that at least two fingers are down, or tap **Start over** if you see it.',
        'The pick is random every time.'
      ],
      tour: [
        { quick: true, home: true, target: '#garden-hint', title: 'Everyone, one finger', text: 'Each player holds one finger on the screen. Keep holding while the plants grow. The sunflower goes first.' },
        { quick: true, home: true, target: '.seats', title: 'Two to six players', text: 'One dot lights up for each player. The round starts two seconds after the last finger joins.' }
      ]
    },
    {
      id: 'settings', title: 'Sound, colours and offline', summary: 'All in the Settings sheet',
      body: [
        'Tap the button at the top right. You can turn **Night garden** and **Sound** on or off. **Vibration** shows only on devices that can vibrate.',
        'To play with no signal, tap **Download for offline** while you have internet.'
      ],
      tour: [
        { quick: true, home: true, target: '#settings-open', title: 'Settings', text: 'Turn off the sound, switch to the day garden, save the game for offline use, or open this guide again.' }
      ]
    },
    {
      id: 'install', shared: true, title: 'Install it on your phone or tablet', summary: 'Open it like any other app',
      body: [
        { h: 'iPhone and iPad' }, { steps: ['Open the game’s link in **Safari**.', 'Tap the **Share** button (the square with an arrow).', 'Scroll down and tap **Add to Home Screen**, then **Add**.'] },
        { h: 'Android' }, { steps: ['Open the link in **Chrome**.', 'Tap **⋮** at the top right.', 'Tap **Install app** or **Add to Home screen**.'] },
        'Found a problem? Email **isaymotion@gmail.com**.'
      ]
    }
  ]
};

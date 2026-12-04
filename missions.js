const choice = (prompt, options, answer, hint, explanation, extra = {}) =>
  ({ prompt, options, answer, hint, explanation, ...extra });
const order = (prompt, options, sequence, hint, explanation) =>
  ({ prompt, options, sequence, hint, explanation });

export const missions = [
  {
    id: 'cinema', name: 'The Christmas Cinema', star: 'Story', icon: '✦',
    intro: 'The projector has stopped, right in the middle of Christmas. Can you piece the stories together and get the reel turning?',
    reward: 'The cinema lights flicker on and the projector starts to turn.',
    challenges: [
      choice('Three props are on the projector trolley. Which film do they belong to?',
        ['Elf', 'Home Alone', 'The Polar Express'], 1, 'The rest of the family is flying to Paris.',
        'Kevin is left behind while his family flies to Paris.', { props: ['A plane ticket', 'A paint tin', 'A front-door key'] }),
      order('Put Scrooge’s visitors in the order they arrive.',
        ['Ghost of Christmas Yet to Come', 'Jacob Marley', 'Ghost of Christmas Present', 'Ghost of Christmas Past'], [1, 3, 2, 0],
        'A former business partner arrives before the three spirits.', 'Marley warns Scrooge. Then come the spirits of Christmas Past, Present and Yet to Come.'),
      choice('A bell falls from a reindeer’s harness. A child keeps it, but only believers can hear it ring. Which story is this?',
        ['A Christmas Carol', 'How the Grinch Stole Christmas!', 'The Polar Express'], 2,
        'The child travels to the North Pole by train.', 'The silver bell is the first gift of Christmas in The Polar Express.')
    ]
  },
  {
    id: 'workshop', name: 'The Elves’ Workshop', star: 'Wonder', icon: '◇',
    intro: 'The elves were in such a hurry that they scrambled the parcels, the ribbons and the labels. They’ll need some sharp eyes to put it all right.',
    reward: 'The workshop lanterns glow and fresh ribbons roll off the workbench.',
    challenges: [
      choice('What symbol belongs on the next parcel?', ['Bell', 'Star', 'Bow'], 0,
        'Read the first three parcels as a repeating group.', 'The repeating group is star, bow, bell.',
        { props: ['★ Star', 'Bow', 'Bell', '★ Star', 'Bow', '?'] }),
      order('The smallest parcel goes on the sleigh first. Load the parcels from lightest to heaviest.',
        ['1 kg', '250 g', '2 kg', '500 g'], [1, 3, 0, 2], 'One kilogram equals one thousand grams.',
        'In grams the weights are 250, 500, 1,000 and 2,000.'),
      choice('The cards say BOOK, SCARF and TOY. All three labels are wrong. The BOOK parcel contains the scarf. What is inside the TOY parcel?',
        ['The toy', 'The scarf', 'The book'], 2, 'The TOY parcel cannot hold the toy. The scarf is already in the BOOK parcel.',
        'The TOY parcel holds the book, leaving the toy for the parcel labelled SCARF.')
    ]
  },
  {
    id: 'fm', name: 'Christmas FM', star: 'Music', icon: '♫',
    intro: 'Good evening, winter village. You’re listening to Christmas FM. Or at least you would be, if someone could help us tune in.',
    reward: 'The radio mast shines again. The whole village can hear the music.',
    challenges: [
      choice('Tune in. Which melody is coming through the radio?', ['Deck the Halls', 'Jingle Bells', 'Silent Night'], 1,
        'The opening phrase repeats the same note three times, twice. Think of a sleigh.',
        'That repeating phrase is the beginning of the Jingle Bells chorus.', { audio: 'jingle-bells' }),
      choice('The station has changed songs. Which melody can you hear now?', ['Silent Night', 'Jingle Bells', 'Deck the Halls'], 0,
        'The tune sways gently in groups of three. Its title describes a quiet evening.',
        'Silent Night begins with two matching, gently swaying phrases.', { audio: 'silent-night' }),
      choice('The sound engineer has opened the studio door. What can you hear outside?',
        ['A sheet of paper tearing', 'A fire crackling', 'Sleigh bells'], 2,
        'Imagine quick, bright metallic jingles, clustered in small bursts.',
        'The short, overlapping rings make the sleigh-bell sound.', { audio: 'sleigh' })
    ]
  },
  {
    id: 'world', name: 'Christmas Around the World', star: 'Tradition', icon: '❋',
    intro: 'The market lanterns are waiting to be lit. Follow the clues from stall to stall, and see how people celebrate far beyond this village.',
    reward: 'The stalls light up and the market square fills with colour.',
    challenges: [
      choice('A stall serves a sponge cake rolled to look like a wooden log. Which name belongs on its label?',
        ['Panettone', 'Bûche de Noël', 'Mince pie'], 1, 'The label translates as Christmas log in French.',
        'A bûche de Noël is a Christmas log cake associated with France.'),
      choice('A postcard dated 25 December shows Christmas in summer. Where could it have come from?',
        ['Canada', 'Ireland', 'Australia'], 2, 'Look for the country in the Southern Hemisphere.',
        'December falls in summer in Australia, even while Ireland is in winter.'),
      choice('In which country is there a New Year’s Eve tradition of eating twelve grapes at midnight?',
        ['Spain', 'Finland', 'Canada'], 0, 'One famous countdown takes place in Madrid’s Puerta del Sol.',
        'In Spain, people traditionally eat one grape with each of the twelve clock chimes.'),
      choice('The final stall is back home in Ireland. What is 26 December called here?',
        ['St Brigid’s Day', 'St Stephen’s Day', 'St Patrick’s Day'], 1, 'This saint shares a name with a well-known green in Dublin.',
        'St Stephen’s Day is the day after Christmas Day in Ireland.')
    ]
  },
  {
    id: 'post', name: 'The Christmas Post Office', star: 'Together', icon: '✉',
    intro: 'There is one letter left in the postbox. Put its message back together, and there might just be one last star inside.',
    reward: 'The postbox opens. Inside is a star, with a thank-you note for your class.',
    challenges: [
      choice('The postbox has a four-letter lock. Crack the code using A = 1, B = 2, C = 3 and so on.',
        ['Snow', 'Tree', 'Star'], 2, '19 is S and 20 is T.', '19–20–1–18 spells STAR.', { props: ['19', '20', '1', '18'] }),
      order('The wind scattered the letter. Pick the lines in the order you would read them.',
        ['From the winter village', 'Wishing you a wonderful Christmas.', 'Dear friends,', 'Thank you for bringing our lights back.'],
        [2, 3, 1, 0], 'Start with the greeting and finish with who sent it.',
        'The greeting comes first, then the message, the good wishes and the signature.'),
      choice('You can give me without buying me. The more you share me, the more there is. What am I?',
        ['Wrapping paper', 'Kindness', 'Snow'], 1, 'Think of something you can offer another person today.',
        'Kindness is something the whole class can bring. Before you leave, invite someone to name one small act of kindness.')
    ]
  }
];

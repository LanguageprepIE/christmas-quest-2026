const choice = (prompt, options, answer, hint, explanation, repair, extra = {}) =>
  ({ prompt, options, answer, hint, explanation, repair, ...extra });
const order = (prompt, options, sequence, hint, explanation, repair, extra = {}) =>
  ({ prompt, options, sequence, hint, explanation, repair, ...extra });

export const missions = [
  {
    id: 'cinema', name: 'The Christmas Cinema', subtitle: 'Movie Mayhem', star: 'Story', icon: '✦',
    intro: 'The projector has shuffled the films. A child is doing home security, a reindeer is in the ticket office, and management says this is fine. Put the reels back in order.',
    reward: 'The projector flickers into life. The reindeer has been promoted to usher.',
    challenges: [
      choice('The listing reads: “Family takes a holiday. Unpaid nine-year-old handles security. Two contractors have an extremely poor evening.” Which reel belongs here?',
        ['Elf','Home Alone','The Polar Express'],1,'The family flies to Paris. The security team stays in Chicago.',
        'Kevin is left behind and fends off two burglars with improvised traps.','Programme corrected'),
      choice('The projectionist needs a reel for Screen 2. At 19:00 they called to say, “I’m still waiting for the film with this prop.” The listings below are the start times. Which reel should you send?',
        ['A · The Santa Clause · Bell · Screen 2 · 18:30',
         'B · The Polar Express · Bell · Screen 2 · 19:30',
         'C · Elf · Bell · Screen 1 · 19:45',
         'D · The Muppet Christmas Carol · Lantern · Screen 2 · 20:00'],1,
        'Use the picture, the screen number and the time of the call to rule out one reel at a time.',
        'B is the only bell reel for Screen 2 that starts after the call. A had already started, C is for Screen 1 and D has a lantern.',
        'Correct reel dispatched',{illustrations:['decorations-3']}),
      order('Three positions changed between takes. One prop vanished and a new one took its place. Two other props swapped slots. Tap the new prop in Take 2, then the swapped slots from left to right.',
        ['A','B','C','D','E','F'],[4,0,2],
        'Check which prop appears only in Take 2. Then find two props that are in both takes but in different slots.',
        'The parcel in E replaced the bell. The train and reindeer swapped A and C, so the repair order is E, A, C.',
        'Continuity fixed',
        {board:['animals-0','decorations-0','objects-4','lights-1','decorations-1','trees-1'],
         before:['objects-4','decorations-0','animals-0','lights-1','decorations-3','trees-1']}),
      order('The projector has booked all four of Scrooge’s visitors for the same time. Put their appointments in story order.',
        ['Ghost of Christmas Yet to Come','Jacob Marley','Ghost of Christmas Present','Ghost of Christmas Past'],[1,3,2,0],
        'A former business partner arrives before the three spirits.',
        'Marley warns Scrooge, then come Past, Present and Yet to Come.','Reels in order')
    ]
  },
  {
    id:'workshop', name:'The Elves’ Workshop', subtitle:'Elf Emergency', star:'Wonder', icon:'◇',
    intro:'Every label in the workshop is wrong. The elves have formed a committee, which has produced another wrong label. We may be here some time.',
    reward:'The conveyor is back in business. Someone has finally taken the nutcracker out of management.',
    challenges:[
      order('The robot lost its three-stop route. Reconstruct it from the engineer’s notes, then tap the slots in order.',
        ['A','B','C','D','E','F','G','H','I'],[0,3,7],
        'Work backwards from the second stop. Which of the two top corners could lead to it?',
        'A is the only top corner directly above an animal in D. H is on the bottom shelf, in the same column as the presents in B.',
        'Pickup route recovered',
        {props:['Start in a corner of the top shelf.','The second stop is directly below the first and holds an animal.','Finish on the bottom shelf, in the same column as the stack of presents.'],
         board:['objects-4','decorations-2','lights-1','animals-0','decorations-5','objects-5','decorations-3','objects-2','objects-6']}),
      choice('Study the dispatch photo, then switch to the live camera. Two pairs of objects traded places. Which pair moved between different shelves?',
        ['A and F','D and F','B and H','C and I'],2,
        'Some objects changed columns only. Compare what was in the middle slot of each shelf.',
        'B and H traded the snowman and the bell between the top and bottom shelves. D and F also swapped, but stayed on the middle shelf.',
        'Camera buffer restored',
        {memory:['decorations-0','characters-4','animals-3','objects-0','lights-1','objects-4','trees-4','decorations-3','objects-1'],
         liveFrame:['decorations-0','decorations-3','animals-3','objects-4','lights-1','objects-0','trees-4','characters-4','objects-1']}),
      choice('The cards say BOOK, SCARF and TOY. All three are wrong. The BOOK parcel contains the scarf. What is inside the TOY parcel?',
        ['The toy','The scarf','The book'],2,'The TOY parcel cannot hold the toy. The scarf is already in the BOOK parcel.',
        'The TOY parcel holds the book, leaving the toy for the parcel labelled SCARF.','Labels repaired'),
      choice('The dispatch log says the bell rang before the train left. The bear was packed after the train. What happened in the middle?',
        ['The bell rang','The train left','The bear was packed'],1,'Try asking three people to stand in order.',
        'The order has to be bell, train, bear. The bear’s solicitor has been informed.','Dispatch log sorted')
    ]
  },
  {
    id:'fm', name:'Christmas FM', subtitle:'The Musical Meltdown', star:'Music', icon:'♫',
    intro:'Christmas FM is broadcasting backwards. Our best engineer is a reindeer who thinks the volume knob is a biscuit. Over to you.',
    reward:'The mast is back on air. The reindeer is banned from touching the controls until Boxing Day.',
    credits:[
      ['Jingle Bells — Kevin MacLeod (incompetech.com)',
       'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100187', 'Excerpt and waveform reversal'],
      ['Carol of the Bells (Celtic Version) — Alexander Nakarada (CreatorChords)',
       'https://creatorchords.com/music/carol-of-the-bells-celtic-version/', 'Excerpt and audio loop edit'],
      ['Joy To The World — HoliznaCC0',
       'https://holiznacc0.bandcamp.com/track/joy-to-the-world', 'Excerpt, silence, replacement and pitch edits'],
      ['Oh Holy Night — Kevin MacLeod (incompetech.com)',
       'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100127', 'Excerpts and alternative endings']
    ],
    challenges:[
      choice('The reel deck has three fault lights and the engineer has gone for tea. Listen to the recording. Which control should the class reset?',
        ['Playback direction','Playback speed','Loop switch'],0,
        'Listen to how the notes begin and end. Do they strike and fade as usual, or swell up and then stop?',
        'The tape is running backwards. Reversing it restores the natural piano and bell attacks and the original tune.',
        'Tape direction fixed',
        {audio:'fm-piano-backwards',repaired:'fm-piano-intact'}),
      choice('The loop button got stuck during rehearsal. Listen to the broadcast, then check the four blocks. Which block repeats the same beat and jumps ahead?',
        ['Block 1','Block 2','Block 3','Block 4'],2,
        'Play blocks 2 and 3 back to back. Listen for an exact echo, like a DJ accidentally hitting the same button twice.',
        'Block 3 repeats its first beat, then skips the beat that should follow. The repaired take plays the four blocks in order.',
        'Loop button freed',
        {audio:'fm-celtic-stutter',samples:['fm-celtic-a','fm-celtic-b','fm-celtic-c','fm-celtic-d'],repaired:'fm-celtic-intact'}),
      choice('An elf unplugged the synth to charge a phone. Listen for the hole in the broadcast, then try three full mixes. Which patch sounds as if it was always there?',
        ['Mix A','Mix B','Mix C'],1,
        'Listen across both joins. Does the tune and its backing keep moving naturally through the gap?',
        'Mix B restores the music that belongs in the gap. A brings in a different phrase too early, and C changes the pitch of the middle.',
        'Missing section patched',
        {audio:'fm-retro-gap',samples:['fm-retro-a','fm-retro-b','fm-retro-c'],repaired:'fm-retro-intact'}),
      choice('The outside microphone caught this sound. Decide what happened before the station blames a passing ghost.',
        ['Paper tearing','Fire crackling','Sleigh bells'],2,'Listen for short metallic rings in clusters.',
        'The bright overlapping jingles are sleigh bells.','Outside microphone restored',
        {audio:'sleigh'}),
      choice('The last recording stops mid-phrase. Listen to the opening, then audition three continuations. Which one follows naturally?',
        ['Ending A','Ending B','Ending C'],0,
        'Hum or imagine the next note before playing the choices. Compare how they begin as well as where they land.',
        'Ending A is the original continuation. B shifts its pitch down and C comes from a different point in the recording.',
        'Broadcast reconnected',
        {audio:'fm-holy-cut',samples:['fm-holy-a','fm-holy-b','fm-holy-c'],repaired:'fm-holy-intact'}),
    ]
  },
  {
    id:'world', name:'Christmas Around the World', subtitle:'Santa’s GPS Disaster', star:'Tradition', icon:'❋',
    intro:"Santa's sat nav has sent the grapes to Iceland. At this rate he'll be celebrating New Year in a roundabout near Dundalk. Rebuild the route.",
    reward:'The GPS has recalculated. Santa is now travelling towards a country rather than a roundabout.',
    challenges:[
      choice('The sat nav has three entries for Japan. Two were written by a very confident elf. Which tradition really took off?',
        ['Warm your boots with toast','Have fried chicken at Christmas','Hide an onion under the tree'],1,'Think of a festive takeaway.',
        'Fried chicken became a popular Christmas meal in Japan, helped by a marketing campaign.','Japan pin corrected'),
      choice('Pick a destination for an outdoor Christmas lunch in summer. The crew has packed six woolly coats and precisely one sunhat.',
        ['Ireland','Canada','Australia'],2,'Find the country south of the equator.',
        'December is in summer in Australia. The crew can leave the coats on the sleigh.','Summer route restored'),
      choice('The countdown cargo has twelve grapes, one for each midnight chime on New Year’s Eve. Which destination goes on the tag?',
        ['Spain','Finland','Canada'],0,'Madrid’s Puerta del Sol hosts a famous countdown.',
        'Eating twelve grapes at midnight is a Spanish New Year’s Eve tradition.','Countdown cargo rerouted'),
      choice('The GPS heard drums and the song about the king of all birds in Dingle. Which local celebration is on the route?',
        ['The Mince Pie Parade','Wren’s Day','The Great Robin Ball'],1,'Think of the bird that gives the celebration its name.',
        'Dingle’s Wren’s Day takes place on St Stephen’s Day, 26 December, with music and groups parading through the town.','Calendar synchronised')
    ]
  },
  {
    id:'post', name:'The Christmas Post Office', subtitle:'Special Delivery Disaster', star:'Together', icon:'✉',
    intro:'The postbox has coded the mail and delivered a thank-you letter to a shovel. Sort the post before the shovel writes back.',
    reward:'The postbox opens. Inside is a star and a thank-you note addressed to your class.',
    challenges:[
      choice('The postbox has a four-letter lock. Crack the code using A = 1, B = 2, C = 3 and so on.',
        ['Snow','Tree','Star'],2,'19 is S and 20 is T.',
        '19–20–1–18 spells STAR.','Postbox unlocked',{props:['19','20','1','18']}),
      choice('Three gifts have lost their tags. The skater sent back the train. The owl says the skates aren’t hers. The toy maker already signed for the train. What goes to the owl?',
        ['Ice skates','Toy train','Lantern'],2,'Cross out the item the toy maker already received, then use the owl’s note.',
        'The train is accounted for and the owl rules out the skates, so the lantern is hers.','Parcel delivered',
        {illustrations:['objects-5','objects-4','lights-1']}),
      order('The wind scattered a letter. Choose the lines in the order you would read them.',
        ['From the winter village','Wishing you a wonderful Christmas.','Dear friends,','Thank you for bringing our lights back.'],
        [2,3,1,0],'Start with the greeting and finish with who sent it.',
        'The greeting comes first, then the message, the good wishes and the signature.','Letter reassembled',
        {schoolLetter:true}),
      choice('You can give me without buying me. The more you share me, the more there is. What am I?',
        ['Wrapping paper','Kindness','Snow'],1,'Think of something you can offer another person today.',
        'Kindness is something the whole class can bring. Invite someone to name one small act of kindness.','Thank-you delivered')
    ]
  }
];

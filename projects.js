/* The case studies. Each one has four parts:
   summary    one line under the name
   challenge  what wasn't working, and for whom
   choices    two or three things you changed, each with a short reason
   result     why it's better now
   Keep each text to about two lines. Words inside {{ }} show with a dashed line as a note to fill in.
   The main picture comes from content.js. On a choice, at scrolls to a part of the page (0 to 1),
   zoom moves in on [x, y, times], and page, screens or ads brings its own picture. */
const PROJECTS = [
  {
    id: 'booking',
    name: 'Jspec Touring',
    summary: 'A rental app for car enthusiasts. I designed it end to end, from the first flow to a working app.',
    facts: { Role: 'Product designer', Client: 'Concept, demo data', Deliverables: 'User flow, app, design system' },
    /* A piece people can try. Shows a button in Work and on its case study. */
    demo: 'https://booking-app-src16.vercel.app',
    challenge: 'Rental sites promise a car “or similar.” Enthusiasts want one exact car, down to the gearbox.',
    choices: [
      {
        h: 'Booking in four short steps',
        p: 'Dates come first. If a car is taken or a field is wrong, the screen says so and how to fix it.',
        ads: [['book-flow', 23, 62, 994, 500, 'User flow']],
        at: 0.27
      },
      {
        h: 'Five car cards, one winner',
        p: 'The studio card won because the car, gearbox, power and price all read in one look.',
        ads: [
          ['book-cards', 23, 62, 322, 500, 'Car card, AI-made photos'],
          ['book-logo', 359, 62, 322, 500, 'Logo'],
          ['book-color', 695, 62, 322, 500, 'Home color']
        ]
      },
      {
        h: 'One system behind every screen',
        p: 'Color, type and button states live in one place, so each new screen stays consistent and readable.',
        ads: [
          ['book-brand', 23, 62, 490, 500, 'Brand guide'],
          ['book-parts', 527, 62, 490, 500, 'Components']
        ]
      }
    ],
    result: 'You see the exact car, its specs and the full price before you book. With AI, I took it from design to working app in less time.'
  },
  {
    id: 'geha',
    name: 'GEHA Ventures',
    summary: 'I designed a full website and visual identity for a federal health association’s venture arm.',
    facts: { Role: 'Web designer', Client: 'GEHA Ventures', Deliverables: 'Eight-page design' },
    challenge: 'I was brought in to redesign the whole division, with a site that speaks to founders on any screen.',
    choices: [
      {
        h: 'Each page, designed twice',
        p: 'The phone pages were designed, not shrunk. Columns stack and the text stays large enough to read.',
        ads: [
          ['geha-about', 23, 62, 750, 500, 'About, desktop'],
          ['geha-about-m', 789, 62, 228, 500, 'About, phone']
        ]
      },
      {
        h: 'One system, many inner pages',
        p: 'Header, cards and spacing repeat, so a long explainer, a blog and a portfolio feel like one site.',
        ads: [
          ['geha-fed', 23, 62, 322, 500, 'The Federal Opportunity'],
          ['geha-res', 359, 62, 322, 500, 'Resources'],
          ['geha-port', 695, 62, 322, 371, 'Portfolio']
        ]
      },
      {
        h: 'The small screens count too',
        p: 'The menu becomes a full page of large links, and even the 404 leads people back home.',
        ads: [
          ['geha-menu-m', 270, 62, 243, 500, 'Menu'],
          ['geha-404-m', 527, 62, 243, 500, '404']
        ]
      }
    ],
    result: 'The client loved the finished design, and has brought me onto new work since.'
  },
  {
    id: 'bagel',
    name: 'The Bagel Group',
    summary: 'I designed the website for a new design agency that doesn’t take itself too seriously.',
    facts: { Role: 'Main designer', Client: 'The Bagel Group', Deliverables: 'Website design' },
    challenge: 'The client was starting an agency and wanted a site that looked different from the rest.',
    choices: [
      { h: 'Drawn by hand, on purpose', p: 'We played off the name. Hand-drawn people and a paper feel set it apart from stock-photo sites.', at: 0.195 },
      {
        h: 'Services in three groups',
        p: 'Strategy, research and results turn a long list into something a buyer can take in quickly.',
        ads: [['bagel-services', 23, 160, 994, 298, 'Services', 'flat']]
      },
      {
        h: 'A contact form worth filling in',
        p: 'It mattered a lot to the client, so it gets its own scene and asks what people need and can spend.',
        ads: [['bagel-contact', 192, 37, 656, 526, 'Contact section', 'flat']]
      }
    ],
    result: 'The client loved it. The site was built as designed, and the agency brought in more clients.'
  },
  {
    id: 'esea',
    name: 'ESL and ESEA',
    summary: 'I designed campaign graphics for ESL and ESEA, with sponsors like Chipotle and Mountain Dew.',
    facts: { Role: 'Web and UI/UX designer', Client: 'ESL and ESEA', Deliverables: 'Web ads and stream graphics' },
    challenge: 'The challenge was to keep each brand the way people knew it, and still add my own design flair.',
    choices: [
      {
        h: 'Two brands, one picture',
        p: 'The arena sits on top of Chipotle’s food photography, so the sponsor feels part of the event.',
        zoom: [377, 165, 1.8]
      },
      {
        h: 'A schedule you read at a glance',
        p: 'Three match nights sit on one line, so fans know when to watch. The channel name is the largest.',
        zoom: [377, 435, 1.8]
      },
      { h: 'Lead with the offer', p: 'The prize money comes first, so the reason to click is clear. In-game items stand out on black.', zoom: [678, 190, 1.8] }
    ],
    result: 'The graphics ran as web ads on the parent company’s sites and on Twitch streams.'
  },
  {
    id: 'live-free',
    name: 'Live Free',
    summary: 'I designed the App Store images for an app that helps people count their days and stay sober.',
    facts: { Role: 'Graphic designer', Client: 'Live Free', Deliverables: 'App Store graphics' },
    challenge: 'Someone looking for support should feel welcome and understand the app within a few seconds.',
    choices: [
      { h: 'One number to hold on to', p: 'The day count is the largest thing on the phone, so progress is what people see first.', zoom: [387, 360, 1.45] },
      { h: 'A gentle first impression', p: 'Soft greens, blues and peach with loose line drawings keep a hard subject calm.', zoom: [387, 300, 1.12] },
      {
        h: 'Every feature at a glance',
        p: 'Six features share one screen, each with an icon and a few words, so it’s quick to take in.',
        zoom: [786, 300, 1.4]
      }
    ],
    result: 'The app made it to the App Store. The client was happy, and the design makes it feel calm and inviting.'
  },
  {
    id: 'iris',
    name: 'IRIS',
    summary: 'I turned a 15-page brand strategy into one home page, as a design exercise.',
    facts: { Role: 'Web designer', Client: 'Design exercise', Deliverables: 'Home page design' },
    challenge: 'The strategy said a lot. The page had to tell that story clearly, and feel like a brand to trust.',
    choices: [
      { h: 'The slogan leads', p: 'Rings echo out from “Start small, scale smart,” around a person working with live data.', zoom: [752, 285, 1.75] },
      {
        h: 'Purpose first, mission last',
        p: 'In between, six core areas to click into, with photos the audience can see themselves in.',
        at: 0.285,
        zoom: [752, 315, 1.75]
      },
      {
        h: 'Reasons to count on them',
        p: 'Brand values and personal traits share one section, so people feel confident investing.',
        at: 0.685,
        zoom: [752, 315, 1.75]
      }
    ],
    result: 'Strategy became a story: what IRIS does, why to trust it and how to get started.'
  },
  {
    id: 'jhc',
    name: 'Joseph Hollander &amp; Craft',
    summary: 'I gave a busy law firm homepage direction, clarity and a new logo, as a design exercise.',
    facts: { Role: 'Web designer', Client: 'Design exercise', Deliverables: 'Page redesign and logo' },
    challenge: 'The old homepage was split into blocks that all competed, so it was hard to know where to look.',
    choices: [
      { h: 'One message, one clear next step', p: 'One headline and one main button, so no guessing.', zoom: [752, 221, 1.8] },
      {
        h: 'Clear about who they are',
        p: 'Quality, integrity, progress and success rate share one card, right below the opening photo.',
        zoom: [752, 421, 1.8]
      },
      {
        h: 'Respected colors, a logo you can read',
        p: 'Navy and gold feel established. The logo is modern and legible, with J, H and C as a column.',
        ads: [['jhc-logo', 100, 114, 840, 401, 'New logo', 'flat']]
      }
    ],
    result: 'A busy homepage now has direction and clarity.'
  },
  {
    id: 'coachnow',
    name: 'CoachNow Analyze',
    summary: 'As a contractor, I designed this Instagram ad for CoachNow’s video and image analysis tool.',
    facts: { Role: 'Graphic designer', Client: 'CoachNow', Deliverables: 'Social ad' },
    challenge: 'People scroll past ads quickly, so this one had to show what the tool does right away.',
    choices: [
      { h: 'Show it working', p: 'Joint markers and lines sit right on the runner, so you see the analysis before you read about it.', zoom: [650, 330, 1.5] },
      { h: 'Open with a question', p: 'The headline asks what every athlete wants, and one short line answers it.', zoom: [420, 180, 1.7] },
      { h: 'Break the frame', p: 'The runner steps out of the red circle, which gives a still picture some speed.', zoom: [560, 260, 1.2] }
    ],
    result: 'One still picture explains a video tool before anyone reads the text.'
  },
  {
    id: 'accountable',
    name: 'Accountable',
    summary: 'I designed two brochures for a service that supports people in recovery after treatment.',
    facts: { Role: 'Graphic designer', Client: 'Accountable', Deliverables: 'Print brochures' },
    challenge: 'Leaving treatment is a fragile time. The brochures had to feel caring and still answer practical questions.',
    choices: [
      {
        h: 'Say what they’re thinking',
        p: 'The dark panel names four worries people have after treatment, so they feel understood first.',
        ads: [['fold-out', 180, 33, 680, 526, 'Tri-fold, outside', 'flat']]
      },
      {
        h: 'Plans you can compare',
        p: 'All three plans share one layout, and an outline points out the most popular one.',
        ads: [['fold-in', 180, 33, 680, 526, 'Tri-fold, inside', 'flat']]
      },
      {
        h: 'Three steps, three icons',
        p: 'The testing brochure walks through the process in order, so people know what comes next.',
        ads: [
          ['card-front', 270, 38, 243, 524],
          ['card-back', 527, 38, 243, 524]
        ]
      }
    ],
    result: 'It’s part of a long partnership. I’ve now worked with this client across five companies.'
  },
  {
    id: 'accountable-app',
    name: 'Accountable app',
    summary: 'I redesigned the recovery app Accountable’s members use for testing, coaching and daily support.',
    facts: { Role: 'Product designer', Client: 'Accountable', Deliverables: 'App redesign, design system' },
    challenge: 'What people used most was scattered. My job was to simplify the app, not add new features.',
    choices: [
      {
        h: 'Every test in one place',
        p: 'Testing is what people open the app for. Two tabs and a buried history page are now one screen.',
        screens: ['acc-old-bac', 'acc-old-center', 'acc-old-history', 'acc-tests'],
        tags: ['Before', 'Before', 'Before', 'After']
      },
      {
        h: 'Warmth starts with people',
        p: 'Photos of people make the app inviting and remind members they have support. The client loved it.',
        screens: ['acc-welcome-before', 'acc-welcome'],
        tags: ['Before', 'After']
      },
      {
        h: 'Plans side by side',
        p: 'Three separate cards became one table, so you can compare every plan before you choose.',
        screens: ['acc-plan-before', 'acc-plan'],
        tags: ['Before', 'After']
      }
    ],
    result: 'About 80 screens now share one design system, and the finished design is with their developers.'
  },
  {
    id: 'hoag',
    name: 'Hoag Foothill Ranch',
    summary: 'I designed a new app for Hoag’s Foothill Ranch health center, made to help people get healthy.',
    facts: { Role: 'Web and UI/UX designer', Client: 'Hoag', Deliverables: 'Mobile app design' },
    challenge: 'Hoag was introducing the Biocircuit. The app had to explain it and invite people to try it.',
    choices: [
      {
        h: 'A home screen worth reopening',
        p: 'A greeting, the weather, short reads and videos make it feel like wellness, not a hospital visit.',
        zoom: [360, 190, 1.8]
      },
      { h: 'The new program stands out', p: 'The page switches to Biocircuit yellow, so it feels like its own place inside the app.', zoom: [680, 190, 1.8] },
      { h: 'Learn, then act', p: 'A short video comes first, then the benefits, then one clear button to see the programs.', zoom: [680, 420, 1.8] }
    ],
    result: 'The app was released, and it gave me my first real experience designing for mobile.'
  },
  {
    id: 'cardstack',
    name: 'Cardstack',
    summary: 'I designed a refresh that moved a Web3 software company’s blog off Medium and onto its own site.',
    facts: { Role: 'Web and UI/UX designer', Client: 'Cardstack', Deliverables: 'Blog index and article page' },
    challenge: 'The blog lived on Medium, apart from Cardstack’s own site, with a big banner ahead of any story.',
    choices: [
      { h: 'Stories come first', p: 'One featured story leads, with search, topics and a grid view right below it.', zoom: [752, 285, 1.75] },
      {
        h: 'A template, not a page',
        p: 'Author, reading time, headings and images all have a place, so writers can publish without a designer.',
        page: 'card-post'
      },
      { h: 'True to the brand', p: 'I worked with their main designer and brand guidelines. Teal marks topics and actions.', at: 0.27, zoom: [752, 315, 1.75] }
    ],
    result: 'A blog that looks like part of Cardstack’s own site, with the stories up front.'
  },
  {
    id: 'appriver',
    name: 'AppRiver',
    summary: 'I designed and coded a new website for an email security company, from the ground up.',
    facts: { Role: 'Web designer', Client: 'AppRiver', Deliverables: 'Website design and front-end code' },
    challenge: 'The old site gave its banner, boxes, services and news similar weight, so nothing stood out.',
    choices: [
      { h: 'One line leads', p: 'The new site opens with a single message, and the main menu went from six links to four.', zoom: [752, 285, 1.75] },
      {
        h: 'Ten services, one calm list',
        p: 'Every service gets a picture and a name, so people can scan first. The detail waits a page deeper.',
        at: 0.41,
        zoom: [752, 315, 1.75]
      },
      { h: 'News has its own place', p: 'Press, blog and security reports share one set of tabs near the end of the page.', at: 0.68, zoom: [752, 315, 1.75] }
    ],
    result: 'The CEO and marketing managers loved it. It stayed live for four years, until a buyout changed the brand.'
  },
  {
    id: 'zoom',
    name: 'Zoom',
    summary: 'I redesigned the Zoom call screen on my own time, to make team calls calmer.',
    facts: { Role: 'Product designer', Client: 'Concept', Deliverables: 'Team call screen' },
    challenge: 'The old call screen felt dated and cluttered, so I took on the challenge of modernizing it.',
    choices: [
      { h: 'Know who is who', p: 'Names and job titles sit on every tile, so you always know who you’re talking to.', call: 'zoom-call' },
      { h: 'The agenda stays on screen', p: 'Today’s agenda sits under the largest tiles, so anyone who joins late can catch up.', zoom: [565, 330, 2.6] },
      {
        h: 'A place for side talk',
        p: 'The chat stays open, so people can ask a question or go off topic without interrupting.',
        ads: [['zoom-chat', 340, 32, 360, 535]]
      }
    ],
    result: 'People, the agenda and the chat share one calm screen. Decluttering makes me happy as a designer.'
  },
  {
    id: 'bank',
    name: 'Bank of America',
    summary: 'I redesigned the Bank of America app so the balance comes first and the rest is easy to scan.',
    facts: { Role: 'Product designer', Client: 'Concept', Deliverables: 'App screens' },
    challenge: 'I use this app all the time, so I was my own case study. What I needed was lost in a long list.',
    choices: [
      { h: 'One number leads', p: 'The balance is the largest thing on screen, because that’s what people open the app to check.', zoom: [680, 262, 1.8] },
      { h: 'Payments you recognize', p: 'Each payment shows the store logo and the place, so a charge is easy to recognize.', zoom: [680, 385, 1.8] }
    ],
    result: 'The balance, payments and main actions share one screen. It’s the banking app I wanted to use.'
  },
  {
    id: 'nfl',
    name: 'NFL',
    summary: 'I redesigned NFL.com on my own, so fans can follow every score while they read.',
    facts: { Role: 'Web designer', Client: 'Design exercise', Deliverables: 'Homepage redesign' },
    challenge: 'The old homepage packed team logos, menus and headlines into one narrow column of small type.',
    choices: [
      {
        h: 'Scores in their own column',
        p: 'Every game of the week runs down the left side, so fans check scores without leaving the news.',
        zoom: [752, 315, 1.75]
      },
      { h: 'One simple menu', p: 'Seven tabs cover what fans come for, and everything else waits behind one menu button.', page: 'nfl-menu' },
      { h: 'The talk beside the news', p: 'Posts and photos from reporters and players run right next to the stories.', at: 0.3, zoom: [752, 315, 1.75] }
    ],
    result: 'Fans don’t have to hunt anymore. Scores, news and social posts each have one clear place.'
  },
  {
    id: 'esea-site',
    name: 'ESEA',
    summary: 'I redesigned a Counter-Strike league’s site around one goal: getting players into the new season.',
    facts: { Role: 'Web designer', Client: 'Design exercise', Deliverables: 'Homepage redesign' },
    challenge: 'On the old homepage, the new season was a few small headlines among menus, clips and stats.',
    choices: [
      { h: 'One clear way in', p: 'The new season, the prize money and the sign-up button sit together in the center.', zoom: [752, 315, 1.75] },
      { h: 'Results across the top', p: 'Match scores run along the top of the page, with the map and both teams for each one.', page: 'esea-page' },
      {
        h: 'One set of tabs for the rest',
        p: 'News, the forum, stats, the league and downloads share one calm space further down.',
        at: 0.5,
        zoom: [752, 315, 1.75]
      }
    ],
    result: 'New players see how to join first, and regulars still find their forum and stats.'
  },
  {
    id: 'appriver-ads',
    name: 'AppRiver ads',
    summary: 'I designed web ads for an email security company, from partner offers to Office 365.',
    facts: { Role: 'Web and graphic designer', Client: 'AppRiver', Deliverables: 'Web ads' },
    challenge: 'A web ad is small and easy to skip, so the offer had to be clear at a glance.',
    choices: [
      { h: 'Lead with the promise', p: 'The 100% guarantee is the largest thing in the ad, so it gets read first.', ads: [['ar-shake', 220, 47, 600, 506]] },
      {
        h: 'Fit the shape',
        p: 'The wide banner reads left to right and the squarer ads top to bottom, so each one reads fast.',
        ads: [['ar-wide', 23, 229.5, 994, 141]]
      },
      {
        h: 'Same frame, new color',
        p: 'Each Office 365 benefit has its own color. The frame never changes, so they read as one set.',
        ads: [
          ['ad-easy', 168, 38, 524, 524],
          ['ad-simple', 706, 38, 165, 165],
          ['ad-security', 706, 217.5, 165, 165],
          ['ad-support', 706, 397, 165, 165]
        ]
      }
    ],
    result: 'The ads ran every quarter, and the marketing team loved the designs.'
  }
];

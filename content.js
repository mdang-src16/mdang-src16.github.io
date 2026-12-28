/* All the words on the home page, section by section. Projects live in projects.js.
   Text inside {{ }} shows as a dashed note for Michael to fill in. */
const SITE = {
  hero: {
    title: 'Details make<br>the design.',
    sub: 'Built on creative thinking, technical versatility, <br>discipline, and an efficient process.',
    role: 'Product designer across web, UI/UX and AI'
  },
  skills: {
    label: 'Skills',
    title: 'Driven by<br>what’s needed.',
    text: 'Every challenge is different, so I don’t rely on one way of working. I adapt my approach to the problem and stay flexible as it evolves.',
    list: [
      { name: 'Discovery', text: 'User research, usability testing, requirements gathering, UX strategy, information architecture, and sitemaps.' },
      {
        name: 'Design',
        text: 'Product design, web design, UI/UX, graphic design, campaign graphics, user flows, wireframes, prototyping, and design systems.'
      },
      {
        name: 'Production',
        text: 'Responsive web builds, CMS setup and theme customization, e-commerce setup, developer handoff, quality checks, and site launches.'
      },
      {
        name: 'AI',
        text: 'AI prototyping, design exploration, design-to-code workflows, AI-assisted builds, prompt and context engineering, reusable skills, and tool integrations.'
      },
      {
        name: 'Tools',
        text: 'Figma, Claude Code, Adobe Creative Cloud, Webflow, WordPress, Shopify, HTML, CSS, Jira, Notion, and Slack.'
      }
    ]
  },
  timeline: {
    label: 'Experience',
    number: '17',
    caption: 'Years in design',
    title: 'Growing with<br>every role.',
    lead: 'My work started in graphic design and grew into web, UI/UX and product design. Today I’m also using AI to go from idea to working app in less time.',
    text: 'Nothing I’ve learned gets left behind. Each job sharpened how I see a problem, and each new skill gives me another way to solve it.',
    from: 2004,
    /* From the resume. The timeline ends at today's date by itself, and so does the job marked now. from and to place the bar, as a year plus months out of 12. dates is what people read.
       row is the line the job sits on. Two jobs at the same time go on different rows.
       color comes from each company's logo or site. */
    jobs: [
      {
        name: 'Compu-Graphix',
        role: 'Graphic designer',
        dates: 'May 2004 to Dec 2006',
        did: 'My career started with logos and brand graphics that I printed and installed on vehicles, boats and buildings. It’s where I learned to see a design all the way through, from the first idea to the finished piece.',
        from: 2004.33,
        to: 2007,
        row: 0,
        color: '#f8009b'
      },
      {
        name: 'Crawford Group',
        role: 'Web designer intern',
        dates: 'Apr to Aug 2010',
        did: 'As an intern, I made print and web ads, helped research and develop campaigns, and kept the company website up to date alongside other designers. It was my first step from print into web design, and it set the direction for everything I’ve done since.',
        from: 2010.25,
        to: 2010.67,
        row: 1,
        color: '#ff8a1f'
      },
      {
        name: 'Three Five Two',
        role: 'Web designer',
        dates: 'Aug 2011 to Dec 2012',
        did: 'I guided web projects from start to finish, from sitemaps and wireframes to final designs in the company’s CMS. That work taught me to get a site’s structure right before thinking about how it looks.',
        from: 2011.58,
        to: 2013,
        row: 0,
        color: '#1a7ff0'
      },
      {
        name: 'AppRiver',
        role: 'Web and graphic designer',
        dates: 'Jun 2014 to Jun 2017',
        did: 'The company website was mine from design to front-end code. My marketing work ranged from ads to co-branded materials, and I helped build the design system. Keeping one brand consistent across all of it became second nature.',
        from: 2014.42,
        to: 2017.42,
        row: 0,
        color: '#00a0b0'
      },
      {
        name: 'ESL Gaming',
        role: 'Web and UI/UX designer',
        dates: 'Jun 2017 to Dec 2023, part time',
        did: 'My time at ESL was split between user flows and prototypes for the Badlion desktop app, web pages for ESEA, and promo graphics for marketing campaigns. Over those six years, product design became the center of what I do.',
        from: 2017.42,
        to: 2024,
        row: 1,
        color: '#12f206'
      },
      {
        name: 'Echobind',
        role: 'Web and UI/UX designer',
        dates: 'Sep 2019 to Dec 2021',
        did: 'This is when I started doing more mobile UI/UX, and the Hoag app was a big part of that. I took designs from user flows to tested prototypes, along with a website refresh and marketing pieces. Running user research taught me to let users shape the design.',
        from: 2019.67,
        to: 2021.92,
        row: 0,
        color: '#42be9f'
      },
      {
        name: 'Cardstack',
        role: 'Web and UI/UX designer',
        dates: 'Dec 2021 to Apr 2024',
        did: 'I moved between desktop apps, the Card Wallet mobile app, a blog refresh and the design system. I also handled a lot of internal design, keeping every piece true to the brand guidelines. It got me thinking in systems instead of single screens.',
        from: 2021.92,
        to: 2024.25,
        row: 0,
        color: '#00ebe5'
      },
      {
        name: 'SRC16',
        now: true,
        role: 'Product designer across web, UI/UX and AI',
        dates: 'Apr 2024 to now',
        did: 'Contract work brings it all together, from graphic design and web to UI/UX, product design and now AI. Having that full range means I can step in wherever I’m needed. I’m still adding to it, and every project teaches me something I can use on the next.',
        from: 2024.25,
        row: 0,
        color: 'var(--grad)'
      }
    ]
  },
  side: {
    label: 'Work',
    title: 'Every piece<br>has a purpose.',
    text: [
      'I’m drawn to what a design could become. Sometimes that means improving what exists, and other times starting fresh.',
      'Either way, it takes creative problem solving and thoughtful choices, so the design looks good and makes sense.'
    ],
    /* One entry per piece, in the order shown. The kinds of pictures (page, call, screens, ads) are explained in app.js. */
    groups: ['Product', 'Web', 'Graphic'],
    list: [
      {
        group: 'Product',
        name: 'Jspec Touring',
        screens: ['book-home', 'book-search'],
        kind: 'Mobile app, concept',
        head: 'Pick your exact car.',
        text: ['A car rental app for enthusiasts. I designed every screen, then used AI to build it into a working app.'],
        story: {
          'The idea': 'Rental sites promise a type of car. This app shows the exact car, its specs and the full price before you book.',
          'The process': 'I mapped the whole trip, compared five car cards and five home colors, then built one design system to hold it together.'
        },
        case: 'booking'
      },
      {
        group: 'Product',
        name: 'Accountable',
        screens: ['acc-home-before', 'acc-home'],
        tags: ['Before', 'After'],
        kind: 'App redesign',
        head: 'What matters today comes first.',
        text: ['I redesigned a recovery support app to be easier to use, with photos of people that add warmth and support.'],
        story: {
          Before: 'Eleven stacked cards all looked equally important, and pages people relied on were buried in a settings menu.',
          After: 'The two things people tapped most come first, buried pages are one tap away, and the screen is less than half as long.'
        },
        case: 'accountable-app'
      },
      {
        group: 'Product',
        name: 'Hoag',
        screens: ['hoag-home', 'hoag-bio'],
        kind: 'Mobile app',
        head: 'An app to help you get healthy.',
        text: ['I designed a new app for a Hoag health center that was introducing a guided workout, the Biocircuit.'],
        story: {
          'The idea': 'Give people a reason to open it every day, with short reads, videos and a friendly local greeting.',
          'The design': 'The Biocircuit gets its own color and page. A video explains it first, then one clear button leads to the programs.'
        },
        case: 'hoag'
      },
      {
        group: 'Product',
        name: 'Zoom',
        ads: [
          ['zoom-before', 23, 172, 403, 276, 'Before'],
          ['zoom-call', 442, 172, 575, 276, 'After']
        ],
        kind: 'App redesign, concept',
        head: 'A calmer way to meet.',
        text: ['I redesigned the Zoom call to cut the clutter and keep people, the agenda and the chat together.'],
        story: {
          Before: 'Everyone sat in the same small tile, eleven controls lined the bottom, and the chat stayed behind a button.',
          After: 'Two people get more room, every tile shows a name and a role, and the agenda and chat stay in view.'
        },
        case: 'zoom'
      },
      {
        group: 'Product',
        name: 'Bank of America',
        screens: ['bank-before', 'bank-home'],
        tags: ['Before', 'After'],
        kind: 'App redesign, concept',
        head: 'The balance, then the rest.',
        text: ['I use this app all the time and had real pain points with it, so I redesigned it around what matters most.'],
        story: {
          Before: 'Every account, link and offer had the same weight, so the balance was one more line in a long list.',
          After: 'One large number leads. Recent payments sit right below it, each with a logo and a place you recognize.'
        },
        case: 'bank'
      },
      {
        group: 'Web',
        name: 'GEHA Ventures',
        ads: [
          ['geha-page', 23, 62, 750, 500, 'Desktop'],
          ['geha-home-m', 789, 62, 228, 500, 'Phone']
        ],
        kind: 'Full website design',
        head: 'A full redesign for a whole division.',
        text: ['I designed the full website for a federal health association’s venture arm, down to the 404 page.'],
        story: {
          Desktop: 'Eight pages share one grid, one type scale and one set of parts, so every inner page feels like the same site.',
          Phone: 'Every page has its own phone design. Text stays easy to read, and the menu fills the screen.'
        },
        case: 'geha'
      },
      {
        group: 'Web',
        name: 'The Bagel Group',
        page: 'bagel-page',
        kind: 'Full website design',
        head: 'Serious work, playful brand.',
        text: ['I designed the website for a new design and development agency that wanted to stand out.'],
        story: {
          'The idea': 'We played off the name and gave the site a paper feel, like ideas sketched out by hand.',
          'The design': 'Hand-drawn people take the place of stock photos, and the contact form gets as much care as the first screen.'
        },
        case: 'bagel'
      },
      {
        group: 'Web',
        name: 'Joseph Hollander &amp; Craft',
        tab: 'JHC',
        ads: [
          ['jhc-before', 23, 97, 490, 436, 'Before'],
          ['jhc-after', 527, 97, 490, 436, 'After']
        ],
        kind: 'Website, design exercise',
        head: 'Same firm, clearer first look.',
        text: ['I took on a design exercise to give a busy law firm homepage direction, clarity and one next step.'],
        story: {
          Before: 'The homepage was fragmented. A side menu, a contact bar, two photos, three buttons and two slogans all competed.',
          After: 'One message and one main button lead. Navy, gold and a modern logo make it a firm you respect.'
        },
        case: 'jhc'
      },
      {
        group: 'Web',
        name: 'IRIS',
        ads: [
          ['iris-before', 23, 97, 490, 436, 'Before'],
          ['iris-page', 527, 97, 490, 436, 'After']
        ],
        kind: 'Website, design exercise',
        head: 'Fifteen pages, one clear story.',
        text: ['I turned a long brand strategy into a home page for an industrial analytics company, as a design exercise.'],
        story: {
          Before: 'It opens with a broad promise. The slogan, “Start small, scale smart,” waits until you scroll.',
          After: 'The slogan leads, and widening rings bring it to life. Purpose, six core areas and mission follow.'
        },
        case: 'iris'
      },
      {
        group: 'Web',
        name: 'Cardstack',
        ads: [
          ['card-before', 23, 97, 490, 436, 'Before'],
          ['card-page', 527, 97, 490, 436, 'After']
        ],
        kind: 'Blog refresh',
        head: 'Stories that are easy to get around.',
        text: ['I designed a refresh for a Web3 software company that moved its writing off Medium and onto its own site.'],
        story: {
          Before: 'It lived on Medium. A full-width banner filled the first screen, and the stories waited below it.',
          After: 'One story leads, with search and topics close by. It sits under Cardstack’s own menu and follows their brand.'
        },
        case: 'cardstack'
      },
      {
        group: 'Web',
        name: 'AppRiver',
        ads: [
          ['app-before', 23, 97, 490, 436, 'Before'],
          ['app-page', 527, 97, 490, 436, 'After']
        ],
        kind: 'Website redesign',
        head: 'One message first.',
        text: [
          'I enjoy taking a busy old site and making it easier to use. For AppRiver, that meant a whole new website, which I designed and built from the ground up.'
        ],
        story: {
          Before: 'The old site crowded its menu, banner, feature boxes, services, news and a customer quote onto the first screen.',
          After:
            'The new site leads with one message. The menu went from six links to four, ten services sit in one list, and all the news shares one set of tabs.'
        },
        case: 'appriver'
      },
      {
        group: 'Web',
        name: 'NFL',
        ads: [
          ['nfl-before', 23, 97, 490, 436, 'Before'],
          ['nfl-page', 527, 97, 490, 436, 'After']
        ],
        kind: 'Website, design exercise',
        head: 'Scores that never leave the page.',
        text: ['I refreshed NFL.com to give scores, news and social posts their own clear place.'],
        story: {
          Before: 'Every team logo, fifteen menu links, a list of headlines and a columnist all shared the first screen.',
          After: 'One big story leads. Scores run down the left side, seven tabs replace the long menu, and social posts sit on the right.'
        },
        case: 'nfl'
      },
      {
        group: 'Web',
        name: 'ESEA',
        ads: [
          ['esea-before', 23, 97, 490, 436, 'Before'],
          ['esea-page', 527, 97, 490, 436, 'After']
        ],
        kind: 'Website, design exercise',
        head: 'One clear way into the league.',
        text: ['I refreshed ESEA, a Counter-Strike league, around getting players into the new season.'],
        story: {
          Before: 'Three columns of small boxes held the menu, headlines, clips, stats and an eight-step welcome list.',
          After: 'The new season, the prize money and one button lead. Results run along the top, and the rest shares one set of tabs.'
        },
        case: 'esea-site'
      },
      {
        group: 'Graphic',
        name: 'ESL and ESEA',
        ads: [
          ['ad-esl', 226, 38, 302, 255],
          ['ad-twitch', 226, 307, 302, 255],
          ['ad-esea', 542, 38, 272, 524]
        ],
        kind: 'Web ads',
        head: 'Made for game day.',
        text: ['I designed campaign graphics for esports events and sponsors like Chipotle and Mountain Dew.'],
        story: {
          'The idea': 'Keep each brand the way people know it, and still add my own design flair.',
          'The design': 'The game and the sponsor share one picture, and the schedule or the prize is easy to read at a glance.'
        },
        case: 'esea'
      },
      {
        group: 'Graphic',
        name: 'Live Free',
        ads: [
          ['free-1', 128, 38, 252, 524],
          ['free-2', 394, 38, 252, 524],
          ['free-3', 660, 38, 252, 524]
        ],
        kind: 'App Store graphics',
        head: 'Every day counts.',
        text: ['I designed App Store images for an app that helps people count their days and stay sober.'],
        story: {
          'The idea': 'Someone looking for support should feel welcome within seconds and understand what the app does.',
          'The design': 'Soft colors and loose line drawings keep it calm. The day count leads, and each feature gets just a few words.'
        },
        case: 'live-free'
      },
      {
        group: 'Graphic',
        name: 'Accountable',
        ads: [
          ['fold-out', 102.5, 34, 335, 259],
          ['fold-in', 102.5, 307, 335, 259],
          ['card-front', 451.5, 34, 236, 532],
          ['card-back', 701.5, 34, 236, 532]
        ],
        kind: 'Print, brochures',
        head: 'Support you can hold.',
        text: ['I designed two brochures for Accountable, which supports people in recovery after treatment.'],
        story: {
          'The idea': 'Leaving treatment is a fragile time, so both open with a person instead of a price list.',
          'The design': 'The tri-fold names the worries people have, then shows the plans. The testing brochure explains the process in three steps.'
        },
        case: 'accountable'
      },
      {
        group: 'Graphic',
        name: 'CoachNow',
        ads: [['ad-coach', 258, 38, 524, 524]],
        kind: 'Social ad',
        head: 'The product, in motion.',
        text: ['I designed an Instagram ad for CoachNow Analyze that shows how the tool works at a glance.'],
        story: {
          'The idea': 'People scroll past ads quickly, so the picture had to explain the tool before the words do.',
          'The design': 'Joint markers sit right on the runner, who steps out of a red circle, so a still picture has some speed.'
        },
        case: 'coachnow'
      },
      {
        group: 'Graphic',
        name: 'AppRiver',
        ads: [
          ['ar-wide', 80, 103, 880, 126],
          ['ar-shake', 80, 243, 299.6, 253],
          ['ar-csp', 393.6, 243, 299.6, 253],
          ['ad-easy', 707.2, 243, 253, 253]
        ],
        kind: 'Web ads',
        head: 'Small space, clear promise.',
        text: ['I designed web ads for AppRiver, from partner offers to its Office 365 campaign.'],
        story: {
          'The idea': 'A web ad gets a glance at best, so each one makes a single promise and keeps the words short.',
          'The design': 'The logo and the message stay easy to find in every shape, and the Office 365 set shares one frame.'
        },
        case: 'appriver-ads'
      }
    ]
  },
  links: { linkedin: 'https://linkedin.com/in/mdang824' },
  contact: { email: 'mdang515@gmail.com', title: 'Let’s talk.', text: 'I’m open to in-house and agency roles, remote or local.' }
};
/* Phone screens that scroll: the parts that stay in place, in pixels of the picture.
   top: how tall the header is. bar: where the bottom bar starts. pill: a floating bar instead, as [left, top, right, bottom]. */
const PINS = {
  'book-home': { pill: [90, 3469, 690, 3603] },
  'book-search': { pill: [90, 4383, 690, 4517] },
  'acc-home-before': { top: 183, bar: 6262 },
  'acc-home': { top: 184, bar: 2472 },
  'acc-tests': { top: 189, bar: 1841 },
  'acc-plan-before': { top: 112, bar: 1840 }
};
/* Width and height of each picture in the img folder. Add a line when you add a picture. */
const SIZES = {
  'acc-home-before': [780, 6428],
  'acc-home': [780, 2647],
  'acc-welcome-before': [804, 1792],
  'acc-welcome': [804, 1748],
  'acc-plan-before': [804, 2223],
  'acc-plan': [804, 1740],
  'acc-old-bac': [804, 1795],
  'acc-old-center': [804, 1795],
  'acc-old-history': [804, 1795],
  'acc-tests': [804, 2022],
  'ar-wide': [2184, 270],
  'ar-shake': [1008, 840],
  'ar-csp': [900, 750],
  'app-before': [1160, 980],
  'nfl-before': [876, 741],
  'esea-before': [876, 741],
  'jhc-before': [1555, 1354],
  'jhc-after': [1440, 1475],
  'jhc-logo': [1960, 936],
  'card-front': [1100, 2475],
  'card-back': [1100, 2475],
  'fold-out': [2400, 1855],
  'fold-in': [2400, 1855],
  'iris-before': [1555, 1300],
  'iris-page': [1440, 3632],
  'ad-coach': [1080, 1080],
  'free-1': [310, 671],
  'free-2': [309, 671],
  'free-3': [310, 671],
  'ad-easy': [580, 580],
  'ad-esea': [260, 520],
  'ad-esl': [300, 250],
  'ad-security': [180, 179],
  'ad-simple': [179, 179],
  'ad-support': [179, 179],
  'ad-twitch': [300, 250],
  'app-page': [1218, 3084],
  'bagel-page': [1920, 4764],
  'bagel-contact': [1460, 1170],
  'bagel-services': [1160, 348],
  'bank-home': [1000, 2000],
  'book-flow': [1576, 3078],
  'book-brand': [760, 1890],
  'book-parts': [760, 4104],
  'book-logo': [920, 1816],
  'book-cards': [398, 2096],
  'book-color': [438, 2257],
  'book-home': [780, 3660],
  'book-search': [780, 4574],
  'card-before': [1551, 1338],
  'card-page': [1920, 2745],
  'card-post': [1920, 3761],
  'esea-page': [1220, 2020],
  'geha-page': [1920, 7720],
  'geha-home-m': [477, 10320],
  'geha-about': [1197, 2488],
  'geha-about-m': [477, 6874],
  'geha-fed': [767, 2701],
  'geha-res': [767, 1111],
  'geha-port': [767, 832],
  'geha-menu-m': [477, 1036],
  'geha-404-m': [477, 1537],
  'hoag-bio': [1000, 2165],
  'hoag-home': [1000, 2165],
  'nfl-menu': [1450, 1080],
  'nfl-page': [1220, 1500],
  'zoom-before': [1286, 808],
  'bank-before': [900, 1407],
  'zoom-call': [2400, 1062],
  'zoom-chat': [716, 1064]
};

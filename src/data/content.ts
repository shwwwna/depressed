// All the words on the site live here, so they can be reviewed and edited in one place.
// Scripture is referenced by its key in esv.json (fetched by scripts/fetch-esv.mjs).

// Steps drawn from a named therapy carry a small "From CBT" (etc.) tag that links to the
// explanation on the About page. Every method here needs a paragraph there.
export type Method =
  | 'CBT'
  | 'DBT'
  | 'ACT'
  | 'MBCT'
  | 'CFT'
  | 'IPT'
  | 'BA'
  | 'PST'
  | 'MCT'
  | 'RCBT'
  | 'logotherapy'
  | 'somatic therapy'
  | 'art therapy'
  | 'dance therapy'
  | 'music therapy';

// Headings on /things-to-try/by-method/, in the order they appear (the same as on the About page).
// A method with nothing in `library` is left off that page.
export const methods: { from: Method; name: string; line: string }[] = [
  { from: 'CBT', name: 'CBT', line: 'Cognitive behavioural therapy: how thoughts, feelings and actions feed each other.' },
  { from: 'DBT', name: 'DBT', line: 'Dialectical behaviour therapy: getting through strong feelings without making things worse.' },
  { from: 'ACT', name: 'ACT', line: 'Acceptance and commitment therapy: holding painful thoughts more loosely instead of arguing with them.' },
  { from: 'MBCT', name: 'MBCT', line: 'Mindfulness-based cognitive therapy: noticing thoughts and feelings early, without getting pulled under.' },
  { from: 'CFT', name: 'CFT', line: 'Compassion-focused therapy: meeting your own pain with warmth instead of criticism.' },
  { from: 'IPT', name: 'IPT', line: 'Interpersonal therapy: how low mood connects with relationships and big changes.' },
  { from: 'BA', name: 'BA', line: 'Behavioural activation: small, meaningful things before the motivation arrives.' },
  { from: 'PST', name: 'PST', line: 'Problem-solving therapy: breaking an overwhelming problem into steps.' },
  { from: 'MCT', name: 'MCT', line: 'Metacognitive therapy: how you relate to worrying and going over things.' },
  { from: 'RCBT', name: 'RCBT', line: 'Religiously integrated CBT: CBT that draws on your own faith.' },
  { from: 'logotherapy', name: 'Logotherapy', line: 'Finding meaning, something to live for, even when life is painful.' },
  { from: 'somatic therapy', name: 'Somatic therapy', line: 'Working with the body to notice what you feel and let it settle.' },
  { from: 'art therapy', name: 'Art therapy', line: 'Drawing and making things to express what’s hard to put into words.' },
  { from: 'dance therapy', name: 'Dance therapy', line: 'Movement to express feelings and reconnect body and mind.' },
  { from: 'music therapy', name: 'Music therapy', line: 'Listening, singing and playing music to work with mood.' },
];

// `more` is the detail behind "Read more", closed until asked for: first how to do it, then why it helps.
// Every step and item has one, so the short `body` can stay short.
export type Step = {
  title: string;
  body: string;
  more: string[];
  verse?: string;
  link?: { href: string; label: string };
  from?: Method;
  top?: boolean; // "Highly recommended": strongest evidence, or most important for staying safe (see About)
  breathe?: boolean; // shows the breathing circle (Breathe.astro): in for four, out for six
};

// Headings on the home page, in the order they appear. 'Not sure' comes first: it's for people who can't face choosing.
export const feelingGroups = ['Not sure', 'Heavy and stuck', 'Anxious or restless', 'How I see myself', 'Alone or hopeless'] as const;
export type FeelingGroup = (typeof feelingGroups)[number];

export type Feeling = {
  slug: string;
  label: string; // how it reads in the list on the home page, in the visitor's own words
  positive?: string; // the label turned positive, shown instead when the home page's "Positive wording" toggle is on. Left out for crisis feelings, so their own words can always be found
  thought: string; // the healthy, realistic thought behind `positive`, shown under it in positive wording (honest, not forced cheer)
  group: FeelingGroup; // the heading it sits under on the home page
  title: string; // the page heading
  intro: string;
  steps: Step[];
  crisis?: boolean; // about wanting to die: numbers to call come first, and the page ends on talking to someone
};

const HELP = { href: '/help/#lines', label: 'See who to call' };

// Crisis lines, shown in full on the Help and safety plan pages. Numbers marked `quick` are also shown at the top of
// the crisis feelings' pages (CrisisCall.astro). `source` is where each was last checked; it isn't shown on the site.
// Only list a number once it's confirmed: a dead line is worse than a missing one.
export type Line = {
  name: string;
  what: string;
  numbers: { label: string; dial: string; tel: string; quick?: boolean }[];
  source: string;
};

export const lines: Line[] = [
  {
    name: 'NCMH Crisis Hotline',
    what: 'National Center for Mental Health. Free, 24 hours.',
    numbers: [
      { label: 'Landline, toll free', dial: '1553', tel: '1553', quick: true },
      { label: 'Toll free', dial: '1800 1888 1553', tel: '180018881553' },
      { label: 'Smart, TNT', dial: '0919 057 1553', tel: '09190571553' },
      { label: 'Globe, TM', dial: '0917 899 8727', tel: '09178998727' },
      { label: 'Globe, TM', dial: '0966 351 4518', tel: '09663514518' },
    ],
    source: 'BusinessWorld, July 2026; 1553 also on findahelpline.com/countries/ph, checked 2026-12-22. NCMH’s own site refuses to load, so call the others to confirm.',
  },
  {
    name: 'In Touch Crisis Line',
    what: 'Free and anonymous, 24 hours.',
    numbers: [
      { label: 'Landline', dial: '(02) 8893 7603', tel: '+63288937603' },
      { label: 'Smart', dial: '0919 056 0709', tel: '09190560709', quick: true },
      { label: 'Globe', dial: '0917 800 1123', tel: '09178001123', quick: true },
      { label: 'Globe', dial: '0917 108 5412', tel: '09171085412' },
    ],
    source: 'in-touch.org/crisis-line-training, checked 2026-12-22',
  },
  {
    name: 'Hopeline',
    what: 'Natasha Goulbourn Foundation. Emotional crisis support, 24 hours.',
    numbers: [
      { label: 'Landline', dial: '(02) 8804 4673', tel: '+63288044673' },
    ],
    source: 'findahelpline.com/countries/ph, checked 2026-12-22',
    // Left out until someone calls to confirm (only in older sources): 2919 (Globe, TM, toll free), 0917 558 4673 (Globe), 0918 873 4673 (Smart).
  },
];

// Channels and accounts on the Help page, run by clinicians or mental-health organisations.
// Each handle was matched to the person or org through their own website or verified profile.
// Only accounts that had posted in the last three months are listed (checked 2026-12-10); recheck now and then
// and drop any that go quiet. Psych Hub was left out (last post August 2026), as was #MentalHealthPH's
// YouTube (last upload 2023).
export type Follow = { name: string; what: string; youtube?: string; instagram?: string };

export const follow: Follow[] = [
  {
    name: 'Your Millennial Psychologist',
    what: 'Riyan Portuguez, a Filipino psychologist, makes mental health easier to talk about.',
    youtube: 'https://www.youtube.com/@YourMillennialPsychologist',
    instagram: 'https://www.instagram.com/yourmillennialpsychologist/',
  },
  {
    name: '#MentalHealthPH',
    what: 'Philippine mental-health advocacy group. Filipino stories, events, and a directory of services near you.',
    instagram: 'https://www.instagram.com/mentalhealthph/',
  },
  {
    name: 'Dr. Tracey Marks',
    what: 'A psychiatrist explains depression, anxiety, sleep and medicine in plain words.',
    youtube: 'https://www.youtube.com/@DrTraceyMarks',
    instagram: 'https://www.instagram.com/drtraceymarks/',
  },
  {
    name: 'Dr Julie Smith',
    what: 'A clinical psychologist shares short, practical tools for hard days.',
    youtube: 'https://www.youtube.com/@DrJulie',
    instagram: 'https://www.instagram.com/drjulie/',
  },
  {
    name: 'Therapy in a Nutshell',
    what: 'Emma McAdam, a licensed therapist, teaches skills from CBT and ACT in short videos.',
    youtube: 'https://www.youtube.com/therapyinanutshell',
    instagram: 'https://www.instagram.com/therapyinanutshell/',
  },
  {
    name: 'Kati Morton',
    what: 'A licensed therapist answers questions about depression, trauma and therapy itself.',
    youtube: 'https://www.youtube.com/@KatiMorton',
    instagram: 'https://www.instagram.com/katimorton/',
  },
  {
    name: 'HealthyGamerGG',
    what: 'Dr. Alok Kanojia, a psychiatrist, talks with young people about motivation, loneliness and low mood.',
    youtube: 'https://www.youtube.com/@HealthyGamerGG',
  },
  {
    name: 'Black Dog Institute',
    what: 'A research institute focused on depression, with clear explainers drawn from its studies.',
    youtube: 'https://www.youtube.com/@blackdoginst',
    instagram: 'https://www.instagram.com/blackdoginst/',
  },
  {
    name: 'CCEF',
    what: 'Christian counsellors, including Ed Welch on depression, bringing Scripture to hard feelings.',
    youtube: 'https://www.youtube.com/@ccefcounseling',
    instagram: 'https://www.instagram.com/ccefcounseling/',
  },
];

export const feelings: Feeling[] = [
  {
    slug: 'cant-get-up',
    label: 'I can’t get out of bed',
    positive: 'I can get out of bed',
    thought: 'Getting up feels huge right now, and that’s the depression, not laziness. I don’t have to face the whole day. Sitting up counts.',
    group: 'Heavy and stuck',
    title: 'Not up yet. That’s all right.',
    intro: 'We won’t aim for a whole day. Just the next few minutes.',
    steps: [
      {
        title: 'Just sit up.',
        body: 'Not out of bed. Sit up and put your feet on the floor. That’s the whole task.',
        more: [
          'If sitting up feels like too much, start smaller. Wiggle your toes, stretch your arms above your head, roll onto your side. Then push up with your arms and swing your legs over the edge. Stay there as long as you need. There’s no timer.',
          'Depression makes every task look bigger than it is, so the trick is to shrink the task until it’s small enough to start. Sitting up changes your position and your view of the room, and that small shift often makes the next thing a little easier.',
        ],
      },
      {
        title: 'Drink some water.',
        body: 'A few sips is enough. Even Elijah, at his lowest, was told to eat and drink before anything else.',
        verse: '1 Kings 19:7',
        more: [
          'Keep a glass or bottle by the bed so it’s within reach tomorrow too. If plain water is hard, try it warm, with a squeeze of lemon, or as tea. If you can manage a bite of something, a cracker or a banana, have that too.',
          'After a night’s sleep your body is a little dry, and even mild dehydration can make tiredness, headaches and low mood worse. In 1 Kings 19, Elijah is so worn out he asks to die. God’s first answer is food, water and sleep, twice, before any conversation about what comes next.',
        ],
      },
      {
        title: 'Let some light in.',
        verse: 'Psalm 30:5',
        body: 'Open the curtains or switch on a light. Light tells your body it’s daytime.',
        more: [
          'Open the curtains wide, or sit near a window for a few minutes. If it’s still dark outside, switch on the brightest light you have. Later, if you can, step outside. Even a cloudy morning is far brighter than indoor light.',
          'Morning light is one of the main signals that sets your body clock. It tells your brain to stop making melatonin, the hormone that makes you sleepy, and to start the day. A steady body clock helps sleep, energy and mood, and depression tends to knock all three off balance.',
        ],
      },
      {
        title: 'Wash your face.',
        body: 'Cold water, ten seconds. Brushing your teeth counts too.',
        more: [
          'Splash cold water on your face, or hold a cold, wet cloth there for ten seconds. If the bathroom feels too far, a wet wipe or a glass of water by the bed will do. Brush your teeth if you can. Skip the full routine for now.',
          'Cold water on your face wakes your body up quickly. Washing is also a small act of looking after yourself, and depression tends to stop those first. Doing one, however small, is a quiet way of treating yourself as someone worth caring for.',
        ],
      },
      {
        title: 'Pick one next thing.',
        top: true,
        body: 'Clean clothes, something to eat, a minute outside. Doing it badly still counts.',
        from: 'BA',
        more: [
          'Choose something you can finish in five minutes: put on clean clothes, eat something, stand outside the door. Do it before you feel ready. When it’s done, notice that it’s done. You can stop there, or pick another.',
          'This comes from behavioural activation, one of the best-tested parts of CBT for depression. Depression makes us wait for motivation before we act, but motivation usually comes after we start. Small actions build momentum, and each one is a little proof that you can still do things.',
        ],
      },
    ],
  },
  {
    slug: 'numb',
    label: 'I feel numb, like nothing matters',
    positive: 'I can feel again, and things matter',
    thought: 'Feeling nothing is part of depression, not proof that nothing matters. Feelings often come back slowly, after small actions, not before them.',
    group: 'Heavy and stuck',
    title: 'Numb is a feeling too.',
    intro: 'You don’t have to feel better to do these. Feelings often follow actions, not the other way round.',
    steps: [
      {
        title: 'Hold something cold.',
        body: 'Ice, a cold can, cold water on your wrists. Notice exactly how it feels.',
        from: 'DBT',
        more: [
          'Hold an ice cube in your hand, press a cold drink against your neck, or run cold water over your wrists for thirty seconds. Pay close attention: is it wet, sharp, aching, tingling? Describe it to yourself in as much detail as you can. Stop if it starts to hurt.',
          'Numbness is often your mind turning the volume down on feelings that are too much. A strong, safe sensation gives your attention something definite to hold. DBT uses cold and other sharp, harmless sensations as a quick way back into the present when you feel cut off.',
        ],
      },
      {
        title: 'Name five things you can see.',
        verse: 'Psalm 46:10',
        body: 'Then four you can hear, three you can touch, two you can smell, one you can taste. Say them out loud if you can.',
        more: [
          'Go slowly. For each thing, add a detail: not just “a cup” but “a blue cup with a chip on the handle.” If you lose count, start again. It’s fine if it feels silly, or if you feel nothing while you do it.',
          'This is a grounding exercise, often called 5-4-3-2-1. Going through your senses one by one pulls your attention out of the fog and back into the room you’re in. Detail matters: the more closely you look, the more fully your mind arrives.',
        ],
      },
      {
        title: 'Tell God the truth.',
        body: 'You don’t need to feel anything to pray. “I feel nothing” is an honest prayer, and the Psalms are full of them.',
        verse: 'Psalm 13:1-2, 5',
        more: [
          'Say it however it comes: “I can’t feel you. I don’t feel anything. I’m still here.” You can say it out loud, write it down, or just think it. If you have no words at all, read Psalm 13 slowly and let it speak for you.',
          'Many of the Psalms are laments: prayers of people who felt abandoned, confused or empty, written down and kept for worship. They show that honesty with God is part of faith, not a failure of it. Psalm 13 opens with “How long?” and still ends in trust.',
        ],
      },
      {
        title: 'Move for two minutes.',
        body: 'Stretch, walk to the door and back, shake out your hands. Small movement wakes the body up.',
        more: [
          'Stand up and stretch your arms over your head. Roll your shoulders. Walk to the door and back, or up and down the stairs once. Shake your hands and feet out as if you were shaking off water. Two minutes, then stop if you want.',
          'Numbness often comes with a heavy, shut-down body. Moving raises your heart rate and breathing a little, which can make you feel more awake. It’s often easier to move your body into a different state than to think your way there.',
        ],
      },
      {
        title: 'Do one thing you used to like.',
        top: true,
        body: 'One song, one page, five minutes. You don’t have to enjoy it yet.',
        from: 'BA',
        more: [
          'Pick something small and easy to start: a favourite song, a few pages of a book you loved, a minute in the garden, a tea you like. Do it for five minutes. Afterwards, rate from 0 to 10 how much you enjoyed it, even if it’s a 1.',
          'Depression flattens pleasure, so the things you used to love feel pointless and you stop doing them, which flattens things further. Behavioural activation breaks that loop by doing them anyway. Enjoyment often comes back slowly, as a 1, then a 2. Writing the numbers down helps you notice when it does.',
        ],
      },
    ],
  },
  {
    slug: 'frozen',
    label: 'I’m frozen. I can’t move or think',
    positive: 'I can thaw out, one small movement at a time',
    thought: 'This is my body shutting down under too much stress, not laziness or weakness, and it passes. I don’t have to snap out of it. One small movement is enough for now.',
    group: 'Heavy and stuck',
    title: 'You’re not lazy. You’re frozen.',
    intro: 'Don’t try to snap out of it. We’ll thaw one notch at a time, starting with moves small enough to do lying down. Stop whenever it’s enough.',
    steps: [
      {
        title: 'Wiggle your fingers and toes.',
        body: 'Then press your feet into the floor, or the bed, for ten seconds. That’s the whole step.',
        verse: 'Psalm 40:1-2',
        from: 'somatic therapy',
        more: [
          'Start with whatever moves most easily. Curl and uncurl your fingers, wiggle your toes, roll your wrists and ankles. Then press your feet down and feel the surface push back. If you’re lying down, press your heels into the bed. Notice where your body touches something solid.',
          'When stress is too much for too long, the body can shut down: heavy limbs, a blank mind, no energy to move or speak. Some therapists call this freeze, or dorsal vagal shutdown, a term from polyvagal theory. Scientists still debate that theory, but either way, tiny movements are a gentle place to start. They ask for almost no energy and remind you that you can move.',
        ],
      },
      {
        title: 'Look slowly around the room.',
        body: 'Turn your head, not just your eyes. Let them land on three things, and name them.',
        from: 'somatic therapy',
        more: [
          'Turn your head slowly from one side to the other, then up and down. Let your eyes rest on whatever catches them: a colour, a shape, a patch of light. Name three things, out loud or in your head: “the door, a green cup, the window.” Go as slowly as you like.',
          'Somatic therapists call this orienting. Animals do it after a scare: they look around, find no danger, and settle. Taking in the room slowly helps your body register where you are and that, right now, nothing is coming at you.',
        ],
      },
      {
        title: 'Breathe out slowly, or hum.',
        body: 'Breathe in normally, then out slowly, as if through a straw. Five times. Or hum one long note.',
        more: [
          'Don’t force a big breath in. Let it come by itself, then make the breath out longer, through pursed lips. If you can, hum on the breath out: any note, for as long as it’s comfortable. Feel the buzz in your throat and chest. Five breaths is enough.',
          'A long breath out steadies your breathing. Humming adds a gentle buzz in your chest and a sound you make yourself, which some people find more waking than breathing quietly. Both take almost no energy.',
        ],
      },
      {
        title: 'Find one strong sensation.',
        body: 'A mint, something sour, a cold drink, or a warm mug in both hands. Whatever is within reach.',
        from: 'DBT',
        more: [
          'Use whatever you can get to without much effort: suck a mint or a sour sweet, bite a slice of calamansi or lemon, sip something cold, or hold a warm mug with both hands. Pay close attention to exactly how it feels: sharp, sweet, warm, tingling. Cold works for some people. If it leaves you feeling more shut down, try warmth instead.',
          'Shutdown dims your senses and your attention drifts. A clear, safe sensation gives your attention something definite to land on and pulls you back into the present. DBT uses strong, harmless sensations like these to get through moments that are too much.',
        ],
      },
      {
        title: 'Stand up and push against a wall.',
        body: 'Hands flat, push as if you could move it, for ten seconds. Rest, then do it twice more.',
        from: 'somatic therapy',
        more: [
          'Stand facing a wall with your hands flat at shoulder height. Push firmly, without straining, and feel your legs, back and arms working. Hold for ten seconds, let go, and notice what changes. If standing is too much, press your palms together in front of your chest instead.',
          'Freeze can feel like being stuck with the brakes on. Pushing gives your muscles a clear, safe job to do. Somatic therapists use pushing like this to help people feel their own strength again, and that they can act.',
        ],
      },
      {
        title: 'Text one person.',
        top: true,
        body: '“hey” is enough. You don’t have to explain. A pet, or a voice message from someone who loves you, helps too.',
        link: HELP,
        more: [
          'Pick someone safe and send anything: “hey,” an emoji, “stuck today.” If texting is too much, sit with a pet, or play a voice message or video from someone who cares about you. If you’ve been frozen like this for days, or you’re having thoughts of hurting yourself, please talk to someone today.',
          'Shutdown pulls you away from people just when they help most. Feeling connected to someone safe is one of the things that most reliably helps people feel steadier, and the smallest reach toward them counts.',
        ],
      },
      {
        title: 'Let God be patient with you.',
        body: 'He isn’t waiting for you to be strong. He knows what you’re made of.',
        verse: 'Psalm 103:14',
        more: [
          'Read the verse slowly. If you can pray, keep it short: “I’m stuck. I’m still here.” If you have no words, that’s all right. Let the verse do the talking.',
          'Psalm 103 describes God as a father who has compassion on his children, because “he knows our frame.” He doesn’t expect more from a frozen, worn-out body than it can give. Being stuck doesn’t make you a disappointment to him.',
        ],
      },
      {
        title: 'Then do one tiny thing.',
        top: true,
        body: 'Drink some water, eat something small, or wash one cup. One small win helps you stay thawed.',
        from: 'BA',
        more: [
          'Once you can move a little, pick the easiest useful thing in reach: a glass of water, a piece of bread or fruit, one dish, one reply. Do just that one. If you can, do a second. If you freeze again later, that’s normal. Start again from the first step.',
          'Behavioural activation, one of the best-tested treatments for depression, works by doing small things before you feel like it. Food and water give a drained body some fuel, and a finished task, however small, is proof that you can act. That makes the next one a little easier.',
        ],
      },
    ],
  },
  {
    slug: 'why-bother',
    label: 'Why bother? Life isn’t worth the effort',
    positive: 'Life is worth it, and I can put in a little effort',
    thought: 'Depression drains the point out of things before I start. I don’t have to feel it’s worth it to do one small thing, and the reasons often come back once I begin.',
    group: 'Heavy and stuck',
    title: 'You don’t have to want to.',
    intro: 'Depression drains the point out of everything first. We’ll go small enough that the effort barely counts.',
    steps: [
      {
        title: 'Check how dark it is.',
        top: true,
        body: 'If “not worth it” has turned into thinking about ending your life, please talk to someone today.',
        link: HELP,
        more: [
          'Ask yourself honestly: is this “I can’t be bothered,” or is it “I don’t want to be here”? If it’s the second, tell someone now: a friend, a family member, a pastor, a doctor or a helpline. If you think you might act on it, go to the nearest emergency room or ask someone to take you.',
          'Feeling that life isn’t worth it is common in depression, and it often comes before thoughts of suicide. Naming it early, while it’s still “why bother,” makes it much easier to get help in time.',
        ],
      },
      {
        title: 'Hear it as depression talking.',
        body: 'Say, “I’m having the thought that nothing is worth it.” It’s a thought, not a verdict.',
        from: 'ACT',
        more: [
          'Say the thought slowly with “I’m having the thought that…” in front of it. Notice how it sounds when you hold it a little further away. You don’t have to argue with it or believe the opposite. Just notice it’s a thought, and that you’re the one noticing.',
          'ACT calls this defusion. Depression doesn’t only lower mood, it lowers the sense that anything is worth doing, and it presents that as a fact about life. Seeing it as a symptom loosens its grip, even when the feeling stays.',
        ],
      },
      {
        title: 'Do it without wanting to.',
        top: true,
        verse: 'Galatians 6:9',
        body: 'Pick something that takes two minutes. Do it badly, half-heartedly, unwillingly. It still counts.',
        from: 'BA',
        more: [
          'Choose something tiny with a clear end: drink a glass of water, put one thing away, step outside the door. Don’t wait to feel like it. When it’s done, rate from 0 to 10 how you feel. Even a change from 2 to 3 is worth noticing.',
          'Behavioural activation is built on the finding that motivation usually follows action, not the other way round. “Why bother” is what depression says before you start. Small, finished actions are how the reasons slowly come back.',
        ],
      },
      {
        title: 'Remember one thing that mattered.',
        body: 'A person, a place, something you once cared about. You don’t have to feel it now, just remember it.',
        from: 'ACT',
        more: [
          'Think of a time something felt worth it: someone you loved, work you were proud of, a place you felt at home. Write down what it was and why it mattered. Then ask: what’s one very small thing I could do today in that direction?',
          'ACT calls these values: what you want your life to be about, even when you can’t feel it. Depression mutes the feeling, but the things that mattered to you are still there underneath. Acting toward them, in tiny ways, is how the feeling tends to return.',
        ],
      },
      {
        title: 'Look for meaning in three places.',
        body: 'Something to do, someone to love, or the way you carry what hurts. One small piece of any of them is enough for today.',
        from: 'logotherapy',
        more: [
          'Ask three questions and write one line for each. Is there something I could do or make today, however small, that would be good: a meal, a message, one job finished? Is there someone or something I could give my attention to: a person, an animal, music, the sky? And if there’s pain I can’t change today, how do I want to carry it? Pick the easiest of the three and do it.',
          'Viktor Frankl, a psychiatrist who survived the Nazi camps, saw that meaning comes from these three places: what we give, what we receive, and the stand we take toward suffering we can’t avoid. Depression says life has no point. Frankl’s answer is that meaning isn’t a feeling you wait for, it’s something you find in small acts, often before the feeling comes back.',
        ],
      },
      {
        title: 'Let God hold the effort.',
        body: 'You don’t have to have the strength today. His mercies are new every morning, whatever you manage.',
        verse: 'Lamentations 3:22-23',
        more: [
          'Read the verse slowly. If you want to pray, keep it short: “I don’t have it in me today. Please carry what I can’t.” That’s enough.',
          'Lamentations was written in the middle of ruin, by someone who had lost almost everything. Hope there isn’t built on how much they could do. It rests on God’s faithfulness, which doesn’t run out when your energy does.',
        ],
      },
    ],
  },
  {
    slug: 'dont-want-anything',
    label: 'I don’t want to work, put in effort, or do anything',
    positive: 'I can do one small thing',
    thought: 'Not wanting to work or do anything is a symptom, not a flaw in me. I don’t have to want to. I can do one small thing and let the wanting catch up later, and real rest is allowed too.',
    group: 'Heavy and stuck',
    title: 'You don’t have to want to.',
    intro: 'Depression takes away the wanting first, for work and for everything else. We’ll work around it, not wait for it.',
    steps: [
      {
        title: 'Check what your body needs.',
        verse: 'Psalm 103:14',
        body: 'Are you hungry, thirsty, exhausted or unwell? Look after that first. It may be rest you need, not a push.',
        more: [
          'Ask yourself four quick questions: When did I last eat? Have I had water? How did I sleep? Am I ill or in pain? If one of those is the problem, deal with it first: eat, drink, nap for twenty minutes, take what you need for the pain.',
          'Not wanting to do anything can come from depression, but it can also be a body that’s run down. Sorting out the basics tells you which it is. If you still don’t want to do anything once they’re met, the next steps are for that.',
        ],
      },
      {
        title: 'Change your state, not your to-do list.',
        body: 'Put on a song, stand up, open a window. Shift how your body feels before asking it to do anything.',
        more: [
          'Pick one: put on a song with a beat, stand up and stretch, open a window and breathe the air, step outside for a minute, splash water on your face. Don’t try to be productive. Just change how your body feels.',
          'When you’re flat, even small tasks feel like climbing a hill. Music, movement, fresh air and light all nudge your energy up a little. It’s often easier to do something once your body is a notch more awake.',
        ],
      },
      {
        title: 'Follow the plan, not the mood.',
        top: true,
        body: 'Decide one thing and a time for it, like “3pm: walk to the shop.” When the time comes, do it whether you feel like it or not.',
        from: 'BA',
        more: [
          'Write down one small activity and a set time: “11am: shower,” “4pm: call Mum,” “after lunch: ten minutes outside.” When the time comes, do it, even if you don’t feel like it. Afterwards, rate your mood from 0 to 10, before and after.',
          'Behavioural activation teaches you to act on a plan rather than on how you feel, because depression makes the feeling of “I don’t want to” almost constant. People often find their mood rises a little after doing the thing, even when they didn’t want to start.',
        ],
      },
      {
        title: 'Do it next to someone.',
        body: 'Ask someone to sit with you, call while you tidy, or come for a short walk.',
        more: [
          'Message someone: “I’m having a flat day. Would you come for a walk, or stay on the phone while I make lunch?” You can also go somewhere with other people around, like a café or library, and do one small thing there.',
          'It’s much easier to do something with someone beside you. Company adds a little energy and accountability without pressure, and time with people is itself one of the things depression makes us drop.',
        ],
      },
      {
        title: 'If it’s work, be honest about it.',
        body: 'If you’ve dreaded work for weeks, that’s worth telling a doctor, and maybe your manager.',
        more: [
          'For today, aim for the smallest acceptable version of your work: the one or two things that truly have to happen. If this has gone on for two weeks or more, book a doctor’s appointment and say, “I can’t make myself work, and I don’t want to do anything.” If you feel able, ask your manager or HR about a lighter load, flexible hours or time off.',
          'Losing all motivation for work is one of the commonest signs of depression, and it’s also a common sign of burnout. Neither is laziness, and both can be treated. Depression is a recognised reason for sick leave and for changes at work, and getting help early usually means a quicker recovery.',
        ],
      },
      {
        title: 'Rest on purpose.',
        body: 'If you rest, call it rest and give it an end. Jesus told his tired friends to come away and rest a while.',
        verse: 'Mark 6:31',
        more: [
          'If you decide to rest, do it properly: set a time, like forty minutes, and choose something restful rather than numbing, such as lying down with quiet music, sitting outside, or reading something gentle. When the time is up, do one small thing.',
          'Jesus didn’t shame his disciples for being worn out. He took them somewhere quiet. Rest you choose, with an end, refreshes you. Drifting without a plan usually leaves you feeling worse. The difference is often just deciding.',
        ],
      },
    ],
  },
  {
    slug: 'stuck',
    label: 'I can’t make myself start',
    positive: 'I can make a start',
    thought: 'I’m stuck, not lazy. I don’t have to do it all, or do it well. A five-minute, imperfect start is enough for now.',
    group: 'Heavy and stuck',
    title: 'Start smaller than seems reasonable.',
    intro: 'You don’t have to finish it. You only have to begin, badly, for a few minutes.',
    steps: [
      {
        title: 'Shrink it until it’s silly.',
        top: true,
        verse: 'Proverbs 16:3',
        body: 'Not “write the report.” Just open the laptop. Just write one sentence.',
        from: 'BA',
        more: [
          'Write down the task, then keep making the first step smaller until it feels almost too easy: “do the report” becomes “open the file” becomes “open the laptop.” Do only that. If you keep going afterwards, good. If not, you’ve still started.',
          'Behavioural activation breaks tasks into small, concrete steps because a big, vague task feels impossible to start. Once you’ve begun, the next step is usually less daunting than the first. Action tends to bring motivation with it, not the other way round.',
        ],
      },
      {
        title: 'Set a timer for five minutes.',
        body: 'Work only until it rings. Then you’re allowed to stop.',
        more: [
          'Set a timer for five minutes and start the small step. Mean the promise: when it rings, you may stop with nothing left to prove. If you want to carry on, set another five. If you stop, notice that you did five minutes you couldn’t do before.',
          'Procrastination is often less about laziness than about avoiding a bad feeling: boredom, doubt, the fear of doing it badly. Five minutes is short enough to bear the feeling. Knowing there’s a real way out makes it much easier to begin.',
        ],
      },
      {
        title: 'Notice the decoy jobs.',
        body: 'Tidying, sorting, or answering easy emails instead can feel useful. Gently set them aside.',
        more: [
          'If you find yourself suddenly cleaning the kitchen or reorganising files, pause and ask: “Is this the thing, or a way around the thing?” If it’s a way around, leave it unfinished and go back to the small first step.',
          'Decoy tasks give a little sense of progress while keeping you away from what matters. That’s why they feel so tempting. Naming them, without scolding yourself, makes it easier to turn back to the real task.',
        ],
      },
      {
        title: 'Go easy on yourself.',
        body: 'Calling yourself lazy makes starting harder. Forgive yesterday and begin from here.',
        from: 'CFT',
        more: [
          'When the critical voice starts, “you always do this,” answer it plainly and kindly: “I’ve been stuck. That’s human. I’m starting now.” If you put it off yesterday, forgive yourself for that specifically.',
          'Harsh self-criticism raises the stress around a task, and stress is exactly what we procrastinate to avoid. Studies have found that people who forgave themselves for procrastinating on one exam procrastinated less on the next. Kindness here isn’t letting yourself off. It makes starting possible.',
        ],
      },
      {
        title: 'Only today’s part.',
        body: 'You don’t have to carry the whole project at once. Just today’s small piece.',
        verse: 'Matthew 6:34',
        more: [
          'Look at the task and ask: what’s the part for today? Write that down and leave the rest for another day. If you pray, hand over the part that isn’t yours to carry today.',
          'Jesus tells his followers not to be anxious about tomorrow, because each day has enough of its own. A project that feels paralysing as a whole becomes something you can hold when you only take on today’s part.',
        ],
      },
    ],
  },
  {
    slug: 'cant-sleep',
    label: 'It’s late and I can’t sleep',
    positive: 'I can rest tonight',
    thought: 'I may not fall asleep straight away, and that’s all right. Resting quietly still helps, and I can get through one rough night.',
    group: 'Heavy and stuck',
    title: 'It’s late. Let’s get you to rest.',
    intro: 'Rest is the goal, not sleep. Sleep tends to follow.',
    steps: [
      {
        title: 'Breathe in for four, out for six.',
        breathe: true,
        body: 'Slow and quiet. Do it five times.',
        more: [
          'Lie on your back with one hand on your stomach. Breathe in gently through your nose for four, then out slowly for six. Let your stomach rise and fall rather than your chest. After five rounds, let your breathing go back to normal and just notice it.',
          'A longer out-breath slows your heart and tells your body it’s safe to rest. At night, worry can keep your body on alert even when you’re exhausted. Slow breathing is one of the quickest ways to turn that down.',
        ],
      },
      {
        title: 'Relax one part at a time.',
        body: 'Tense your feet for five seconds, then let go. Work slowly up to your face.',
        more: [
          'Start with your feet: curl your toes and tense them for five seconds, then let go and notice the heaviness for ten. Move on to your calves, thighs, stomach, hands, arms, shoulders and face. If you drift off before you reach your face, that’s fine.',
          'This is progressive muscle relaxation, often used in CBT for insomnia. Tension builds up without you noticing, and a tense body struggles to sleep. Working slowly through each part also gives your mind something calm to follow instead of worry.',
        ],
      },
      {
        title: 'Pray one line.',
        body: 'Say it slowly, as many times as you need.',
        verse: 'Psalm 4:8',
        more: [
          'Say the verse slowly in your head, in time with your breathing: “In peace I will both lie down and sleep” on the in-breath, “for you alone, O Lord, make me dwell in safety” on the out-breath. When your mind wanders, come back to it without getting frustrated.',
          'Repeating one short line gives your mind a gentle place to rest instead of chasing worries. David wrote this psalm while in trouble, and it ends not with the trouble solved but with sleep. You don’t have to solve anything tonight to be safe.',
        ],
      },
      {
        title: 'Stop counting the hours.',
        verse: 'Psalm 127:2',
        body: 'Don’t check the time. Resting with your eyes closed still does you good.',
        from: 'CBT',
        more: [
          'Turn the clock to face the wall and leave your phone where you can’t see the time. When your mind starts the maths, “if I fall asleep now I’ll get five hours,” say to yourself: “I’m resting. That’s enough for now.” Don’t plan tomorrow or go back over today either.',
          'Clock-watching and working out how much sleep you have left are among the most common things that keep people awake. Each check wakes your mind up and adds pressure, and pressure is the opposite of what sleep needs. Quiet rest isn’t wasted, and the less you fight for sleep, the more easily it comes.',
        ],
      },
      {
        title: 'Try to stay awake instead.',
        body: 'Lie still in the dark with your eyes open and gently try not to fall asleep. Taking away the pressure often lets sleep come.',
        from: 'logotherapy',
        more: [
          'Lie comfortably with the lights off. Keep your eyes open and tell yourself, calmly, “I’m going to stay awake a little longer.” Don’t use your phone, read or get up. Just rest there, not trying to sleep at all. If your eyes get heavy, let them try to stay open a bit more.',
          'Viktor Frankl called this paradoxical intention. Trying hard to sleep keeps your mind alert, and the fear of not sleeping makes it worse. Aiming for the opposite takes that fear away, and sleep, which can’t be forced, often follows. It has been studied for insomnia and is still sometimes used in CBT for insomnia.',
        ],
      },
      {
        title: 'Still awake after twenty minutes? Get up.',
        top: true,
        body: 'Sit somewhere dim and do something dull until you feel sleepy. Fighting it in bed makes it worse.',
        from: 'CBT',
        more: [
          'Don’t watch the clock. Just get up when you notice you’ve been lying awake a long time and feel frustrated. Go to another room with dim, warm light and do something dull: fold laundry, read something boring on paper, sit quietly. Go back to bed only when you feel sleepy, and do it again if you need to.',
          'This is called stimulus control, one of the most effective parts of CBT for insomnia. If you spend a lot of time awake and frustrated in bed, your brain starts linking bed with being awake. Getting up breaks that link, so over a few weeks bed becomes a cue for sleep again.',
        ],
      },
      {
        title: 'Now put this phone away.',
        body: 'Face down, or across the room. This will still be here tomorrow.',
        more: [
          'Turn on Do Not Disturb, set the screen face down, or put the phone somewhere you’d have to get up to reach. If it’s your alarm, set it first. If you need something to do with your hands, keep a paper book or a notepad by the bed instead.',
          'Phones are built to keep you engaged. Messages, news and scrolling all wake your mind up just when it needs to wind down, and a bright screen can nudge your body clock later. Putting it out of reach takes away the pull to check “just one more thing.”',
        ],
      },
    ],
  },
  {
    slug: 'racing',
    label: 'My mind won’t slow down',
    positive: 'My mind can slow down',
    thought: 'These are thoughts, not emergencies. I don’t have to solve them all now. I can write them down and deal with one thing at a time.',
    group: 'Anxious or restless',
    title: 'Let’s slow it down.',
    intro: 'Your body first, then your thoughts.',
    steps: [
      {
        title: 'Change where you are.',
        body: 'Go to another room, step outside, or just sit in a different chair.',
        more: [
          'Get up and move, even a few metres: another room, the doorstep, the other end of the sofa. If you can, splash cold water on your face on the way. Look around the new spot and name three things you can see before you go on.',
          'Thought loops often get tied to where they started: the bed, the desk, the same chair. A change of place interrupts the loop and gives your attention something new to take in. It’s a small reset, and it makes the next steps easier.',
        ],
      },
      {
        title: 'Breathe in for four, out for six.',
        breathe: true,
        body: 'A longer breath out tells your body it’s safe. Do it five times.',
        from: 'DBT',
        more: [
          'Breathe in gently through your nose while you count to four. Then breathe out through your mouth, slowly, while you count to six, as if you were cooling hot tea. Don’t force big breaths. If four and six feel too long, try three and five.',
          'Breathing out slowly switches on the part of your nervous system that calms you down, and your heart rate dips a little with each long out-breath. A racing mind and a racing body feed each other, so slowing your breath is a back door into slowing your thoughts.',
        ],
      },
      {
        title: 'Press your feet into the floor.',
        body: 'Feel the floor holding you up. You’re here, in this room, right now.',
        from: 'somatic therapy',
        more: [
          'Sit or stand with both feet flat. Press down gently, as if you were pushing the floor away. Notice the pressure in your heels, the edges of your feet, your toes. Then notice your weight in the chair, and your hands resting on your legs.',
          'When thoughts race, most of your attention lives in your head and in the future. Feeling your body’s contact with the ground brings some of it back to here and now. It’s a simple grounding skill, and you can do it anywhere without anyone noticing.',
        ],
      },
      {
        title: 'Watch them pass. Don’t chase them.',
        verse: 'Isaiah 26:3',
        body: 'You don’t have to solve every thought your mind makes. Notice it, let it go by, and skip the searching online.',
        from: 'MCT',
        more: [
          'Picture your thoughts as cars passing on a road, and you on the pavement watching. When one comes, say “there’s that one” and let it drive on. Don’t look things up, check symptoms or ask for reassurance just now. If a worry keeps coming back, give it a set time later: fifteen minutes this afternoon, and not before.',
          'Metacognitive therapy calls this detached mindfulness. The trouble usually isn’t one thought, it’s the habit of engaging with each one: analysing it, searching for answers, seeking reassurance. Each answer brings relief for a moment, then the next question. Letting thoughts pass, and putting worry off until a set time, teaches your mind it doesn’t have to respond to all of them.',
        ],
      },
      {
        title: 'Write the thoughts down.',
        body: 'Every worry, as a list. No full sentences needed. On paper they stop circling.',
        more: [
          'Use paper or your phone’s notes. Write each worry as a few words on its own line: “rent,” “what she said,” “the deadline.” Don’t sort them, solve them or judge them yet. Keep going until nothing new comes for about a minute.',
          'Your mind keeps replaying worries partly so it won’t forget them. Once they’re written down, it doesn’t have to hold them, and they often look smaller and more manageable on the page. The list also gives you something to work with in the next steps.',
        ],
      },
      {
        title: 'Ask if the loudest one is a fact.',
        top: true,
        body: 'What shows it’s true? What shows it isn’t? Then say it more fairly, like “I might not finish, but I can ask for more time.”',
        from: 'CBT',
        more: [
          'Pick the worry that feels most urgent. Draw a line down a page. On one side, write the evidence that it’s true. On the other, write the evidence that it isn’t, or isn’t the whole story. Then write a fairer version that includes both sides. It doesn’t have to be positive, just accurate.',
          'Anxious thoughts arrive feeling like facts, but most are predictions and guesses. Checking them against the evidence is a core CBT skill. The aim isn’t to talk yourself into feeling good. It’s to see the situation clearly enough to respond to what’s actually there.',
        ],
      },
      {
        title: 'Hand the list over.',
        body: 'Read it back to God one line at a time. After each one, say “this is yours too.”',
        verse: '1 Peter 5:7',
        more: [
          'Hold the list and read the first line, aloud or in your head. Then say “this is yours too,” and move to the next one. If one feels too heavy to let go of, say that honestly: “I can’t let go of this one. Help me.” Then keep going.',
          '1 Peter 5:7 tells us to cast our anxieties on God, and casting is an active, physical word. Naming each worry one at a time makes the prayer concrete instead of a vague wish to feel better. Many people find it helps to fold the list away afterwards, out of sight.',
        ],
      },
      {
        title: 'Choose one thing on the list.',
        body: 'The smallest thing you can do something about today. The rest can wait.',
        more: [
          'Look for the worry you could actually act on today, even in a small way: send one email, check one fact, make one call. Circle it and do the first step now, or put it in your calendar. Leave the rest on the page.',
          'Worry feels like problem-solving but doesn’t lead to any action. Taking one real step, however small, turns vague dread into something you’re dealing with, and that usually quiets the rest of the list a little. You’re practising doing the part that’s yours and leaving the part that isn’t.',
        ],
      },
    ],
  },
  {
    slug: 'replay',
    label: 'I keep replaying things in my head',
    positive: 'I can let things go',
    thought: 'Going over it again won’t change what happened. I can take what I need to learn from it, then bring my attention back to now.',
    group: 'Anxious or restless',
    title: 'Going over it isn’t fixing it.',
    intro: 'Replaying the past feels like solving something, but it usually digs the hole deeper. Let’s step out of it.',
    steps: [
      {
        title: 'Catch yourself doing it.',
        body: 'Ask: “Am I getting closer to an answer, or just going round again?” If it’s the second, that’s rumination, and you can step out of it.',
        from: 'CBT',
        more: [
          'Use a simple test: if you’ve gone over the same thing for more than a few minutes without a new idea, it’s rumination. Say to yourself, “I’m replaying again.” Some people give it a name, like “the rerun.” Noticing comes first. You don’t have to stop yet.',
          'Rumination feels like thinking a problem through, but it goes in circles and keeps low mood going. Research links it closely to depression lasting longer. Catching it early is the skill that makes every other step possible, and it gets easier with practice.',
        ],
      },
      {
        title: 'Swap “why” for “what now”.',
        top: true,
        verse: 'Philippians 3:13-14',
        body: 'Instead of “Why did I say that?”, ask “What can I do now?” If there’s something, like apologising or asking a question, write down the first step. If there isn’t, let the question go.',
        from: 'CBT',
        more: [
          'Write the “why” question down, then rewrite it as a “what” or “how” question. “Why am I like this?” becomes “What would help a little right now?” Answer it in one line. If there’s an action, write its first step. If there isn’t, write “nothing to do” and move on.',
          '“Why” questions about yourself tend to be abstract and lead to more brooding. “What” and “how” questions are concrete and point toward action. This shift is at the centre of rumination-focused CBT, which was designed for people stuck in exactly this loop.',
        ],
      },
      {
        title: 'Step back from the thought.',
        body: 'Put “I’m having the thought that…” in front of it. “I’m having the thought that I ruined everything.” You’re the one noticing the thought, not the thought itself.',
        from: 'ACT',
        more: [
          'Say the thought, then add the frame: “I’m having the thought that I ruined everything.” Then go one step further: “I notice I’m having the thought that I ruined everything.” Say it slowly. You can also say the thought in a silly voice, or sing it, and notice how it changes.',
          'ACT calls this defusion. You don’t argue with the thought or try to prove it wrong. You change how you hold it. When you see a thought as words passing through your mind, it loses some of its grip, even if it keeps showing up.',
        ],
      },
      {
        title: 'Speak to yourself kindly.',
        body: 'Put a hand on your chest and slow your breathing. Then talk to yourself the way you’d talk to a friend who did the same thing: “That was hard. Everyone gets things wrong. I can learn from it and move on.”',
        from: 'CFT',
        more: [
          'Rest a hand on your chest or cheek, wherever feels comforting. Breathe slowly for a few breaths, a little longer on the way out. Then say the words in a warm, unhurried voice, in your head or out loud. Use your own words if these don’t fit. Say them again when the critic starts up.',
          'Compassion-focused therapy sees harsh self-criticism as a threat response: your mind attacks you the way it would an enemy, which keeps you on edge. Warmth, a soothing touch and slow breathing switch on the body’s calming system instead. From there it’s easier to learn from a mistake than to keep punishing yourself for it.',
        ],
      },
      {
        title: 'Look forward.',
        body: 'God isn’t finished with you.',
        verse: 'Isaiah 43:18-19',
        more: [
          'Read the verses slowly. Then write one sentence about the past you keep going back to, and one about something you hope God might do next, however small. Pray over the second one.',
          'These words were spoken to people in exile, haunted by what they had lost and what they had done. God doesn’t erase the past, but he turns their eyes to a new thing he’s doing. Replaying the past keeps you facing backwards. This turns you round.',
        ],
      },
      {
        title: 'Give your hands something to do.',
        body: 'Rumination loosens when your attention is busy. Cook, draw, fix something, play a game with someone. Pick something that needs you, not just your eyes.',
        from: 'DBT',
        more: [
          'Pick something hands-on that needs some focus: cooking from a recipe, a puzzle, drawing, gardening, fixing something, a board game with someone. Scrolling and TV don’t count, because your mind can keep replaying behind them. Give it at least twenty minutes.',
          'Rumination runs on spare attention. An absorbing task uses that attention up, so the loop loosens. DBT teaches this as a skill for getting through distress. It gives your mind a rest, so if there’s anything to come back to, you come back to it more clearly.',
        ],
      },
    ],
  },
  {
    slug: 'panic',
    label: 'I think I’m having a panic attack',
    positive: 'I can ride this out and stay calm',
    thought: 'This is a panic attack. It feels frightening, but it isn’t dangerous, and it will pass, usually within minutes.',
    group: 'Anxious or restless',
    title: 'This is scary, and it will pass.',
    intro: 'Panic feels dangerous, but it can’t hurt you. It peaks and fades, usually within ten minutes. If this is your first time or you have chest pain, call 911 to be safe.',
    steps: [
      {
        title: 'Name it.',
        verse: 'Isaiah 41:10',
        body: 'Say to yourself: “This is panic. My body’s alarm has gone off by mistake. It will pass.” The racing heart, shaky hands and tight chest are the alarm, not a sign of danger.',
        from: 'CBT',
        more: [
          'Say the words slowly, out loud if you can. Then name what you notice: “My heart is pounding. My hands are shaking. This is adrenaline.” You don’t have to believe it fully. Just keep naming each new sensation as it shows up.',
          'In a panic attack, your body’s fight-or-flight alarm goes off when there’s no real danger. The sensations are frightening, and being frightened of them makes the alarm ring louder. Naming them as panic interrupts that loop. For most people, a panic attack is very unpleasant but not dangerous in itself.',
        ],
      },
      {
        title: 'Make your breath out longer.',
        breathe: true,
        body: 'In through your nose for four, out slowly for six, like blowing through a straw. Don’t try to take big breaths. Keep going until the count feels easy.',
        from: 'DBT',
        more: [
          'Purse your lips as if blowing through a straw, and let the air out slowly. Breathe in gently through your nose, then out for longer than you breathed in. If counting is too hard, just make each out-breath a little slower than the last. A hand on your stomach helps you feel it move.',
          'During panic, people often breathe fast and shallow, which can cause dizziness, tingling and a feeling of not getting enough air. Those sensations then feed the panic. Slow out-breaths steady your breathing and switch on your body’s calming response. Big gulping breaths tend to make it worse, which is why the focus is on breathing out.',
        ],
      },
      {
        title: 'Put cold water on your face.',
        body: 'Splash it, or hold something cold against your eyes and cheeks for thirty seconds. It sets off a reflex that slows your heart. Skip this if you have a heart condition.',
        from: 'DBT',
        more: [
          'Fill a bowl or sink with cold water, take a breath, and lower your face in for a few seconds. Or hold a cold pack, a bag of ice in a cloth, or a cold wet towel over your eyes and cheeks for thirty seconds. Lean forward if you can. Skip this if you have a heart condition, a slow heart rate or an eating disorder.',
          'Cold water on your face, especially around the eyes, sets off the dive reflex: your heart slows down to save oxygen. DBT uses this as the quickest way to bring a body in full alarm down a few notches, so your mind has room to think again.',
        ],
      },
      {
        title: 'Feel your feet on the floor.',
        body: 'Press down. Then name five things you can see. You’re here, in this room, and you’re safe.',
        from: 'somatic therapy',
        more: [
          'Press your feet down and feel the floor push back. Then name five things you can see, out loud if you can, with a detail for each: “a grey chair, a light switch, my bag on the table.” If you’re sitting, feel the chair holding you up too.',
          'Panic pulls your attention inward, onto your heartbeat and breathing, and forward, into what might happen. Grounding turns it outward and back to the present. The alarm is less likely to keep ringing when your mind is busy taking in the room.',
        ],
      },
      {
        title: 'Let it peak, and stay if you can.',
        top: true,
        body: 'Fighting panic feeds it. Rate it from 0 to 10 and watch the number rise, peak and fall. If you can stay where you are until it drops, your brain learns that this place was safe.',
        from: 'CBT',
        more: [
          'Give your panic a number from 0 to 10 every minute or so. Notice it rise, peak and start to fall. Instead of fighting the sensations, try saying “Okay, there it is” and let them be there. If you can, stay where you are rather than escaping, until the number has dropped by about half.',
          'Escaping during panic brings quick relief, but it teaches your brain that the place was dangerous, so the fear grows. Staying until the panic falls teaches the opposite. This is the idea behind exposure, the part of CBT that makes it one of the most effective treatments for panic.',
        ],
      },
      {
        title: 'Say this slowly.',
        body: 'Fear and trust can sit together.',
        verse: 'Psalm 56:3',
        more: [
          'Read the verse slowly. Then say “When I am afraid” on your in-breath, and “I put my trust in you” on your out-breath. Repeat it until your breathing feels a little easier.',
          'The psalm doesn’t pretend fear isn’t there. David wrote it while he was in real danger, and it puts being afraid and trusting God in the same sentence. You don’t have to stop being scared before you can pray. Matching the words to your breathing also slows your breath down.',
        ],
      },
    ],
  },
  {
    slug: 'dread',
    label: 'I’m dreading something coming up',
    positive: 'I can face what’s coming up',
    thought: 'I’m picturing the worst version. The likely version is usually more manageable, and I’ve coped with hard things before.',
    group: 'Anxious or restless',
    title: 'Let’s make it smaller.',
    intro: 'Dread is usually bigger than the thing itself. One step at a time.',
    steps: [
      {
        title: 'Name what you’re afraid will happen.',
        body: 'Finish the sentence: “I’m afraid that…” Be specific. A clear fear is easier to face than a vague one.',
        from: 'CBT',
        more: [
          'Write the sentence and keep going: “I’m afraid that I’ll freeze, and they’ll think I’m useless, and I’ll lose the job.” Follow each fear to the next one until you reach the one underneath. That last one is usually the real fear.',
          'Dread often stays vague because looking straight at a fear feels risky. But a fear you haven’t named can’t be checked or planned for, so it stays big. Putting it into words is the first step in nearly every CBT approach to anxiety.',
        ],
      },
      {
        title: 'Worst, best, most likely.',
        body: 'Write down the worst that could happen, then the best, then what will most likely happen. Most days look like the last one.',
        from: 'CBT',
        more: [
          'Write three short lines: worst case, best case, most likely. Be honest about the worst case and generous with the best. Then look at the most likely one. Under the worst case, add a line: “If that happened, I would…”',
          'Anxiety pays almost all its attention to the worst case and treats it as the most likely. Writing all three side by side puts it back in proportion. Planning how you’d cope with the worst also takes some of its power away, because you’re no longer facing it empty-handed.',
        ],
      },
      {
        title: 'Plan for the likely, not the worst.',
        body: 'What would help? Notes, an early night, a friend to text afterwards. Pick one thing and do it now.',
        more: [
          'Look at your “most likely” line and ask what would make it go a bit better. Prepare notes, lay out your clothes, check the route, set an alarm, ask a friend to text you before and after. Choose one and do it today, while it’s on your mind.',
          'Preparing for the realistic version is useful. Preparing for every possible disaster just feeds the worry. Doing one concrete thing turns anxious energy into action, and gives you something to point to when dread says you’re not ready.',
        ],
      },
      {
        title: 'Picture yourself coping.',
        body: 'Close your eyes and run through it: arriving, the hard part, getting through it. Include a moment where something goes wrong and you handle it. Rehearsing makes the real thing easier.',
        from: 'DBT',
        more: [
          'Sit somewhere quiet and run through the event in your mind from start to finish, slowly and in as much detail as you can. Include the hard part, and a moment that goes wrong: you forget a word, someone frowns. Then picture yourself handling it: a breath, a pause, carrying on. Do this two or three times.',
          'DBT calls this coping ahead. Rehearsing in your imagination works a bit like practising for real: your brain gets used to the situation and to your plan for it. Including a problem matters, because you’re training for getting through it when it doesn’t go perfectly.',
        ],
      },
      {
        title: 'Leave tomorrow with God.',
        body: 'You only have to carry today’s part.',
        verse: 'Matthew 6:34',
        more: [
          'Say what’s coming in one sentence: “Tomorrow I have to…” Then pray simply: “I’ve done what I can for today. The rest is yours.” When the dread comes back later, and it may, say the second line again.',
          'In Matthew 6, Jesus doesn’t tell anxious people to try harder. He points them to birds and flowers their Father feeds and clothes, and reminds them that each day has enough trouble of its own. You can carry today’s part. Tomorrow’s part comes with tomorrow’s strength.',
        ],
      },
      {
        title: 'Then go, even scared.',
        top: true,
        verse: 'Joshua 1:9',
        body: 'Avoiding it brings relief now and more dread later. Going anyway, nervous, is how fear shrinks. Afterwards, notice what actually happened.',
        from: 'CBT',
        more: [
          'Expect to feel nervous, and go anyway. Bring something that helps: a slow breath, a verse on your phone, a friend to text. Afterwards, write down what you expected, what actually happened, and how you coped. Read it next time dread shows up.',
          'Every time you avoid something, your brain files it as dangerous, and the fear grows. Facing it, and noticing it went better than predicted, is how anxiety shrinks. That’s why exposure is at the heart of CBT for anxiety. Your notes become evidence for next time.',
        ],
      },
    ],
  },
  {
    slug: 'on-edge',
    label: 'I feel anxious and I don’t know why',
    positive: 'I can feel calm, even without knowing why',
    thought: 'Anxiety doesn’t always come with a reason. My body is on alert, and I can help it settle without working out why.',
    group: 'Anxious or restless',
    title: 'Let’s settle your body first.',
    intro: 'Anxiety doesn’t always have a clear cause. You can calm it without finding one.',
    steps: [
      {
        title: 'Notice where it sits.',
        body: 'Chest, stomach, shoulders, jaw? Describe it plainly: “There’s tightness in my chest.” Describing a feeling, instead of fighting it, often takes the edge off.',
        from: 'MBCT',
        more: [
          'Close your eyes or lower your gaze. Move your attention slowly from your head down to your feet and find where the anxiety is strongest. Describe it as you would to a doctor: where it is, how big, hot or cold, still or moving. Breathe gently toward that spot for a few breaths and let it be there.',
          'Mindfulness-based therapies teach this because fighting a feeling usually makes it louder. Describing it plainly moves you from being inside the feeling to observing it. Research on putting feelings into words suggests that simply naming them can turn the brain’s alarm down a little.',
        ],
      },
      {
        title: 'Tense, then let go.',
        body: 'Squeeze your fists for five seconds, then release. Then lift your shoulders to your ears, and drop them. Then scrunch your face, and soften it. Notice the difference each time.',
        more: [
          'Tense each area firmly but not painfully for about five seconds, then let go all at once and notice the difference for ten. Breathe out as you release. You can carry on down your body: stomach, thighs, calves, feet. Skip any area that’s injured or sore.',
          'This is progressive muscle relaxation, a well-studied technique for anxiety. Anxious bodies hold tension without noticing. Tensing first makes the release easier to feel, and with practice you get better at spotting tension early and letting it go.',
        ],
      },
      {
        title: 'Move it out.',
        top: true,
        body: 'Anxiety is your body getting ready to act. A brisk ten-minute walk, a few flights of stairs, or shaking out your arms and legs uses up some of that energy.',
        more: [
          'Walk fast enough that you’re breathing a bit harder but could still talk. Take the stairs, put on a song and dance, or do twenty star jumps. If you can’t leave the room, shake out your arms and legs for a minute. Ten minutes is a good goal. Two is still worth it.',
          'Anxiety gets your body ready to fight or run: a faster heart, tense muscles, energy in your blood. Moving uses that energy the way your body expected to, which helps the alarm settle. Regular exercise also lowers anxiety over time, not just in the moment.',
        ],
      },
      {
        title: 'Try butterfly breathing.',
        breathe: true,
        body: 'Cross your arms over your chest and tap slowly, left then right, while you breathe in for four and out for six.',
        more: [
          'Cross your arms over your chest so each hand rests just below the opposite collarbone, and hook your thumbs together like the body of a butterfly. Close your eyes or look softly at the floor. Tap slowly with your hands, left then right, like wings. As you tap, breathe in through your nose for four and out for six. Keep going for one to three minutes, letting thoughts and feelings pass without following them, and stop when your body feels a little calmer.',
          'The butterfly hug was created in Mexico in the late 1990s to calm children after a hurricane, and it has since been taught after disasters around the world. It borrows the left-right tapping used in EMDR, a therapy for trauma, and adds the warmth of holding yourself and the calm of slow breathing. Research on it is still limited, but it’s gentle and many people find it soothing. If it brings up painful memories, open your eyes, stop, and press your feet into the floor; that kind of memory work is best done with a therapist.',
        ],
      },
      {
        title: 'Go easy on coffee today.',
        body: 'Caffeine can feel exactly like anxiety: a fast heart, jitters, a churning stomach. Switch to water or decaf for the rest of the day.',
        more: [
          'Count what you’ve had: coffee, tea, energy drinks, cola and some headache tablets all contain caffeine. Switch to water, decaf or herbal tea for the rest of the day. If you usually drink a lot, cut down over a week or two rather than all at once, to avoid headaches.',
          'Caffeine stimulates the same system that anxiety does, so it can cause or amplify a racing heart, jitters and a churning stomach. It also stays in your body for hours and can disturb your sleep, which makes anxiety worse the next day. People prone to panic tend to be especially sensitive to it.',
        ],
      },
      {
        title: 'Take three minutes.',
        verse: 'John 14:27',
        body: 'Minute one: notice what you’re thinking and feeling, without changing it. Minute two: follow your breath in and out. Minute three: widen your attention to your whole body, sitting here.',
        from: 'MBCT',
        more: [
          'Sit upright if you can. In the first minute, ask “What’s here right now?” and notice thoughts, feelings and sensations without fixing them. In the second, narrow your attention to your breath, low in your belly. In the third, widen out again to your whole body: your posture, your face, your hands. Then carry on with your day.',
          'This is the three-minute breathing space from MBCT. It works like an hourglass: wide, narrow, wide. It’s short enough to use in the middle of a hard day, and it puts a pause between feeling anxious and reacting to it.',
        ],
      },
      {
        title: 'Read this slowly.',
        body: 'God meets an anxious heart with comfort, not a scolding.',
        verse: 'Psalm 94:19',
        more: [
          'Read the verse once quietly, then once slowly aloud. Stop on the word “cares,” then on “consolations.” Ask God for one specific comfort today, and watch for it.',
          'The psalmist doesn’t say the cares disappeared. He says they were many, and that God’s comfort met him there. Anxiety often comes with guilt about being anxious. This verse answers it with comfort instead.',
        ],
      },
    ],
  },
  {
    slug: 'what-ifs',
    label: 'I can’t stop worrying about what might happen',
    positive: 'I can let tomorrow wait',
    thought: 'Not knowing is uncomfortable, but it isn’t the same as danger. I can do what’s mine to do and leave the rest open for now.',
    group: 'Anxious or restless',
    title: 'You don’t have to answer every “what if”.',
    intro: 'Worry asks for certainty that nobody has. Let’s give it less of your day.',
    steps: [
      {
        title: 'Sort the worry.',
        body: 'Is it something happening now that you can act on, or a “what if”? If you can act, write the first step. If it’s a “what if”, you don’t have to solve it.',
        from: 'CBT',
        more: [
          'Write the worry in one line. Ask: “Is this a problem I have now?” and “Can I do something about it?” If both are yes, write what, when and how, even if it’s small. If either is no, label it a “what if” and go to the next step.',
          'Real problems and imagined ones feel the same from inside. Sorting them is a standard CBT step for chronic worry. It puts your effort where it can change something, and shows how much of the list was never a task at all.',
        ],
      },
      {
        title: 'Save it for worry time.',
        top: true,
        body: 'Pick fifteen minutes later today. When the worry shows up before then, say “later” and go back to what you were doing.',
        from: 'MCT',
        more: [
          'Choose a time and place, not close to bedtime. When a worry arrives, note it in a few words and tell yourself you’ll think about it then. At that time, look at your list for fifteen minutes. Cross off what no longer matters, then stop when the time is up.',
          'Putting worry off shows you that you can choose whether to follow it, even when it feels out of control. Many worries have faded by the time their slot arrives. It takes practice, so expect to say “later” many times at first.',
        ],
      },
      {
        title: 'Practise not checking.',
        body: 'Choose one thing you keep checking or asking about. Leave it alone for an hour and let the unsure feeling be there.',
        from: 'CBT',
        more: [
          'Pick something small and safe: rereading a sent message, asking someone “are you sure?”, refreshing an app. Delay it by an hour, or skip it once. Notice what you feared would happen, and what did. Don’t use this for checks that keep someone safe.',
          'Checking and asking for reassurance ease worry for a few minutes, then it returns asking for more. Each time you wait, you learn that you can live with not knowing. That tolerance is at the centre of several CBT approaches to worry.',
        ],
      },
      {
        title: 'Come back to what you’re doing.',
        body: 'Pick one ordinary task and notice it: the water, the weight, the sound. When your mind jumps ahead, bring it back.',
        from: 'MBCT',
        more: [
          'Wash a cup, fold clothes or walk to the door slowly. Name what you can feel, hear and see as you do it. Your mind will wander to the “what ifs” again and again. Each time, notice that it has, and return without telling yourself off.',
          'Worry lives in the future. Attention to a task in front of you is practice in returning to the present, and the returning is the exercise. You aren’t trying to empty your mind.',
        ],
      },
      {
        title: 'Bring it to God with thanks.',
        verse: 'Philippians 4:6-7',
        body: 'Ask for what you need, plainly. Then name one thing you’re grateful for.',
        more: [
          'Say the worry in your own words: “I’m scared that…” Ask for what you want to happen. Then thank God for one real thing from today, however small. Read the verses once more before you get up.',
          'The passage doesn’t ask you to pretend nothing is wrong. It gives the worry somewhere to go, and sets thanks beside it so the worry isn’t the only thing in view. The peace it speaks of is given, so you don’t have to produce it.',
        ],
      },
    ],
  },
  {
    slug: 'people',
    label: 'I get anxious around people',
    positive: 'I can be with people as I am',
    thought: 'My nervousness usually shows much less than it feels. I don’t have to perform well to belong in the room.',
    group: 'Anxious or restless',
    title: 'You don’t have to get it perfect.',
    intro: 'Fear of being judged makes you watch yourself closely. Let’s point your attention back outward.',
    steps: [
      {
        title: 'Name the fear.',
        body: 'Finish the sentence: “They’ll think I’m…” Then ask what else they might think, or whether they’d notice at all.',
        from: 'CBT',
        more: [
          'Write the prediction as exactly as you can: “My voice will shake and they’ll think I’m stupid.” Under it, write what you would think if someone else’s voice shook. Then write one other thing that could happen.',
          'Social anxiety guesses at other people’s thoughts and treats the guess as fact. Most people are busy with themselves and judge far less harshly than you expect. A written prediction is also something you can check afterwards.',
        ],
      },
      {
        title: 'Look outward.',
        top: true,
        body: 'Listen to what the other person is saying. Notice their face, the room, one thing you’re curious about.',
        from: 'CBT',
        more: [
          'When you catch yourself checking how you sound or look, move your attention to the person in front of you. Ask one question and listen to the whole answer. You’ll drift back to watching yourself. Just move out again.',
          'Watching yourself from inside makes nerves feel bigger and leaves less attention for the conversation. Shifting attention outward is a key part of CBT for social anxiety.',
        ],
      },
      {
        title: 'Drop one shield.',
        body: 'Leave out one thing you do to hide: rehearsing each line, holding your phone, staying by the wall. Just one, just once.',
        from: 'CBT',
        more: [
          'List what you do to avoid being noticed. Pick the easiest one to give up in a safe setting, like ordering food or greeting a neighbour. Afterwards, write what you predicted and what happened.',
          'These habits feel protective, but they stop you finding out that you’d have been fine without them, and some make you seem distant. CBT calls them safety behaviours. Dropping them one at a time is how confidence gets evidence.',
        ],
      },
      {
        title: 'Don’t replay it afterwards.',
        body: 'When your mind starts reviewing every word, say “that’s the replay” and do something with your hands.',
        from: 'CBT',
        more: [
          'Allow yourself to note one thing that went all right. Then move to something absorbing: cooking, a shower with music, a walk. If the review returns, name it again and go back to the task.',
          'Going back over a conversation in search of mistakes tends to find them, and makes the next one feel riskier. Stopping the post-mortem is part of CBT for social anxiety.',
        ],
      },
      {
        title: 'Remember how you were made.',
        verse: 'Psalm 139:14',
        body: 'Your worth was settled before this conversation started.',
        more: [
          'Read the verse slowly. Before you go in, say it once more, then pray: “Help me notice them more than myself.”',
          'Fear of judgement can make every meeting feel like a test of your worth. The psalmist praises God for how he was made, without waiting for anyone’s approval. You can walk in as someone already known.',
        ],
      },
    ],
  },
  {
    slug: 'health-worry',
    label: 'I’m scared something is wrong with my body',
    positive: 'I can care for my body without watching it all day',
    thought: 'A sensation isn’t a diagnosis. I can get real symptoms checked properly, and stop checking them over and over.',
    group: 'Anxious or restless',
    title: 'Let’s look after you without the spiral.',
    intro: 'If something is new, severe or getting worse, see a doctor. For chest pain, trouble breathing, fainting or sudden weakness, call 911. These steps are for the worry that keeps going.',
    steps: [
      {
        title: 'Stop searching for tonight.',
        body: 'Close the tabs. Searching symptoms tends to turn up the frightening answers first.',
        from: 'CBT',
        more: [
          'Close the search and health forums. If a question still matters tomorrow, write it down for a doctor or nurse. If you catch yourself reaching to search again, put the phone in another room for half an hour.',
          'Each search promises certainty and usually delivers one more thing to fear. The relief, when there is any, is short, so you search again. Stopping breaks that loop.',
        ],
      },
      {
        title: 'Leave the spot alone.',
        body: 'Don’t press, measure or check it again for the next hour.',
        from: 'CBT',
        more: [
          'Notice what you keep checking: pulse, a lump, your breathing, the mirror. Delay the next check by an hour, then longer. If a doctor has asked you to monitor something, do that as often as they said and no more.',
          'Pressing and checking can make a spot sore or a heartbeat more noticeable, which then looks like proof. Attention also turns up ordinary sensations you’d otherwise miss. Checking less lets the alarm quiet down.',
        ],
      },
      {
        title: 'List other explanations.',
        top: true,
        body: 'What else could cause this? Poor sleep, coffee, tension, hunger, heat, stress. Write them down.',
        from: 'CBT',
        more: [
          'Write the sensation and the illness you fear. Below, list every ordinary cause you can think of. Note what you’ve eaten, how you slept and what has been stressful. You aren’t proving you’re well, only widening the picture.',
          'Anxiety itself causes real sensations: a fast heart, tight chest, tingling, stomach trouble. Fear picks the worst explanation and stops looking. CBT for health anxiety works on holding more than one.',
        ],
      },
      {
        title: 'Book one proper check, if you need it.',
        body: 'Take your list to a doctor once. Ask what would be a reason to come back.',
        more: [
          'Write when it started, how often it happens, what makes it better or worse, and what you’re afraid it is. Tell the doctor that you’ve been very worried. A barangay health centre is a place to start.',
          'One clear check with a plan for when to return is more useful than many rounds of reassurance. Telling the doctor about the worry matters, because health anxiety can be treated too.',
        ],
      },
      {
        title: 'Rest your body in God’s care.',
        verse: 'Psalm 55:22',
        body: 'Give God the fear, and keep the appointment if you made one.',
        more: [
          'Put a hand where you feel the fear. Say what you’re afraid of, then say: “I give you this. Help me take good care of what you gave me.” Breathe out slowly.',
          'Trusting God with your body doesn’t mean ignoring it. Seeing a doctor and praying belong together. The verse invites you to hand over the weight, which checking has never managed to lift.',
        ],
      },
    ],
  },
  {
    slug: 'world',
    label: 'The world feels hopeless: the economy, the climate',
    positive: 'There is still good to do, and hope in the world',
    thought: 'The problems are real, and so are the people working on them. I can’t fix everything, but I can do my part and still notice what’s good today.',
    group: 'Anxious or restless',
    title: 'It’s heavy. You don’t have to carry all of it.',
    intro: 'Whether it’s the whole world or your own country, it can feel like we’re all going to suffer and die. The problems are real. The certainty that it all ends badly is the part we can look at.',
    steps: [
      {
        title: 'Put the news down for today.',
        body: 'Close the feed. If you want to stay informed, pick one time and one source tomorrow.',
        more: [
          'Close the news and social apps, or move them off your home screen. Turn off breaking-news alerts. If you want to keep up, choose one short window a day, like fifteen minutes after lunch, and one reliable source rather than a feed.',
          'Feeds favour the most alarming stories because they hold attention, so heavy scrolling shows you more of the worst and almost none of what’s going right. Studies link long stretches of crisis news with more anxiety and low mood. Choosing when you look puts you back in charge of how much you take in.',
        ],
      },
      {
        title: 'Separate the facts from the forecast.',
        body: '“Prices are rising” is a fact. “We’re all doomed” is a prediction. Write each down on its own.',
        from: 'CBT',
        more: [
          'Write the fear as it sounds in your head. Underline the parts that are facts you could check, and circle the parts that are predictions: “all,” “hopeless,” “nothing will ever.” For each prediction, ask: do I know this, or does it feel certain because I’m low?',
          'Depression and anxiety turn hard facts into sure catastrophes. CBT calls this catastrophising. The problems don’t go away when you look closely, but “this is serious and uncertain” is easier to live with, and to act on, than “it’s already over.”',
        ],
      },
      {
        title: 'Do one thing within reach.',
        top: true,
        verse: 'Jeremiah 29:7',
        body: 'Not the whole world. One bill sorted, one neighbour helped, one small change at home.',
        from: 'PST',
        more: [
          'Split the worry into what you can affect and what you can’t. For the first part, pick one step for this week: look over your budget, ask about a payment plan, help someone nearby, join a local group, plant something. Write it down and do it.',
          'Problem-solving therapy works by turning overwhelming problems into small, concrete steps. Research on climate and economic worry finds that taking action, especially alongside others, eases despair more than avoiding the subject does. You can’t fix everything. You can do your part.',
        ],
      },
      {
        title: 'Find people who care too.',
        body: 'Despair grows in isolation. Talk to someone who shares the worry, or join people doing something about it.',
        more: [
          'Tell a friend, family member or someone at church what’s been weighing on you. Ask how they hold it. If you can, find a group working on what worries you: a community garden, a food bank, a savings circle, a local campaign.',
          'Big problems feel hopeless when we face them alone. Working with others spreads the weight and shows that people are still trying, which is one of the most reliable sources of hope there is. If the despair has turned into not wanting to be here, please tell someone today.',
        ],
        link: HELP,
      },
      {
        title: 'Remember who walks through it with you.',
        body: 'The psalmist doesn’t pretend the valley isn’t dark. He says he won’t walk it alone.',
        verse: 'Psalm 23:4',
        more: [
          'Read the verse slowly. If you want to pray, name what frightens you about the world, plainly, then say: “You are with me.”',
          'Scripture doesn’t promise an easy world. It was written through famine, war, exile and collapse. Its hope isn’t that nothing bad will happen, but that God is present in it and hasn’t given up on the world he made. That’s a hope you can hold without ignoring the news.',
        ],
      },
    ],
  },
  {
    slug: 'worthless',
    label: 'I’m worthless, useless, helpless',
    positive: 'I have worth, and I can do things',
    thought: 'Depression is a harsh, unfair judge. My worth isn’t set by how I feel or what I got done today, and I can still do small things.',
    group: 'How I see myself',
    title: 'Depression is a harsh judge.',
    intro: 'Those words are how it talks. Let’s check them one at a time.',
    steps: [
      {
        title: 'Take the words one at a time.',
        top: true,
        body: 'Pick one, like “useless.” Write down one small thing from this week that doesn’t fit it.',
        from: 'CBT',
        more: [
          'Write the word at the top of a page. Underneath, list anything from the past few days that doesn’t fit, however small: you replied to a message, you fed the cat, you got here. Don’t argue about whether it counts. Then do the same for the next word, if you have the energy.',
          'CBT calls this examining the evidence. Depression gathers proof for its verdict and quietly ignores everything else. Writing down what doesn’t fit won’t make you feel wonderful, but it loosens the grip of a label that felt like a fact.',
        ],
      },
      {
        title: 'Change the voice, not just the words.',
        body: 'Put a hand on your chest. Say the next thing to yourself the way a kind person would say it.',
        from: 'CFT',
        more: [
          'Rest a hand on your chest or your arm and slow your breathing a little. Then say something simple, out loud or in your head, in a warm tone: “This is really hard right now. It makes sense that I feel this way.” Notice the tone more than the words.',
          'Compassion-focused therapy was developed for people with harsh self-criticism. A critical inner voice keeps the body on alert, as if under threat. A warmer tone, and soothing touch, signal safety, which makes it easier to think and to act.',
        ],
      },
      {
        title: 'Do one thing you can finish.',
        verse: 'Ephesians 2:10',
        body: 'Small and done beats big and waiting. Rinse a cup, send one reply, make the bed.',
        from: 'BA',
        more: [
          'Pick something that takes under five minutes and has a clear end. Do it, then say to yourself, “That’s done.” If you can, write it down. Tomorrow, pick another.',
          'Helpless and useless are feelings, but they shape what we do: we stop trying, and then it seems to prove the point. Behavioural activation breaks that loop with small, finished tasks. Each one is a bit of evidence that you can still act on your world.',
        ],
      },
      {
        title: 'Argue back, like the psalmist.',
        body: 'He talks to his own downcast soul and tells it where to look.',
        from: 'RCBT',
        verse: 'Psalm 42:11',
        more: [
          'Read the verse slowly, then say it in your own words: “Why are you so low, soul? Hold on. This isn’t the end.” You don’t have to feel hopeful to say it. You’re choosing where to point your attention.',
          'The writer of Psalm 42 doesn’t pretend he’s fine. He admits he’s cast down, then answers himself with hope that hasn’t arrived yet: “I shall again praise him.” Hopelessness says nothing will change. This psalm holds the feeling and the hope together.',
        ],
      },
      {
        title: 'Tell someone how heavy it is.',
        body: 'If hopeless has turned into thinking about not being here, please talk to someone today.',
        link: HELP,
        more: [
          'You can keep it short: “I’ve been feeling worthless and hopeless and it’s getting worse.” Say it to a friend, a family member, a pastor, a doctor or a helpline. If you’re thinking about how you would end your life, go to the nearest emergency room or ask someone to take you, now.',
          'Hopelessness is one of the strongest warning signs of suicide, and it’s also one of the things depression treatment helps most. Feeling this way is a reason to get support, not a sign that nothing can help.',
        ],
      },
    ],
  },
  {
    slug: 'hate-myself',
    label: 'I hate myself',
    positive: 'I can be kinder to myself',
    thought: 'Right now I feel a lot of hatred toward myself. That’s pain turned inward, not the truth about me, and I can treat myself a little more kindly even before I feel it.',
    group: 'How I see myself',
    title: 'That voice is cruel. It isn’t the whole truth.',
    intro: 'Self-hatred is loud and convincing. You don’t have to argue it away. Let’s just turn it down a little.',
    steps: [
      {
        title: 'If you want to hurt yourself, make it safer first.',
        top: true,
        body: 'Put away anything you might use, go where other people are, or call someone now.',
        link: HELP,
        more: [
          'Move blades, pills or anything else out of reach, or take yourself somewhere else: another room, outside, near other people. Hold ice or splash cold water on your face until the urge eases. If you’ve already hurt yourself and it needs care, get medical help.',
          'Self-hatred often comes with urges to punish yourself. Those urges rise and fall, usually within minutes to hours. Putting distance between you and the means, and doing something strong and safe instead, helps you ride out the peak.',
        ],
      },
      {
        title: 'Give the critic a name.',
        body: 'Say, “There’s the critic again.” It’s a voice in your head, not the final word on you.',
        from: 'ACT',
        more: [
          'Notice the exact words it uses: “You’re pathetic,” “Everyone would be better off.” Give the voice a name, like “the critic” or “the bully.” When it starts, say “there’s the critic,” and notice you’re the one listening, not the voice itself.',
          'ACT calls this defusion. Self-hatred feels like seeing yourself clearly, but it’s a story your mind tells, often learned from harsh words you heard long ago. Naming it puts a little space between you and it, so it’s easier not to obey.',
        ],
      },
      {
        title: 'Do one kind thing anyway.',
        body: 'When you feel you don’t deserve care, give yourself some: a shower, a meal, warm clothes, rest.',
        from: 'DBT',
        more: [
          'Pick one ordinary act of care: eat something warm, take a shower, change into comfortable clothes, sit under a blanket. Do it on purpose, the way you would for someone you love, even if part of you says you don’t deserve it.',
          'DBT calls this opposite action: when a feeling pushes you toward something that keeps it going, you do the opposite. Self-hatred says neglect and punish. Small acts of care work against it, and the feeling often softens a little after.',
        ],
      },
      {
        title: 'Write to yourself as a friend would.',
        verse: 'Zephaniah 3:17',
        body: 'Imagine someone who loves you read your thoughts. What would they write back? Write it down.',
        from: 'CFT',
        more: [
          'Think of someone kind: a friend, a grandparent, a pastor, or Jesus. Write a short letter to yourself in their voice. They know what you’ve done and how you feel. What would they say? Keep it honest and warm, not flattering. Read it back slowly.',
          'Compassion-focused therapy was built for people whose self-criticism runs deep. Writing in a compassionate voice trains a part of your mind that self-hatred has drowned out. It may feel fake at first. That’s normal, and it gets easier with practice.',
        ],
      },
      {
        title: 'God keeps count of your tears.',
        body: 'You may hate yourself right now. He doesn’t look at you that way.',
        verse: 'Psalm 56:8',
        more: [
          'Read the verse slowly. If you want to pray, say plainly how you feel about yourself, then ask God to show you how he sees you.',
          'David wrote this psalm while hunted and afraid. He pictures God keeping every tear in a bottle and writing each one down, because none of them is wasted or unseen. You don’t have to love yourself first for God to treat you with that kind of care.',
        ],
      },
    ],
  },
  {
    slug: 'dont-deserve',
    label: 'I don’t deserve anything',
    positive: 'I’m allowed good things',
    thought: 'Food, rest, help and kindness aren’t prizes I have to earn. Everyone needs them, me included, even on days I feel I’ve done nothing right.',
    group: 'How I see myself',
    title: 'Care isn’t something you earn.',
    intro: 'Depression often says you don’t deserve food, rest, help or anything good. Let’s look at where that rule comes from.',
    steps: [
      {
        title: 'Find the rule underneath.',
        top: true,
        body: 'Finish the sentence: “I only deserve good things if…” Then ask if you’d hold anyone else to that.',
        from: 'CBT',
        more: [
          'Write down the rule as it sounds in your head: “I only deserve rest if I’ve been productive,” “I don’t deserve help unless I’ve fixed everything myself.” Then ask: would I say that to a friend? Write a fairer version, like “Everyone needs rest, whether or not the day went well.”',
          'CBT calls these rules for living. They often formed early and feel like plain truth, but they’re harsh standards we wouldn’t apply to anyone else. Writing them down lets you see them clearly and choose a kinder rule.',
        ],
      },
      {
        title: 'Meet one need as a need, not a reward.',
        verse: 'Matthew 6:26',
        body: 'Eat, drink, rest or wash today, not because you earned it, but because bodies need it.',
        more: [
          'Pick the need you’ve been putting off: a proper meal, a glass of water, sleep, a shower, a doctor’s appointment. Do it today. If the thought comes, “I haven’t earned this,” answer it: “This isn’t a reward. It’s a need.”',
          'Feeling undeserving often shows up as quiet self-neglect: skipped meals, no rest, ignored pain. That makes depression worse. Meeting basic needs doesn’t depend on how good you’ve been, any more than a plant has to earn water.',
        ],
      },
      {
        title: 'Receive one small good thing.',
        body: 'Let someone do something kind for you, or give yourself a small pleasure, without paying it back.',
        from: 'CFT',
        more: [
          'When someone offers help or a kind word today, say “thank you” and stop there, without explaining, refusing or making up for it. Or choose one small pleasure for yourself: a favourite drink, a song, sitting in the sun. Notice the urge to push it away, and let the good thing stay anyway.',
          'Compassion-focused therapy finds that people who are hard on themselves often struggle to receive kindness, and can even feel uneasy when it comes. Practising receiving, in small doses, makes it gradually easier to accept care from others and from yourself.',
        ],
      },
      {
        title: 'Ask for help you feel you don’t deserve.',
        body: 'Tell one person you’re struggling. Needing help isn’t something you have to qualify for.',
        link: HELP,
        more: [
          'Choose someone safe and say it simply: “I’ve been feeling like I don’t deserve anything, and it’s getting hard.” If there’s something specific you need, like a meal, a lift or company, ask for it. If the feeling has turned into thoughts of not deserving to live, tell someone today.',
          'Feeling undeserving stops people asking for help just when they need it most. Help isn’t a prize for being good enough. It’s what people do for each other, and most people are glad to be asked.',
        ],
      },
      {
        title: 'Mercy is never deserved.',
        body: 'That’s what makes it mercy. God’s mercies are new every morning, including this one.',
        verse: 'Lamentations 3:22-23',
        more: [
          'Read the verse slowly. If you want to pray, say honestly: “I don’t feel I deserve anything.” Then ask God to help you receive what he gives anyway.',
          'Mercy, by definition, isn’t earned. The Bible’s whole story of grace is about God giving good things to people who couldn’t deserve them. You don’t have to become deserving first. You’re invited to receive.',
        ],
      },
    ],
  },
  {
    slug: 'bad-person',
    label: 'I feel like a bad person',
    positive: 'I’m not a bad person',
    thought: 'Feeling bad doesn’t make me bad. If I’ve done something wrong, I can put it right. If I can’t name anything, this is shame talking, not the truth.',
    group: 'How I see myself',
    title: 'Low mood makes a poor witness.',
    intro: 'Depression rewrites how you see yourself. Let’s look a little more fairly, one small step at a time.',
    steps: [
      {
        title: 'Tell guilt from shame.',
        body: '“I did something wrong” can be put right. “I am bad” is a verdict depression hands down.',
        from: 'CFT',
        more: [
          'Write down what’s behind the feeling. If it’s something you did, write it as an action: “I snapped at my sister.” If you can’t find an action, only a sense of being bad, write that too: “I just feel rotten inside.” Notice which kind it is.',
          'Guilt is about what we did, and it points toward repair. Shame is about who we are, and it makes us hide. Depression often produces shame with no clear cause. Seeing the difference helps you act on real guilt and question shame that has no evidence behind it.',
        ],
      },
      {
        title: 'Put the charge on trial.',
        top: true,
        body: 'What would you say about a friend who did exactly what you did? Write the fair verdict.',
        from: 'CBT',
        more: [
          'Write “I’m a bad person” at the top of a page. Underneath, list the evidence for it and the evidence against it, including the ordinary good things: you care that you might have hurt someone, you showed up, you tried. Then write a fairer summary, as you would for a friend.',
          'Depression judges you on your worst moments and ignores the rest. CBT calls this labelling: turning a mistake into an identity. A fair verdict isn’t a flattering one. It just includes all the evidence.',
        ],
      },
      {
        title: 'If something needs putting right, put it right.',
        verse: '1 John 1:9',
        body: 'One apology, one repair, one honest conversation. Then let it be done.',
        more: [
          'If there’s a specific thing you regret, pick one small way to repair it: a short apology, giving something back, fixing what you can. Keep the apology simple: “I’m sorry I did that. I’d like to make it right.” Then stop going over it.',
          'Repair turns guilt into action, which is what guilt is for. Once you’ve done your part, replaying it doesn’t make you more responsible, it just keeps the wound open. If there’s nothing concrete to repair, that’s a sign the feeling is coming from depression, not from something you did.',
        ],
      },
      {
        title: 'Tell the dirt from the painting.',
        verse: 'Ephesians 2:10',
        body: 'A painting covered in dirt is still a painting. What you’ve done, or how you feel, can’t undo who made you.',
        more: [
          'Finish two sentences: “Something I regret is…” and “Something that’s still true of me is…” For the second, choose something small and real: you care, you tried, you’re here. If you can’t think of anything, write “God made me,” and leave it at that.',
          'Genesis says people are made in God’s image. Christians have long said that sin can cover that image but can’t erase it. So when you fail, you’ve harmed something good. You haven’t revealed that you were rotten all along. What’s been dirtied can be cleaned.',
        ],
      },
      {
        title: 'Remember how God handles the bruised.',
        body: 'He doesn’t snap what’s bent or put out what’s barely burning.',
        verse: 'Isaiah 42:3',
        more: [
          'Read the verse slowly. If you have done wrong, tell God plainly, ask for forgiveness, and accept it. If you can’t name anything, tell him that too: “I feel bad, and I don’t know why.”',
          'Isaiah describes someone who treats the weakest and most broken gently, and Christians read it as a picture of Jesus. The gospel doesn’t say you’re not a sinner. It says you’re forgiven and loved anyway, which is a far steadier ground for confidence than being good enough.',
        ],
      },
    ],
  },
  {
    slug: 'unloved',
    label: 'I feel hated and unloved',
    positive: 'I can be loved',
    thought: 'Feeling unloved is painful and real, but it isn’t proof that nobody cares. I can check what I know and reach toward someone.',
    group: 'How I see myself',
    title: 'It hurts to feel unwanted.',
    intro: 'Some people may have treated you badly. That still doesn’t settle whether you can be loved.',
    steps: [
      {
        title: 'Separate what happened from what it means.',
        body: '“They didn’t reply” is what happened. “Nobody loves me” is what your mind made of it. Write both.',
        from: 'CBT',
        more: [
          'Write the event as a camera would record it. Under it, write the meaning you gave it. Then list two other reasons it could have happened. If someone did say or do something cruel, write that plainly too. It happened, and it is one person’s act.',
          'Low mood reads silence and small slights as rejection, then treats that reading as fact. Keeping the event and the meaning apart lets you check one against the other.',
        ],
      },
      {
        title: 'Look for what the feeling leaves out.',
        top: true,
        body: 'Name one person who has been kind to you, even once, even long ago.',
        from: 'CBT',
        more: [
          'Think of a teacher, a neighbour, a cousin, a stranger, a pet. Write what they did. If nothing comes, leave the page open and come back to it. A blank today doesn’t mean there was never anything.',
          'When you feel unloved, memory hands you the rejections first. Looking on purpose for the other evidence gives a fuller account. It doesn’t cancel the hurt.',
        ],
      },
      {
        title: 'Send one small message.',
        body: 'Choose someone safe and write, “Can we talk soon?” or just “Kumusta?”',
        from: 'IPT',
        more: [
          'Pick the person least likely to hurt you. Keep the message short and ask for something small. If they’re slow to answer, that isn’t a verdict. If there’s no one, call a line and talk to a person there.',
          'Feeling unwanted makes people pull back, and then others reach out less. One small contact interrupts that. Interpersonal therapy works on exactly this link between mood and relationships.',
        ],
        link: HELP,
      },
      {
        title: 'Keep yourself from being hurt.',
        body: 'If someone insults, threatens or hits you, you’re allowed to step away and tell someone.',
        more: [
          'Go where other people are. Tell a trusted adult, friend or pastor what is being said or done. If you’re in danger now, call 911.',
          'Being treated as worthless again and again can make it feel true. Getting distance and having a witness protects you, and it is not disloyal.',
        ],
      },
      {
        title: 'Hear what God says about you.',
        verse: 'Zephaniah 3:17',
        body: 'He is near, and he is glad over you.',
        more: [
          'Read the verse slowly, then again with “me” where it says “you”. If it’s hard to believe, say so: “I don’t feel loved. Help me to know it.”',
          'The words were first spoken to a people who had failed badly and expected rejection. God answers with presence and gladness. You don’t have to feel it for it to be said to you.',
        ],
      },
    ],
  },
  {
    slug: 'done-wrong',
    label: 'I’ve done wrong things',
    positive: 'I can turn around and do right',
    thought: 'What I did matters, and it isn’t all that I am. I can be honest about it, repair what I can, and choose differently from here.',
    group: 'How I see myself',
    title: 'You can face it without destroying yourself.',
    intro: 'Punishing yourself doesn’t undo anything. Honesty and a next step can change what comes after.',
    steps: [
      {
        title: 'Name it plainly.',
        body: 'Write what you did, in one or two sentences. No excuses, and no name-calling.',
        from: 'CBT',
        more: [
          'Write “I did…” and stop at the facts. Leave out “because I’m a terrible person.” If there are many things, list them and pick one. Keep the paper somewhere private, or tear it up afterwards.',
          'A vague cloud of guilt can’t be answered. A named act can. Keeping it to what you did, not who you are, makes it possible to look at without hiding.',
        ],
      },
      {
        title: 'Weigh your share fairly.',
        body: 'What was yours? What wasn’t? What did you know then that was less than you know now?',
        from: 'CBT',
        more: [
          'Draw a circle and give yourself a slice for your part. Add slices for other people, the circumstances, and what you couldn’t have known. Own your slice fully, and leave the others where they belong.',
          'Guilt tends to hand you the whole circle, or you push all of it away. A fair share is something you can actually respond to. It isn’t an excuse.',
        ],
      },
      {
        title: 'Confess it.',
        top: true,
        verse: '1 John 1:9',
        body: 'Tell God exactly what you did. Ask to be forgiven.',
        more: [
          'Pray in ordinary words: “I did this. I’m sorry. Forgive me and help me change.” Then read the verse. If it weighs heavily, tell a pastor or someone trustworthy too.',
          'John writes that God is faithful and just to forgive those who confess. Forgiveness rests on his character, not on how sorry you manage to feel or how long you punish yourself.',
        ],
      },
      {
        title: 'Choose what you’ll do differently.',
        body: 'Pick one situation where it could happen again, and decide your move now.',
        from: 'CBT',
        more: [
          'Finish the sentence: “When…, I will…” For example, “When I’m angry, I will leave the room before I speak.” Tell someone who can ask you about it later. If it involves a habit you can’t stop alone, get help for it.',
          'A specific plan made ahead is easier to follow than a promise to be better. Changing what you do is a truer answer to guilt than feeling bad for longer.',
        ],
      },
      {
        title: 'Don’t pay for it with harm to yourself.',
        body: 'If you feel you should be hurt or gone, tell someone now.',
        link: HELP,
        more: [
          'Put away anything you might use, go where other people are, and call a line. You don’t have to explain what you did in order to get help.',
          'Guilt can turn into a wish to punish yourself. Harming yourself repairs nothing and takes away your chance to make things right.',
        ],
      },
    ],
  },
  {
    slug: 'hurt-someone',
    label: 'I’ve done people wrong',
    positive: 'I can make amends where I can',
    thought: 'I hurt someone and that counts. I can own it without demanding that they forgive me, and I can treat people better from now on.',
    group: 'How I see myself',
    title: 'What you owe them can be worked out.',
    intro: 'Regret shows you care what happened to them. Let’s turn it toward repair, without causing more harm.',
    steps: [
      {
        title: 'See it from their side.',
        body: 'Write what you did and how it likely landed for them. Stay with their experience, not yours.',
        more: [
          'Finish: “When I…, they probably felt…” Don’t add your reasons yet. If it becomes too much, stop, breathe out slowly, and return later.',
          'An apology that understands the harm is different from one that asks for relief. Looking from their side first helps you offer the first kind.',
        ],
      },
      {
        title: 'Ask whether contact would help them.',
        top: true,
        body: 'If they’ve asked you to stay away, or contact could frighten or reopen harm, don’t reach out.',
        more: [
          'Ask: “Is this for their good, or so I can feel better?” If you’re unsure, check with a wise person who isn’t taking sides. Where you shouldn’t make contact, repair indirectly: return what you owe through someone appropriate, or change how you treat others.',
          'Amends should never cost the injured person more. Respecting their distance is itself a way of making things right.',
        ],
      },
      {
        title: 'Apologise without conditions.',
        body: '“I did this. It was wrong. I’m sorry.” No “but”, and no request that they forgive you.',
        from: 'DBT',
        more: [
          'Name the act, the harm, and what you’ll do about it. Say it once. Let them answer, or not. If money or property is involved, say how and when you’ll return it, then do it.',
          'DBT teaches repair as going beyond words: put right what you broke where you can. Leaving forgiveness up to them keeps the apology about their hurt.',
        ],
      },
      {
        title: 'Let their answer be theirs.',
        verse: 'Lamentations 3:22-23',
        body: 'They may not forgive you. You can still live rightly, and God’s mercy is new each morning.',
        more: [
          'If they’re angry or silent, don’t argue or keep messaging. Write down what you’ll keep doing differently. Then read the verses and ask God to care for them, and to have mercy on you.',
          'These lines come from a book grieving what had gone badly wrong, partly through the people’s own fault. Hope there rests on God’s mercy, which doesn’t wait for every relationship to be mended.',
        ],
      },
    ],
  },
  {
    slug: 'no-confidence',
    label: 'I’ve lost my confidence. I can’t trust myself.',
    positive: 'I can rebuild trust in myself',
    thought: 'Confidence grows from doing, not the other way round. I can act with the doubt still there, and each small promise I keep rebuilds trust in myself.',
    group: 'How I see myself',
    title: 'Confidence comes after, not before.',
    intro: 'You don’t need to feel sure of yourself to start. Small actions, and small promises kept, come first. The feeling follows.',
    steps: [
      {
        title: 'Doubt the verdict too.',
        body: '“I’m wrong about everything” comes from the same mind you’re doubting. Don’t give it a free pass.',
        from: 'CBT',
        more: [
          'When “I’m always wrong” shows up, make it smaller and more exact. Write down the one thing that happened: “I missed the deadline,” “I said that badly.” Then ask what you’d call it if a friend had done it. If it really was a mistake, it’s one mistake, and you can deal with one.',
          'Words like “everything” and “always” are a sign of all-or-nothing thinking, which is common when you’re low. You don’t have to swap it for “I’m always right.” CBT looks for a fairer, more specific version, because that’s easier to believe and gives you something you can act on.',
        ],
      },
      {
        title: 'Act without waiting to feel ready.',
        verse: '2 Corinthians 12:9',
        body: 'Let the doubt come along. Do the small thing anyway, shaky and unsure.',
        from: 'ACT',
        more: [
          'Pick one thing you’ve been holding back from because you don’t feel confident: sending a message, speaking up, trying something new. Notice the doubt, say “there’s the doubt,” and do the thing with it still there.',
          'ACT treats confidence as something you do, not a feeling you must have first. Waiting to feel confident usually means waiting a long time, because the feeling grows from experience. Acting with doubt is how that experience is made.',
        ],
      },
      {
        title: 'If you keep sabotaging yourself, ask what it’s protecting you from.',
        body: 'Quitting early or pulling away can be a way to avoid failing or being hurt. It’s a pattern, not proof you’re broken.',
        from: 'CBT',
        link: HELP,
        more: [
          'Think of the last time. What happened just before, what did you do, and what did it spare you from feeling? Write one line for each. Then pick one small thing to do differently next time, like waiting ten minutes before you quit, cancel or send the message.',
          'Avoiding something brings quick relief, and that relief is what keeps the pattern going, even when it costs you later. Seeing what sets it off gives you a place to step in. If sabotaging yourself includes hurting yourself, or thinking about not wanting to be here, please don’t work on it alone. Talk to someone now.',
        ],
      },
      {
        title: 'Do something you’re good at.',
        body: 'Cook a dish you know, play a song, fix something, help someone with what you know well.',
        from: 'BA',
        more: [
          'Think of something you can do reasonably well, however ordinary: a recipe, a game, drawing, tidying a space, explaining something to someone. Do it for fifteen minutes today. Notice the moments where your hands or mind know what to do.',
          'Psychologists call these mastery experiences, and they’re the strongest source of self-belief we know of. Depression makes you forget what you’re capable of. Doing something you’re good at reminds you in a way that arguing with yourself can’t.',
        ],
      },
      {
        title: 'Keep a “done” list.',
        body: 'Each evening, write three things you did today. Small ones count.',
        from: 'CBT',
        more: [
          'Keep a notebook or a note on your phone. Each evening, write three things you did or handled: got up, answered an email, stayed calm in a hard moment, helped someone. After a week, read the whole list.',
          'Low confidence keeps a careful record of failures and throws away the successes. CBT uses a written log to collect the evidence your mind skips over. Over time, the list becomes something solid to point to when the doubt says you can’t do anything.',
        ],
      },
      {
        title: 'Make one small promise and keep it.',
        body: 'Confidence comes back the way it left: in small pieces. Say you’ll do one thing today, then do it.',
        from: 'BA',
        more: [
          'Choose something small you can definitely do today: drink a glass of water at noon, reply to one message, walk round the block. Say it to yourself, or write it down. Do it, then tick it off. Tomorrow, make another, slightly bigger.',
          'Trust in yourself, like trust in anyone, is built on promises kept. Depression makes you doubt your judgement and your ability, and waiting to feel confident first rarely works. Small, kept promises give your mind fresh evidence that you can rely on yourself.',
        ],
      },
      {
        title: 'Climb one small step up the ladder.',
        top: true,
        body: 'List things that scare you from easiest to hardest. Try the easiest one this week.',
        from: 'CBT',
        more: [
          'Write five things low confidence stops you doing, from mildly hard (“ask a shop assistant a question”) to very hard (“give my opinion at a meeting”). Do the first one this week. Repeat it until it feels easier, then move to the next.',
          'This is graded exposure. Avoiding things keeps the fear in place and quietly confirms “I can’t.” Facing them in small steps, starting low, shows you that you can cope, and confidence builds a rung at a time.',
        ],
      },
      {
        title: 'Ask someone what they see in you.',
        body: '“What do you think I’m good at?” Write their answer down, and believe it a little.',
        more: [
          'Ask someone who knows you and is usually kind: a friend, a family member, a pastor, a colleague. You can text it: “I’m struggling with confidence. What do you think I’m good at?” Write down exactly what they say, and keep it somewhere you’ll see it.',
          'When confidence is low, your own view of yourself is the least reliable one. Other people often see strengths you’ve stopped noticing. Hearing them named, in someone else’s words, gives your mind evidence it can’t easily dismiss.',
        ],
      },
      {
        title: 'You don’t go alone.',
        body: 'Confidence doesn’t have to rest on you alone. God goes before you.',
        verse: 'Deuteronomy 31:8',
        more: [
          'Read the verse slowly before the thing you’re afraid of. If you want to pray, keep it simple: “I don’t feel able. Go before me.” Then take the next small step.',
          'These words were spoken to Joshua, who had to lead a people after Moses, with every reason to feel he wasn’t enough. God’s answer wasn’t “you’re great,” but “I will be with you.” Confidence that rests on that doesn’t depend on how capable you feel today.',
        ],
      },
    ],
  },
  {
    slug: 'body',
    label: 'I hate how I look',
    positive: 'I can be at peace with my body',
    thought: 'I don’t have to love how I look today. My body is carrying me through this day, and my worth was never about my appearance.',
    group: 'How I see myself',
    title: 'You’re more than how you look.',
    intro: 'You don’t have to love your body today. Let’s aim for a little less war with it.',
    steps: [
      {
        title: 'Stop checking for now.',
        top: true,
        body: 'No mirrors, no photos from new angles, no hiding in baggy clothes. Just for today.',
        from: 'CBT',
        more: [
          'Notice what you do when you feel bad about your body: checking the mirror, pinching, zooming in on photos, comparing angles, covering up. Pick one and skip it today. If you catch yourself mid-check, stop, look away and do something with your hands.',
          'CBT for body image treats checking and hiding as part of the problem. Each check feels like it might settle the worry, but it trains your attention onto the parts you dislike and makes them look bigger. Doing less of it, a step at a time, is how the worry quietens.',
        ],
      },
      {
        title: 'Take a break from comparing.',
        body: 'Mute, unfollow or log off the accounts that leave you feeling worse.',
        more: [
          'Scroll back through what you’ve seen today and notice which accounts leave you feeling worse about yourself. Mute or unfollow them. If that’s too much, log out for a day or move the app off your home screen.',
          'Feeds show other people’s best angles, filtered and chosen, and our minds compare without asking. Studies link time spent comparing appearance on social media with lower body satisfaction. Fewer comparisons give your own view of yourself room to recover.',
        ],
      },
      {
        title: 'Say something fair, not flattering.',
        body: 'If “I love my body” feels like a lie, try “This is my body today, and I can treat it kindly.”',
        from: 'CFT',
        more: [
          'When a harsh thought comes, like “I look disgusting,” answer it with something true and kind, in a warm tone: “I’m having a hard day with how I look. I don’t have to fix that to deserve kindness.” If you can say something warmer and mean it, do.',
          'Repeating praise you don’t believe can make people with low self-esteem feel worse, because the mind argues back. A fair, kind statement is easier to accept. Compassion-focused therapy aims for warmth rather than flattery, and that warmth is what eases self-criticism.',
        ],
      },
      {
        title: 'Thank your body for one thing it does.',
        verse: 'Psalm 139:14',
        body: 'It carried you here. It breathes while you sleep. Spend three minutes on what it does, not how it looks.',
        more: [
          'Write down three things your body did for you today: walked you somewhere, hugged someone, tasted your breakfast, kept your heart beating. Pick one and stay with it for three minutes. Then think of one thing you value about yourself that has nothing to do with looks: your kindness, your humour, the way you listen.',
          'Researchers call this functionality appreciation: focusing on what your body can do instead of how it appears. Even short exercises like this have been shown to improve body image. It shifts the question from “how do I look?” to “what does my body let me do?”',
        ],
      },
      {
        title: 'Remember who is looking at you.',
        body: 'God made you and is mindful of you, as you are.',
        verse: 'Psalm 8:3-4',
        more: [
          'Read the verse slowly. If you want to pray, say plainly how you feel about your body, then ask to see yourself a little more the way God sees you.',
          'Psalm 8 sets human beings against the size of the night sky and still says God is mindful of them and cares for them. Your worth was given before you ever looked in a mirror, and it isn’t measured there.',
        ],
      },
    ],
  },
  {
    slug: 'burden',
    label: 'I feel like a burden',
    positive: 'I’m worth caring for',
    thought: 'The people who care about me would rather know I’m struggling. Needing help is part of being human, not a weight I’m forcing on them.',
    group: 'How I see myself',
    title: 'That voice isn’t telling the truth.',
    intro: 'Depression speaks in absolutes. Let’s answer it.',
    steps: [
      {
        title: 'Notice the words it uses.',
        body: 'Always, never, nobody, worthless. That’s the illness talking, not a fact about you.',
        from: 'CBT',
        more: [
          'Write down the exact thoughts: “I’m always a burden.” “Nobody would care.” Underline every absolute word: always, never, nobody, everyone, worthless. Then ask: is it really always? Is it really nobody? Write down one exception.',
          'CBT calls these all-or-nothing thoughts. Depression tends to speak in absolutes, and absolutes are almost never accurate. Spotting them helps you hear them as symptoms of an illness rather than verdicts on your worth.',
        ],
      },
      {
        title: 'Write what you’d tell a friend.',
        body: 'If a friend said this about themself, what would you say back? Write it down, then read it as if it’s for you.',
        from: 'CBT',
        more: [
          'Picture a friend you care about saying, “I’m a burden to everyone.” Write what you’d say back, in your own words. Then read it slowly with your own name in it. Keep it somewhere you’ll see it again.',
          'Most people are far kinder to others than to themselves. This CBT technique borrows that kindness and points it inward. It also shows you that you’re holding yourself to a standard you’d never hold anyone else to.',
        ],
      },
      {
        title: 'Hear how God treats the worn out.',
        body: 'Not with impatience. With care.',
        verse: 'Isaiah 42:3',
        more: [
          'Read the verse slowly. Picture a reed that’s bent but not snapped, and a wick burning so faintly it barely glows. Notice what God does with them: he doesn’t throw them away. Tell him plainly which one you feel like today.',
          'Matthew 12 applies this verse to Jesus. A bruised reed was useless for anything, and a smoking wick was usually pinched out, yet he treats both gently. Feeling like a burden doesn’t change how he sees you.',
        ],
      },
      {
        title: 'Do one kind thing for your body.',
        body: 'Eat something, take a shower, lie down for ten minutes. Care is an action before it’s a feeling.',
        more: [
          'Pick the simplest one: a glass of water, a piece of toast, a warm shower, clean clothes, ten minutes lying down with your eyes closed. Do it slowly and on purpose, the way you’d care for someone you love. Then notice how your body feels.',
          'When you feel like a burden, it’s common to stop looking after yourself, as if you don’t deserve it. Acting as if you’re worth caring for comes before believing it. Basic care also gives your body a bit more to work with, which tends to help your mood.',
        ],
      },
      {
        title: 'Tell someone how bad it is.',
        top: true,
        verse: 'Galatians 6:2',
        body: 'If “burden” thoughts are turning into thoughts of not being here, please talk to someone today.',
        link: HELP,
        more: [
          'Be direct, even if it feels dramatic: “I’ve been having thoughts that everyone would be better off without me.” Say it to a friend, a family member, a pastor, a doctor or a helpline. If you’re thinking about how you would end your life, go to the nearest emergency room or ask someone to take you, now.',
          'Feeling like a burden is closely linked to thoughts of suicide, and it grows in silence. Telling someone doesn’t burden them. It gives them the chance to help, and most people would far rather know. Saying it out loud also makes it easier to get the right support.',
        ],
      },
    ],
  },
  {
    slug: 'alone',
    label: 'I feel completely alone',
    positive: 'I’m not alone',
    thought: 'I feel alone, but that doesn’t mean no one cares. Reaching out to one person is a small, real step.',
    group: 'Alone or hopeless',
    title: 'You’re not as alone as it feels.',
    intro: 'Loneliness lies about who’s around. Let’s test it.',
    steps: [
      {
        title: 'Text one person.',
        top: true,
        body: 'It doesn’t need to explain anything. Try: “Having a hard day. Could you check on me later?”',
        more: [
          'Pick someone who has been kind before, even if you haven’t spoken in a while. Copy the message as it is, or write your own. Press send before you talk yourself out of it. If they don’t reply straight away, that’s about their day, not about you.',
          'Loneliness tells you that nobody wants to hear from you, so you stop reaching out, which makes you lonelier. A short, honest message breaks that cycle. Most people are glad to be asked, and it gives them a simple way to help.',
        ],
      },
      {
        title: 'Read this slowly, twice.',
        body: 'Feeling alone doesn’t mean you are.',
        verse: 'Deuteronomy 31:8',
        more: [
          'Read it once to take it in, then again slowly, as if it were said to you by name. Pause on “he will not leave you or forsake you.” If you like, write it on a piece of paper and keep it by your bed.',
          'These words were spoken to Joshua as he was about to lose Moses, his mentor, and lead a whole nation without him. They’re promises for someone facing a lonely road. The feeling of being alone is real, but it isn’t the full picture of who is with you.',
        ],
      },
      {
        title: 'Go where people are.',
        verse: 'Psalm 139:9-10',
        body: 'Loneliness tells you to hide, so do the opposite. A café, a church, a mall, a park bench. You don’t have to talk to anyone. Being near people helps.',
        from: 'DBT',
        more: [
          'Choose somewhere it’s normal to be on your own among others: a café, a library, a church service, a park, a busy shop. Stay for twenty minutes. Say thank you to the person who serves you, or smile at someone. That’s enough.',
          'DBT calls this opposite action: when a feeling pushes you toward something unhelpful, you do the opposite. Loneliness pushes you to withdraw. Studies have found that even brief chats with strangers lift people’s mood more than they expect.',
        ],
      },
      {
        title: 'If no one answers, call a helpline.',
        body: 'Talking to a stranger trained to listen counts. They’re there for exactly this.',
        link: HELP,
        more: [
          'You don’t need to be in a crisis to call. You can say: “I’m feeling really alone and I just needed to talk to someone.” The person will listen and may ask a few questions. You can stay on as long as you need and hang up whenever you want.',
          'Helplines are staffed by people trained to listen without judging or rushing. Talking to a stranger can feel easier than talking to someone you know, because there’s nothing to protect. It’s a way through tonight while you rebuild other connections.',
        ],
      },
    ],
  },
  {
    slug: 'giving-up',
    label: 'I feel like giving up',
    positive: 'I can keep going, one day at a time',
    thought: 'I’m worn out from trying so hard for so long. I don’t have to fight everything at once. I can put something down, rest, and take just today.',
    group: 'Alone or hopeless',
    title: 'You’ve been carrying a lot.',
    intro: 'Wanting to give up usually means you’re exhausted, not that you’ve failed. Let’s make the load lighter.',
    steps: [
      {
        title: 'Ask what you want to give up.',
        top: true,
        body: 'Is it a task, a hope, or your life? If it’s your life, please tell someone today.',
        link: HELP,
        more: [
          'Finish the sentence honestly: “I want to give up on…” If the answer is a job, a plan, a relationship or a goal, the next steps can help. If it’s living, tell someone now: a friend, a family member, a pastor, a doctor or a crisis line. If you think you might act on it, go to the nearest emergency room.',
          '“Giving up” can mean very different things, and the difference matters. Naming it clearly tells you whether you need rest and support, or urgent help. Both are reasons to reach out, not to keep it to yourself.',
        ],
      },
      {
        title: 'Put one thing down.',
        verse: 'Matthew 11:28',
        body: 'You may be carrying too much. Cancel, postpone or hand off one thing this week.',
        more: [
          'List what you’re carrying right now: work, family, money, health, church, other people’s problems. Pick one thing that can wait, be shared or be dropped. Send the message today: “I can’t do this right now. Can we move it?” or “Could you take this one?”',
          'Wanting to give up on everything is often a sign that the load is bigger than your current strength. Giving up one thing on purpose is different from collapsing. It frees energy for what matters most.',
        ],
      },
      {
        title: 'Shrink the time you’re facing.',
        body: 'Not the next year. Just today. If today is too much, just the next hour.',
        from: 'DBT',
        more: [
          'Say to yourself: “I only have to get through the next hour.” Plan that hour: eat something, rest, one small task. When it’s over, plan the next one. Don’t think about next month unless you have to.',
          'DBT calls this one moment at a time. Exhaustion makes the whole future feel like one long, impossible stretch. Breaking it into small pieces makes it bearable, and you only ever live one piece at a time anyway.',
        ],
      },
      {
        title: 'Count what you’ve already come through.',
        body: 'Write down the hard things you’ve survived. You’re still here after all of them.',
        from: 'CBT',
        more: [
          'Make a list of hard times you’ve already got through: losses, illnesses, bad years, days you thought you couldn’t face. Next to each, write one thing that helped, even a little. Keep the list somewhere you can find it.',
          'When you’re exhausted, your mind forgets how much you’ve already carried. A list of what you’ve survived is real evidence of strength you don’t feel right now, and it often points to what has helped before.',
        ],
      },
      {
        title: 'Choose how you carry what you can’t change.',
        body: 'Some of this you can’t fix today. You still get to decide how you meet it.',
        from: 'logotherapy',
        more: [
          'Split what you’re carrying into two lists: what could change with help, and what you truly can’t change right now. Get help with the first list. For the second, finish this sentence: “Even with this, I want to be someone who…” Patient, honest, still kind to the people around me, still praying. Pick one small way to live that today.',
          'Viktor Frankl, who lost most of his family in the Holocaust, wrote that circumstances can take almost everything except the freedom to choose our attitude toward them. He was clear that suffering you can remove, you should remove, and that includes getting treatment for depression. But where pain can’t be avoided, how you carry it can still give your days meaning.',
        ],
      },
      {
        title: 'Let the Spirit pray for you.',
        body: 'Too tired even to pray? You don’t have to find the words.',
        verse: 'Romans 8:26',
        more: [
          'Read the verse slowly. If you can, just sigh, or say “help.” That’s enough. You can also ask someone else to pray for you today.',
          'Paul writes that when we don’t know what to pray, the Spirit prays for us with groans too deep for words. Faith isn’t only for strong days. When you have nothing left, you’re still held.',
        ],
      },
    ],
  },
  {
    slug: 'hopeless',
    label: 'I feel hopeless, like nothing will ever get better',
    positive: 'There is hope, and things can get better',
    thought: 'Hopelessness is a symptom, not a forecast. I can’t see the way forward right now, but that doesn’t mean there isn’t one.',
    group: 'Alone or hopeless',
    title: 'Hopeless is a feeling, not a forecast.',
    intro: 'Depression is very sure about the future, and very often wrong. You don’t have to feel hopeful to do these.',
    steps: [
      {
        title: 'Name it as a symptom.',
        body: 'Say, “This is the depression talking about the future.” It feels like knowledge. It’s a symptom.',
        from: 'CBT',
        more: [
          'When the thought comes, “it will always be like this,” add a label in front of it: “Depression is telling me it will always be like this.” Say it out loud if you can. You don’t need to believe the opposite yet.',
          'Hopelessness is one of the core symptoms of depression. It colours predictions about the future, so they feel certain when they’re really guesses made on a bad day. Most people with depression do get better, including many who were sure they never would.',
        ],
      },
      {
        title: 'Look back for one time it changed.',
        body: 'Think of a time you were sure something would never get better, and it did, even a little.',
        from: 'CBT',
        more: [
          'Write down a time things felt stuck or unbearable: a loss, an illness, a bad stretch at school or work. Then write what changed afterwards, even partly. If nothing comes to mind, ask someone who knows you well to remind you.',
          'Hopelessness only looks forward, and it forgets that your life has already changed many times, sometimes for the better. Remembering a real example doesn’t prove everything will be fine. It weakens the claim that nothing ever changes.',
        ],
      },
      {
        title: 'Put one thing on the calendar.',
        top: true,
        body: 'Something small to look forward to this week: a meal, a walk, a call, a film.',
        from: 'BA',
        more: [
          'Pick something modest you would have liked before: coffee with a friend, a favourite meal, a walk somewhere green, an episode of a show. Put it on a specific day and time, and tell someone if it helps you keep it. Then do it, even if you don’t feel like it when the time comes.',
          'Depression shrinks the future to an empty, grey stretch. A planned, concrete good thing puts something back in it. Behavioural activation finds that pleasant, scheduled activities lift mood over time, and having something ahead of you is a small, real form of hope.',
        ],
      },
      {
        title: 'Make a hope box.',
        verse: 'Romans 15:13',
        body: 'Gather a few reasons to keep going: photos, kind messages, a verse, a song. Keep them in one place.',
        from: 'CBT',
        link: { href: '/plan/', label: 'Write your reasons in a safety plan' },
        more: [
          'Use a shoebox, an envelope or a folder on your phone. Add a photo of people you love, a kind message someone sent you, a verse, a song, a reminder of something you want to do one day. Add one thing today. Open it when hope runs low.',
          'Therapists who work with people in deep hopelessness often build a “hope kit” with them. On the worst days you can’t think of reasons, so you gather them on a better day and keep them ready. It’s a way of letting your clearer self speak to your struggling self.',
        ],
      },
      {
        title: 'Borrow someone else’s hope.',
        top: true,
        body: 'Ask someone who has been through it, or who loves you, to hold the hope for now.',
        link: HELP,
        more: [
          'Say it plainly: “I can’t see how this gets better. Can you hold on to hope for me for a while?” Ask a friend, a pastor, a doctor or someone who has recovered from depression how it changed for them. If hopelessness has turned into thoughts of ending your life, tell someone today.',
          'Hope often comes back through other people before it comes back inside us. Hopelessness is also one of the strongest warning signs of suicide, and one of the things treatment helps most. Asking for help is not giving up. It’s one of the most hopeful things you can do.',
        ],
      },
      {
        title: 'Hear what God is doing.',
        body: 'He speaks of making a way in the wilderness. You don’t have to see it yet.',
        verse: 'Isaiah 43:18-19',
        more: [
          'Read the verse slowly. If you want to pray, be honest: “I can’t see any way through. Show me one.” That counts as a prayer of hope.',
          'These words were spoken to people in exile, who had every reason to think their story was over. God’s answer is that he’s doing something new, already springing up, though they can’t yet see it. Christian hope rests on what God does, not on how hopeful you feel.',
        ],
      },
    ],
  },
  {
    slug: 'didnt-ask',
    label: 'I didn’t ask to be born. I don’t want to live anymore',
    crisis: true,
    thought: 'I’m worn out by what life asks of me and by how much it hurts. Not wanting to live shows how heavy this is. It isn’t a decision I have to act on, and both the load and the pain can get lighter with help.',
    group: 'Alone or hopeless',
    title: 'It makes sense that you’re this tired.',
    intro: 'You didn’t choose to be here, and right now the responsibilities and the suffering feel like too much to go through. Stay with us for a few minutes. If you think you might act on this, go to the nearest emergency room now.',
    steps: [
      {
        title: 'Check how close this feels.',
        top: true,
        body: 'Is it “I wish I didn’t exist,” or are you thinking about how to end your life? If it’s the second, get help now.',
        link: HELP,
        more: [
          'Ask yourself honestly: do I have a plan, a method, or a time in mind? If yes, or if you’re not sure you’ll stay safe, call a crisis line, tell someone near you, or go to the nearest emergency room now. If it’s more of a heavy wish not to be here, keep going with these steps, and still tell someone today.',
          'Wishing you weren’t alive is common in depression, and it matters even without a plan. It can move closer to action when things pile up. Knowing where you are tells you what kind of help you need, and how soon.',
        ],
      },
      {
        title: 'Name what you can’t face.',
        body: 'Write down the responsibilities and the suffering you don’t want to go through. Often it’s those you want to end, not your whole life.',
        from: 'PST',
        verse: 'Psalm 55:22',
        more: [
          'Make two lists: the responsibilities that feel impossible (work, bills, family, other people’s expectations) and the suffering you don’t want to keep going through. Next to each, write one word: drop, share, delay, or get help. Pick one item and take the first step today, or ask someone to help you with it.',
          'Problem-solving therapy starts by turning one huge, shapeless weight into a list of separate problems. Each one alone is more manageable, and some can be put down or handed over. When the load gets lighter, the wish not to live often loosens too.',
        ],
      },
      {
        title: 'Write down one reason to stay today.',
        body: 'Not a reason for the rest of your life. Just one for today: a person, a pet, a plan, something you’d miss.',
        link: { href: '/plan/', label: 'Add it to your safety plan' },
        more: [
          'Write one reason to stay alive today, however small: someone who would miss you, an animal who depends on you, a song, a meal, the hope of feeling different one day. If nothing comes, write why you’re still here reading this. Add it to your safety plan so you can find it on a worse day.',
          'You didn’t choose to be born, but you can choose what you hold on to now. People who keep their reasons for living written down and close by find it easier to get through the worst moments. Small reasons count. They often carry people further than big ones.',
        ],
      },
      {
        title: 'Turn the question around.',
        body: 'Instead of “Why should I have to live?”, ask “What is today asking of me?” The answer can be very small.',
        from: 'logotherapy',
        more: [
          'Write the question at the top of a page: “What is today asking of me?” Then answer it with something concrete and near: someone to check on, an animal to feed, a task only you know how to do, a person who would be hurt if you were gone. You don’t have to feel glad about it. Just name one thing that is waiting for you.',
          'Viktor Frankl spoke with fellow prisoners in the camps who wanted to die. He stopped asking what they expected from life and asked what life still expected from them. For one man it was a child waiting abroad; for another, books only he could finish. You didn’t ask to be born, but someone or something may still be waiting for you, and that can be enough to stay for today.',
        ],
      },
      {
        title: 'Get help for the suffering itself.',
        top: true,
        body: 'Pain this constant is a reason to see a doctor or counsellor, not something you have to just endure.',
        more: [
          'Book an appointment with a doctor or counsellor and say it plainly: “I don’t want to live anymore. I can’t face my responsibilities, and I’m tired of suffering.” If cost or waiting lists are in the way, a crisis line can point you to free or quicker help.',
          'Depression makes suffering feel endless and pointless, but it is one of the most treatable causes of it. Therapy, medicine, rest and support all make a real difference, often within weeks. You don’t have to go through all of it on your own strength.',
        ],
      },
      {
        title: 'You’re not the first to say this to God.',
        body: 'Job and Jeremiah both wished they had never been born. God didn’t turn away from them.',
        verse: '2 Corinthians 4:8-9',
        more: [
          'Read Job 3 or Jeremiah 20:14–18 if you want to see how honestly they spoke. Then tell God, in your own words, that you didn’t ask for this and you don’t want to go on. Ask him to hold you through today.',
          'The Bible keeps these cries instead of hiding them, and God answered both men with his presence, not a lecture. Paul, writing after great suffering, says he was struck down but not destroyed. Feeling this way doesn’t mean you’re beyond help or beyond God’s care.',
        ],
      },
    ],
  },
  {
    slug: 'want-to-die',
    label: 'I want to die',
    crisis: true,
    thought: 'I’m in so much pain that I want it to stop. Pain like this can be treated, the urge rises and falls, and I don’t have to face it alone.',
    group: 'Alone or hopeless',
    title: 'We’re glad you’re still here.',
    intro: 'Stay with us for a few minutes. If you think you might act on this tonight, go to the nearest emergency room now.',
    steps: [
      {
        title: 'Make where you are safer.',
        top: true,
        body: 'If there’s something you’ve thought of using, put it away, give it to someone, or go somewhere else for now.',
        link: { href: '/plan/', label: 'Make a safety plan' },
        more: [
          'Move anything you’ve thought of using out of reach: another room, a locked drawer, a neighbour’s house, or into someone else’s hands. If you can’t do that, take yourself away from them instead: go outside, sit with other people, go somewhere public.',
          'The strongest urges usually rise and fall within minutes to hours. Putting distance between you and the means gives that wave time to pass. It’s one of the most effective ways to prevent suicide, and it’s a central part of safety planning.',
        ],
      },
      {
        title: 'Get through the next ten minutes.',
        body: 'Not the rest of your life. Cold water on your face, then breathe out slower than you breathe in. Skip the cold water if you have a heart condition.',
        breathe: true,
        from: 'DBT',
        more: [
          'Fill a bowl with cold water, or soak a cloth, and hold it to your face for 15 to 30 seconds while you hold your breath. Then breathe in for four and out for six, ten times. If you can, walk fast or do jumping jacks for a minute. Repeat whatever helped. Skip the cold water if you have a heart condition, a slow heart rate or an eating disorder.',
          'DBT teaches these as crisis survival skills, for moments when the pain is too strong to think through. Cold on your face slows your heart rate quickly, and long out-breaths calm your body down. They don’t fix anything. They help you ride out the worst of it.',
        ],
      },
      {
        title: 'Hear the thought as a thought.',
        body: 'Say, “I’m having the thought that I want to die.” Often it means, “I want this pain to stop.”',
        from: 'ACT',
        more: [
          'Say the thought slowly with “I’m having the thought that…” in front of it. Then ask: what exactly do I want to stop? The loneliness, the shame, the exhaustion? Write that down. That’s the thing to bring to someone, and it can change.',
          'ACT calls this defusion: stepping back so a thought is something you notice, not an order you must follow. Wanting to die is usually a sign of pain that feels unbearable and endless. Pain like that can be treated, even when it doesn’t feel that way.',
        ],
      },
      {
        title: 'Hear how God answered Elijah.',
        body: 'Elijah asked to die. God didn’t scold him. He sent food, water and rest.',
        verse: '1 Kings 19:7',
        more: [
          'Read 1 Kings 19:3–8. Notice that Elijah says plainly, “It is enough; now, O Lord, take away my life.” Then notice what comes next. Tell God plainly how you feel, too. He has heard it before.',
          'Elijah wasn’t weak or faithless. He had just seen one of the great victories of his life, and then he collapsed. God’s answer wasn’t a lecture. It was care for his body, twice, and the words “the journey is too great for you.” You’re not meant to carry this alone either.',
        ],
      },
      {
        title: 'Tell someone today.',
        top: true,
        verse: 'Psalm 40:1-2',
        body: 'Please don’t keep this to yourself. Tell someone near you, or call a crisis line now.',
        link: HELP,
        more: [
          'Say it directly: “I’ve been thinking about killing myself.” Say it to a friend, a family member, a pastor, a doctor or a helpline. If you don’t want to be alone, ask them to stay with you, or to come over. If you think you might act on it, go to the nearest emergency room or ask someone to take you, now.',
          'Saying it out loud doesn’t make it more likely to happen. It brings help closer, and it lets someone stay with you through the worst hours. Many people who once wanted to die are glad, later, that they’re still here.',
        ],
      },
    ],
  },
  {
    slug: 'just-bad',
    label: 'I don’t know. It’s just bad.',
    positive: 'It’s going to be okay',
    thought: 'I don’t need a reason for a bad day. This is hard right now, and I can still get through the next hour.',
    group: 'Not sure',
    title: 'You don’t need a reason.',
    intro: 'Sometimes it’s just heavy. That’s common with depression, and it isn’t your fault.',
    steps: [
      {
        title: 'Read this first.',
        body: 'God is close to people who feel exactly like this.',
        verse: 'Psalm 34:18',
        more: [
          'Read it slowly, then stay with it for a minute. You don’t have to feel anything, or understand why it’s bad. Let the words be there. If you want to pray, “I’m crushed” is a whole prayer.',
          'This verse doesn’t say God is near to people who have worked out what’s wrong. It says he’s near to the brokenhearted and the crushed in spirit. You don’t need a reason, a plan or the right feelings for him to come close.',
        ],
      },
      {
        title: 'Let it be heavy for now.',
        body: 'Fighting the feeling often makes it heavier. Try saying: “This is how it is right now. I don’t like it, and I can still get through the next hour.”',
        from: 'DBT',
        more: [
          'Sit with your hands resting open on your lap, palms up. Breathe out slowly. Say the sentence once, or your own version of it. When you notice yourself arguing with the feeling, say it again.',
          'DBT calls this radical acceptance: fully acknowledging what’s happening without approving of it or giving up. Fighting reality adds a second layer of suffering on top of the first. Accepting it doesn’t make the feeling go away, but it often makes it lighter to carry.',
        ],
      },
      {
        title: 'Drink water and eat something.',
        body: 'Anything easy. Hunger and thirst make everything heavier.',
        more: [
          'Choose something that needs no effort: a banana, toast, yoghurt, a handful of nuts, leftovers, crackers with cheese. Have a glass of water with it. If you haven’t eaten all day, start small and eat slowly.',
          'Hunger and thirst can make you tired, irritable, foggy and low, and depression often makes people forget to eat or drink. Food and water won’t lift depression on their own, but they take away one thing that makes it heavier.',
        ],
      },
      {
        title: 'Get outside for five minutes.',
        body: 'Even just the doorstep. Daylight and air are small, but they help.',
        more: [
          'Put on your shoes and step out of the door. Stand still, or walk to the end of the street and back. Look up at the sky, notice the temperature, listen for one sound. If going out isn’t possible, open a window and stand next to it.',
          'Daylight, fresh air and a change of scene all affect mood. Outdoor light is many times brighter than indoor light, even on a cloudy day, and it helps steady your body clock. Even a few minutes outside has been linked to lower stress.',
        ],
      },
      {
        title: 'Do the smallest useful thing.',
        top: true,
        body: 'Wash one cup. Reply to one message. Then stop, if you want to.',
        from: 'BA',
        more: [
          'Look around and pick something that takes under two minutes: wash one cup, throw away one piece of rubbish, reply to one message, straighten your bed. Do it, then notice that it’s done. If you want to, do one more.',
          'Behavioural activation, a core part of CBT for depression, works by building small wins. Depression says nothing is worth doing, and a finished task, however tiny, is a small piece of evidence against that. Small actions also tend to lead to slightly bigger ones.',
        ],
      },
      {
        title: 'Tell one person today.',
        body: '“I’m not doing great” is enough. You don’t have to carry it alone.',
        verse: 'Galatians 6:2',
        more: [
          'Text or say it plainly: “I’m not doing great today. I don’t need you to fix it, I just wanted you to know.” Choose someone who is usually kind. If you’d like company, ask for something specific: a call, a walk, or for them to come over.',
          'Galatians 6:2 asks Christians to carry each other’s burdens, which means sometimes letting others carry yours. Saying it out loud makes the heaviness less lonely, and asking for something specific makes it easier for people to help.',
        ],
      },
    ],
  },
];

export const ending = {
  title: 'You did something. That counts.',
  body: 'On a heavy day, small things are big things.',
  verse: 'Lamentations 3:22-23',
};

// The safety plan page (/plan/). Follows the six steps of the Stanley-Brown Safety Plan
// (Stanley & Brown, Cogn Behav Pract 2012), plus reasons for living. The wording is our own.
// `id` is the key each answer is saved under in localStorage, so don't rename one once it's live.
export type PlanPart = { id: string; kicker: string; title: string; prompt: string; example: string; link?: { href: string; label: string } };

export const plan: PlanPart[] = [
  {
    id: 'signs',
    kicker: 'Step 1',
    title: 'My warning signs',
    prompt: 'Thoughts, feelings, situations or habits that tell me a crisis may be starting.',
    example: 'Not sleeping. Staying in my room all day. Thinking “what’s the point?” Fighting with someone at home.',
  },
  {
    id: 'calm',
    kicker: 'Step 2',
    title: 'Things I can do on my own',
    prompt: 'Things that calm me or take my mind off it, without needing anyone else.',
    example: 'Cold water on my face. A walk around the block. A long shower. A playlist that helps.',
    link: { href: '/things-to-try/', label: 'Find ideas in Things to try' },
  },
  {
    id: 'places',
    kicker: 'Step 3',
    title: 'People and places that take my mind off it',
    prompt: 'People I can be around, and places I can go, without having to talk about how I feel.',
    example: 'My cousin, and her number. The café near school. Youth group on Friday nights.',
  },
  {
    id: 'people',
    kicker: 'Step 4',
    title: 'People I can ask for help',
    prompt: 'People I can tell how I’m really doing. Write their numbers too, so I don’t have to look for them.',
    example: 'Mama. My friend from work. The pastor at my church.',
  },
  {
    id: 'pros',
    kicker: 'Step 5',
    title: 'Professionals and crisis lines',
    prompt: 'My doctor, counsellor or clinic, with their numbers, and the nearest hospital emergency room.',
    example: 'My doctor and her clinic number. The guidance office at school. The emergency room at the nearest hospital, and how I’d get there.',
  },
  {
    id: 'safe',
    kicker: 'Step 6',
    title: 'Making my space safe',
    prompt: 'What I might use to hurt myself, and how I’ll put it out of reach or get away from it.',
    example: 'Give my pills to Mama to keep. Stay at my tita’s for a few days if I need to.',
  },
  {
    id: 'reasons',
    kicker: 'Remember',
    title: 'My reasons to keep living',
    prompt: 'People, pets, plans and hopes. Big or small, they all count.',
    example: 'My little brother. My dog. Finishing school. Seeing the sea again.',
  },
];

export type Item = { title: string; body: string; more: string[]; verse?: string; links?: { href: string; label: string }[]; from?: Method; top?: boolean; breathe?: boolean };

// Exercise and music items lean on: Noetel et al., BMJ 2024 (exercise for depression, 218 trials);
// Balban et al., Cell Reports Medicine 2023 (cyclic sighing); Seligman et al., 2005 (three good things);
// music therapy's iso principle. Watch/read items lean on: Yeo et al., J Environ Psychol 2020 (virtual nature on TV eased
// boredom and negative mood); WHO Doing What Matters / Self-Help Plus trials (ACT-based guided self-help);
// Anderson et al., BJGP 2005 (CBT self-help books, Feeling Good the most tested); Bogaert et al., Appl Psychol Health
// Well-Being 2024 (daily 1-min nature clips, RNT and dampening fell, happiness rose; high and low awe alike, no non-nature
// control, general adults). Laughter item: Zhao et al., J Adv Nurs 2019 (9 RCTs, small-moderate drop in depression);
// van der Wal & Kok, Soc Sci Med 2019 (laughter therapies eased depression; simulated laughter beat humour).
// Planet Earth II link is on The Travel Edit, a BBC Studios channel. Awe: Monroy & Keltner, Perspect Psychol Sci 2023;
// Bai et al., JPSP 2017 (small self). Good-day photos: Speer & Delgado, Nat Hum Behav 2017; Askelund et al., Nat Hum Behav 2019.
// Laughter: Zhao et al., Complement Ther Clin Pract 2019 (meta-analysis, small trials). Every link was checked live on 2026-12-10; editorial playlists can be retired, so recheck now and then.
// Items adapted from Sheena's own published notes (rest, habits, experiments, creating, self-talk, body first,
// emotions, suffering, sleep, starting, not rushing, replacing habits) lean on:
// Torre & Lieberman, Emot Rev 2018 (putting feelings into words, review);
// Kross et al., JPSP 2014 (own-name self-talk); Conner et al., J Posit Psychol 2018 (everyday creativity);
// Milkman et al., Manage Sci 2014 (temptation bundling, effect faded over time); He et al., PLoS One 2020 (phone off
// before bed, small trial); Lally et al., Eur J Soc Psychol 2010 (habits, about 66 days on average, 18 to an estimated 254).
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const ytm = (list: string) => `https://music.youtube.com/playlist?list=${list}`;
const spotify = (id: string) => `https://open.spotify.com/playlist/${id}`;
export type Section = { name: string; items: Item[] };
export type Group = { slug: string; name: string; tab: string; line: string; sections: Section[] };

export const library: Group[] = [
  {
    slug: 'none',
    name: 'Almost no energy',
    tab: 'Almost none',
    line: 'Things you can do lying down.',
    sections: [
      {
        name: 'Breathe',
        items: [
          {
            title: 'Breathe in for four, out for six',
            breathe: true,
            top: true,
            body: 'Five slow rounds. The long breath out calms your body.',
            from: 'DBT',
            more: [
              'Lie on your back or side with a hand on your stomach. Breathe in through your nose for four, then out slowly for six. Let your stomach rise rather than your chest. If counting is too much, just make each out-breath a bit longer than the in-breath.',
              'Slow out-breaths switch on the part of your nervous system that calms you down, and your heart slows a little with each one. DBT uses paced breathing as one of its quickest ways to bring down a strong feeling. It takes no energy, and nobody can tell you’re doing it.',
            ],
          },
          {
            title: 'Two breaths in, one long breath out',
            body: 'Breathe in through your nose, take a second short breath in on top, then let it all out slowly through your mouth. In a Stanford study, five minutes of this a day lifted mood more than meditation did.',
            more: [
              'Breathe in through your nose until your lungs feel full, then take one more short sip of air on top. Then breathe out slowly and completely through your mouth, for longer than both in-breaths together. Repeat at your own pace for one to five minutes.',
              'This is called cyclic sighing, and it copies the sigh your body does on its own when it needs to settle. The double breath in fills the lungs fully, and the long breath out slows your heart. In the Stanford study, people who did it for five minutes a day for a month had a bigger lift in mood than people who meditated.',
            ],
          },
          {
            title: 'Take a three-minute breathing space',
            body: 'One minute noticing what you’re thinking and feeling. One minute following your breath. One minute feeling your whole body, lying here.',
            from: 'MBCT',
            more: [
              'Lie still. In the first minute, ask “What’s going on in me right now?” and notice thoughts, feelings and sensations without changing them. In the second, focus only on your breath, low in your belly. In the third, widen your attention to your whole body lying here, and the sounds around you.',
              'This short practice comes from MBCT, which was designed to help people who have been depressed stay well. It works like an hourglass: wide, narrow, wide. It helps you notice what’s happening before it pulls you under, and it’s short enough for the worst days.',
            ],
          },
        ],
      },
      {
        name: 'Calm your body',
        items: [
          {
            title: 'Soften your face and open your hands',
            body: 'Let your jaw go loose, the corners of your mouth lift a little, palms turned up. Your body stops bracing, and your mind often follows.',
            from: 'DBT',
            more: [
              'Let your forehead go smooth, unclench your jaw, let your tongue rest. Let the corners of your mouth lift very slightly, softer rather than smiling. Then rest your hands palms up, fingers relaxed. Stay like this for a minute and breathe slowly.',
              'DBT calls these half-smiling and willing hands. Your body and mind influence each other: a clenched jaw and fists tell your brain you’re under threat, and a soft face and open hands tell it you’re not. It’s a way to start accepting a hard moment with your body before your mind is ready.',
            ],
          },
          {
            title: 'Tense and let go',
            body: 'Squeeze your fists for five seconds, then let go. Work through your arms, shoulders, face, stomach and legs. A body that has just let go of tension finds it hard to stay wound up.',
            more: [
              'Tense each area firmly but not painfully for five seconds, then let it go all at once and rest for ten. Go in order: fists, arms, shoulders, face, stomach, legs, feet. Breathe out as you let go. Skip any area that’s injured or sore.',
              'This is progressive muscle relaxation. Low mood and anxiety both make muscles tighten without you noticing. Tensing first makes the release easier to feel, and over time you learn to spot tension and drop it on purpose.',
            ],
          },
          {
            title: 'Stretch without getting up',
            body: 'A slow, guided 12 minutes on the floor or your bed. Stop whenever you like.',
            links: [{ href: yt('BiWDsfZ3zbo'), label: 'Wind Down Yoga, 12 min (YouTube)' }],
            more: [
              'Lay a blanket on the floor, or stay in bed. Follow the video at your own pace, and skip anything that hurts or feels like too much. Breathe slowly through each stretch. If twelve minutes is too long, do the first three and stop.',
              'Gentle stretching eases tension that builds up when you’re low or anxious, and slow movement with slow breathing calms the body. Yoga is among the kinds of exercise with good evidence for easing depression, and even gentle forms seem to help.',
            ],
          },
          {
            title: 'Put a hand on your heart',
            body: 'Feel its warmth and let your breathing slow to a gentle rhythm. Then talk to yourself in the warm voice you’d use with someone you love: “This is hard. It makes sense that I feel this way.”',
            from: 'CFT',
            more: [
              'Rest one or both hands on your chest and feel the warmth and gentle pressure. Let your breathing slow until it’s a little deeper and calmer. Then speak to yourself warmly, in your head or out loud. You can add: “I’m here. I’m not going anywhere.”',
              'Compassion-focused therapy teaches that we all have a soothing system, the one that calms a child held by a loving parent. Warm touch, slow breathing and a kind voice can switch it on, even when the kindness comes from yourself. Depression often comes with harsh self-criticism, and this answers it directly.',
            ],
          },
          {
            title: 'Give yourself a butterfly hug',
            breathe: true,
            body: 'Cross your arms over your chest and tap slowly, left then right, like wings, while you breathe in for four and out for six.',
            more: [
              'Cross your arms over your chest so each hand rests just below the opposite collarbone, and hook your thumbs together like the body of a butterfly. Close your eyes or look softly at the floor. Tap slowly with your hands, left then right, like wings. As you tap, breathe in through your nose for four and out for six. Keep going for one to three minutes, letting thoughts and feelings pass without following them, and stop when your body feels a little calmer.',
              'The butterfly hug was created in Mexico in the late 1990s to calm children after a hurricane, and it has since been taught after disasters around the world. It borrows the left-right tapping used in EMDR, a therapy for trauma, and adds the warmth of holding yourself and the calm of slow breathing. Research on it is still limited, but it’s gentle and many people find it soothing. If it brings up painful memories, open your eyes, stop, and press your feet into the floor; that kind of memory work is best done with a therapist.',
            ],
          },
          {
            title: 'Comfort your five senses',
            body: 'A soft blanket, a warm drink, a smell you like, a familiar song, something gentle to look at. Pick one or two. Comforting yourself is a skill, not a weakness.',
            from: 'DBT',
            more: [
              'Go through one sense at a time and choose something kind for it. Touch: a blanket, a warm bath, a pet. Taste: a warm drink, a favourite snack. Smell: soap, coffee, fresh air. Sound: a familiar song, rain. Sight: a photo, a candle flame, the sky.',
              'DBT calls this self-soothing with the senses. It’s a way of getting through a painful moment without making it worse. Your senses connect straight to your body’s calming system, often faster than thoughts can.',
            ],
          },
          {
            title: 'Do a slow body scan',
            body: 'Move your attention from your toes up to your head, a little at a time. Notice each part without trying to change it. If your mind wanders, that’s normal. Just come back.',
            from: 'MBCT',
            more: [
              'Lie on your back with your arms by your sides. Start with the toes of one foot and notice whatever is there: warmth, pressure, tingling, or nothing at all. Move slowly up that leg, then the other, then your stomach, chest, arms, neck and face. Falling asleep is fine.',
              'The body scan is one of the core MBCT practices. Depression keeps your attention stuck in thinking, especially going over problems. Moving attention through the body, without trying to change anything, trains you to step out of thinking mode and into simply noticing.',
            ],
          },
          {
            title: 'Find the part that feels okay',
            body: 'Somewhere in your body probably feels all right, even now: your hands, your feet, your earlobes. Rest your attention there for a while.',
            from: 'somatic therapy',
            more: [
              'Lie still and look for one place that feels neutral or comfortable. It doesn’t need to feel good, just not bad. Notice what’s there: warmth, weight, the touch of the sheet. If your attention drifts to a part that hurts or feels heavy, visit it briefly, then come back to the part that feels okay.',
              'Somatic therapists call this finding a resource. When you feel awful, it can seem as if every part of you feels awful. Noticing a place that doesn’t gives your body a small signal of safety, and moving gently between it and the hard places helps your body settle without being flooded.',
            ],
          },
          {
            title: 'Rock gently',
            body: 'Lying on your side or sitting with your arms around your knees, rock slowly back and forth. Let it be as small as you like.',
            from: 'dance therapy',
            more: [
              'Find a slow, steady rhythm, about as fast as a calm breath. You can rock side to side, forward and back, or sway your head on the pillow. Hum along if you like. Keep going for a minute or two, or for as long as it feels soothing.',
              'Rhythm is one of the first things dance movement therapists work with. Slow, repeated movement is how we soothe babies, and it still calms the body in adults. It’s movement you can do with almost no energy, and it reminds your body that it can still move and be comforted.',
            ],
          },
          {
            title: 'Turn everything down',
            body: 'If noise, light or people feel like too much, make the room dim and quiet for ten minutes. Nothing glowing, nothing talking.',
            more: [
              'Close the curtains, switch off what you can, and put your phone face down with the sound off. Pull something soft around you. If you can’t control the room, try earphones with nothing playing, a hood, or a few minutes in the bathroom with the light off.',
              'When you’re worn down, ordinary sounds and lights can feel harsh. Less coming in gives your body a chance to settle. Give it an end, ten or twenty minutes, so it stays a rest and doesn’t turn into hiding away for the day.',
            ],
          },
        ],
      },
      {
        name: 'Settle your mind',
        items: [
          {
            title: 'Name five things you can see',
            body: 'It pulls your mind back into the room.',
            more: [
              'Look around slowly and name five things, adding a detail to each: a colour, a shape, a texture. If you have the energy, carry on with four things you can hear, three you can feel, two you can smell and one you can taste. Say them out loud or in your head.',
              'This is called grounding. Going through your senses one at a time pulls your attention away from heavy thoughts and back into the room. It works because it’s hard to look closely at something and spiral at the same time.',
            ],
          },
          {
            title: 'Drop anchor',
            body: 'Notice what’s going on inside you, the thoughts and the heavy feelings. Then press your feet or back into the bed and notice that too. Then notice the room: what you can see and hear. You’re not making the storm go away, just holding steady in it.',
            from: 'ACT',
            more: [
              'Go through the three parts, then repeat them a few times. Acknowledge: “There’s sadness here. There’s the thought that it’ll never get better.” Connect with your body: press down, stretch your fingers, breathe. Engage with the room: five things you can see, three you can hear, and what you’re doing right now.',
              'This exercise from ACT is called dropping anchor. An anchor doesn’t stop a storm; it holds a boat steady until the storm passes. You don’t have to get rid of painful thoughts and feelings to stay grounded, and acknowledging them, rather than fighting them, often makes them easier to hold.',
            ],
          },
          {
            title: 'Say “I’m having the thought that…”',
            body: 'Put it in front of a harsh thought: “I’m having the thought that I’m useless.” It puts a little space between you and the thought. Or picture each thought on a leaf, floating past on a stream.',
            from: 'ACT',
            more: [
              'Notice a harsh thought and say it plainly: “I’m useless.” Then say: “I’m having the thought that I’m useless.” Then: “I notice I’m having the thought that I’m useless.” For the leaves, picture a gentle stream, place each thought on a leaf as it comes, and watch it float away.',
              'ACT calls this defusion. When you’re tangled up in a thought, it feels like the truth. When you step back, you can see it’s words in your mind. The thought may keep coming, but it has less power to push you around.',
            ],
          },
          {
            title: 'Let the feeling rise and fall',
            body: 'Name it: sad, scared, empty. Don’t push it away or feed it. Watch it like a wave. Feelings peak and pass more quickly when we stop fighting them.',
            from: 'DBT',
            more: [
              'Name the feeling in one word and notice where it sits in your body. Then watch it, as if it were a wave: it builds, peaks and passes. Don’t push it down, and don’t feed it with more thoughts about it. If it rises again, watch the next wave the same way.',
              'DBT calls this mindfulness of current emotion. Most strong feelings rise and fall within minutes if we don’t keep restarting them, and pushing them away or going over why we feel them keeps them going. Watching them teaches you that you can feel a lot and still get through it.',
            ],
          },
          {
            title: 'Colour something in',
            body: 'A colouring page, a doodle, or a pattern you fill in square by square. It gives your hands and eyes one gentle job.',
            from: 'art therapy',
            more: [
              'Use whatever is near: a colouring book, a printed page, the edge of a notebook, or a drawing app on your phone. Pick colours you like and fill the shapes slowly. Staying inside the lines doesn’t matter. Stop whenever you want.',
              'Art therapists use simple, repetitive making like this to help people settle. It holds your attention lightly, so there’s less room for heavy thoughts, without asking you to think hard or talk about anything. Finishing even a small corner gives you something you made today.',
            ],
          },
        ],
      },
      {
        name: 'Watch and listen',
        items: [
          {
            title: 'Listen to slow, calm music',
            body: 'Slow music without words helps your breathing and heart rate settle. Weightless by Marconi Union was written with sound therapists for exactly this.',
            links: [
              { href: spotify('37i9dQZF1DX4sWSpwq3LiO'), label: 'Peaceful Piano on Spotify' },
              { href: ytm('RDCLAK5uy_lbcexX19-ShfMgzXpxayVFh_9l4Dml-kg'), label: 'Mellow Solo Piano on YouTube Music' },
              { href: yt('UfcAVejslrU'), label: 'Weightless on YouTube' },
            ],
            more: [
              'Put on headphones or play it quietly, lie back and close your eyes. Try following one instrument through the piece. If the music starts making you sadder, switch it off or pick something else. There’s no right length; stop when you’ve had enough.',
              'Slow music can help your breathing and heart rate slow down to match it. Weightless was made to do exactly that, and its tempo eases down as it plays. Music without lyrics gives your mind somewhere to rest without giving it words to chew on.',
            ],
          },
          {
            title: 'Watch the ocean for a while',
            body: 'Slow footage of a coral reef, with no talking and no music. In a University of Exeter study, watching an undersea reef on an ordinary screen eased boredom and low mood.',
            links: [
              { href: yt('nMAzchVWTis'), label: 'The Coral Reef, BBC Earth (YouTube)' },
              { href: yt('2QPbriKs_sI'), label: 'Planet Earth II islands, no narration, BBC (YouTube)' },
            ],
            more: [
              'Watch it full screen with the sound low, lying down if you like. Don’t try to learn anything. Follow one fish, or watch the light moving on the water. Stay for as long as it feels good, even if that’s only a few minutes. If you’d like something other than the sea, the Planet Earth II footage is just as quiet.',
              'Nature calms people even through a screen. In the Exeter study, people who were feeling bored and low watched an undersea reef and felt better afterwards. In another trial, people who watched a one-minute nature clip every day for a week brooded less and felt happier. It’s a way to get some of what nature gives when you can’t get outside.',
            ],
          },
          {
            title: 'Look at something vast',
            body: 'Watch the Earth turning below the space station. Feeling small next to something huge is called awe, and in studies even a few minutes of it lifted mood and quieted going over things.',
            verse: 'Psalm 8:3-4',
            links: [
              { href: yt('fO9e9jnhYK8'), label: 'Earth from space, live (Sen, YouTube)' },
              { href: yt('q10jgdT4CP0'), label: '60 views of Earth from space (Sen, YouTube)' },
            ],
            more: [
              'Watch full screen, with the room dim if you can. Look for city lights at night, storms from above, the thin blue line of the atmosphere. You don’t need to think anything about it. Just let it be big.',
              'Awe is the feeling of meeting something larger than yourself. Researchers find it shrinks the sense of self, which turns down the inner voice that goes over and over your problems. Psalm 8 describes the same thing: looking up at the heavens, and being amazed that God is mindful of us at all.',
            ],
          },
        ],
      },
      {
        name: 'Pray and rest',
        items: [
          {
            title: 'Pray without words',
            body: 'Just sigh, or say “help.” You don’t have to know what to ask for.',
            verse: 'Romans 8:26',
            more: [
              'Lie still and let a sigh out. Or say one word: “help,” “please,” “Jesus.” If even that is too much, just turn your attention toward God for a moment, the way you’d glance at someone in the room. That counts.',
              'Romans 8:26 says that when we don’t know what to pray, the Spirit prays for us “with groanings too deep for words.” Your sighs and silences aren’t failed prayers. Paul says God himself carries them.',
            ],
          },
          {
            title: 'Pray one short line, slowly',
            body: '“Lord Jesus Christ, Son of God, have mercy on me.” Say it with your breath, as many times as you like.',
            more: [
              'Breathe in on “Lord Jesus Christ, Son of God” and out on “have mercy on me.” Keep it slow and quiet, in your head or under your breath. When your mind wanders, come back to the first word. There’s no number to reach.',
              'This is the Jesus Prayer, which Orthodox Christians have prayed for centuries, while working, walking or lying awake. It echoes the blind man in Luke 18 who called out to Jesus for mercy, and Jesus stopped for him. Asking for mercy here isn’t calling yourself worthless. It’s asking someone who loves you for help.',
            ],
          },
          {
            title: 'Put down “I should have more faith”',
            verse: '2 Corinthians 12:9',
            body: 'Being depressed isn’t proof that your faith is weak. You can beg God to take it away, and still trust him while it’s here.',
            more: [
              'Tell God plainly what you want: “Please take this away.” You don’t have to sound calm or grateful first. Then, if you can, add: “Stay with me while it’s here.” If the second part is too hard today, leave it at the first.',
              'Paul asked three times for his “thorn” to be taken away, and it stayed. The answer he got was grace for living with it, not a complaint about his faith. Jesus suffered too. Getting help isn’t a lack of trust either: you can pray, see a doctor and take medicine, all in the same week.',
            ],
          },
          {
            title: 'Let yourself rest',
            body: 'Rest isn’t laziness. Jesus told tired people to come away and rest.',
            verse: 'Mark 6:31',
            more: [
              'Choose to rest on purpose, instead of lying there feeling guilty. Give it a time, maybe thirty minutes. Get comfortable, close your eyes or look out of a window, and tell yourself: “I’m allowed to rest now.” When the guilt comes back, say it again.',
              'Depression often brings deep tiredness and guilt about the tiredness, and the guilt makes rest less restful. In Mark 6, Jesus sees his friends worn out, with no time even to eat, and tells them to come away and rest. Rest is something he gives, not something you earn.',
            ],
          },
          {
            title: 'Ask what kind of tired this is',
            body: 'Heavy, wired, foggy, peopled-out, lonely? Different kinds of tired need different kinds of rest.',
            more: [
              'Pick the closest one. Heavy: water, food, a short nap. Wired: slow breaths out, something warm, no more caffeine. Foggy: an hour without screens, one gentle thing at a time. Peopled-out: time alone, without apologising for it. Lonely: a short message, or sitting near someone. Sad: let yourself cry, or tell someone kind.',
              'Sleep doesn’t fix every kind of tired, which is why you can lie down for hours and get up no better. Naming what’s missing makes it easier to choose something that helps. If you’ve been exhausted for weeks whatever you do, tell a doctor. Depression can cause it, and so can things like anaemia or thyroid problems.',
            ],
          },
          {
            title: 'Not sure whether to rest or get up? Test it.',
            body: 'Picture one small thing, like walking to the gate. If you feel neutral or a little curious, go. If everything tightens, lie down for ten minutes without your phone, then ask again.',
            more: [
              'Pick something real and small: the gate, the kitchen, a seat outside. Picture yourself doing it and notice what your body does. Go if it feels all right. If it doesn’t, rest for ten minutes and try the picture again. If the answer is still no, choose something smaller, like sitting up.',
              'Rest helps until it doesn’t. If a few days of lying down have left you more anxious, or the quiet has filled up with the same thoughts, you may need a gentle nudge more than another nap. This is only a small guess, so you can change your mind afterwards. If the answer has been no for days, tell someone, and tell a doctor.',
            ],
          },
          {
            title: 'Cry if you need to',
            body: 'Tears aren’t weakness. Jesus wept, and God keeps count of yours.',
            verse: 'Psalm 56:8',
            more: [
              'Let it come without fighting it. Find somewhere private if you can, keep tissues close, and let it run its course. Afterwards, drink some water and wash your face. If you feel you need to cry but can’t, a sad film or song sometimes helps it come.',
              'Crying is one of the ways your body releases strong feeling, and many people feel calmer afterwards. Jesus wept at his friend’s tomb, even knowing what he was about to do. Psalm 56:8 says God keeps your tears in his bottle. None of them are wasted.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'little',
    name: 'A little energy',
    tab: 'A little',
    line: 'Five minutes, maybe ten.',
    sections: [
      {
        name: 'Look after your body',
        items: [
          {
            title: 'Drink a glass of water',
            body: 'Then eat something simple: bread, fruit, crackers. Anything counts.',
            more: [
              'Fill a glass and drink it slowly. Then find something that needs no cooking: bread, a banana, an apple, crackers, yoghurt, leftover rice. Sit down to eat it if you can. Set a reminder to eat again in a few hours.',
              'Depression often wrecks appetite and routine, and an empty stomach or mild dehydration makes tiredness, irritability and low mood worse. Eating and drinking won’t fix depression, but they take away one thing that makes it heavier.',
            ],
          },
          {
            title: 'Wash your face or shower',
            body: 'Cold water on your face for ten seconds can lift you a little.',
            more: [
              'If a shower feels like too much, start with your face: cold water for ten seconds. If you can manage a shower, keep it short and warm, and finish with a few seconds of cool water if you like. Put on clean clothes afterwards, even if they’re pyjamas.',
              'Washing is often one of the first things depression takes away, and getting it back, even partly, tends to lift how you feel about yourself. Cold water wakes the body up, and a warm shower eases tension and helps you feel more like yourself.',
            ],
          },
          {
            title: 'Open a window or step outside',
            body: 'Light and fresh air, even for a minute.',
            more: [
              'Open a window wide and stand next to it for a minute, breathing slowly. Or step outside the door, onto a balcony or into a garden. Look at the sky, and at something far away. If it’s sunny, let it fall on your face.',
              'Daylight helps set your body clock, which shapes sleep, energy and mood. Outdoor light is far brighter than indoor light, even on dull days. Fresh air and a change of view also break up the sameness of a day indoors.',
            ],
          },
          {
            title: 'Check five basics before you judge your life',
            body: 'Have you slept? Eaten? Had water? Moved a little? Seen daylight? Look after the first “no” before you believe what your mind is saying.',
            links: [{ href: '/help/#lines', label: 'See who to call' }],
            more: [
              'Go down the list in order and stop at the first “no.” Do the smallest version of it: a banana, a glass of water, a stretch, a minute at the window, an early night. Then look at the big question again, or leave it until morning.',
              'A tired, hungry brain doesn’t tell you it’s tired and hungry. It tells you that everything is pointless and everyone is annoyed with you. The basics won’t cure depression, but big conclusions are worth less late at night on an empty stomach. If you’re thinking about ending your life, don’t work through a list first. Call someone now.',
            ],
          },
          {
            title: 'Do yoga made for low days',
            body: 'Gentle and guided. Yoga is one of the kinds of exercise with the best evidence for easing depression.',
            links: [
              { href: yt('Sxddnugwu-8'), label: 'Yoga for Depression, 16 min (YouTube)' },
              { href: yt('56qmbIzE3qo'), label: 'Mental Health Break, 10 min (YouTube)' },
            ],
            more: [
              'Lay out a mat or a towel and follow along. Go at your own pace, skip anything that hurts, and stop when you need to. If sixteen minutes feels long, start with the ten-minute one. Notice how your body feels afterwards.',
              'In a large review of over 200 trials, yoga was one of the forms of exercise most clearly linked to easing depression. It combines movement, stretching and slow breathing, which together calm the body and lift your energy a little.',
            ],
          },
          {
            title: 'Walk around your living room',
            body: 'March in place along with a video. No going outside, nothing to buy.',
            links: [{ href: yt('k_SoCdUlBvM'), label: 'Beginner 1 Mile Walk, 15 min (YouTube)' }],
            more: [
              'Clear a little space, put the video on and follow along. Slow down or skip moves when you need to. Fifteen minutes is the goal, but five still counts. Drink some water afterwards.',
              'Walking is one of the forms of exercise with the strongest evidence for easing depression, and it doesn’t have to happen outside. Walking indoors removes the hardest parts: getting ready to go out, deciding where to go, and being seen.',
            ],
          },
        ],
      },
      {
        name: 'Get through a hard moment',
        items: [
          {
            title: 'Cool a spike down fast',
            body: 'When a feeling is overwhelming, hold your breath and put your face in cold water, or press something cold to your eyes and cheeks, for thirty seconds. It slows your heart quickly. Skip this if you have a heart condition.',
            from: 'DBT',
            more: [
              'Fill a bowl with cold water, take a breath, and hold your face in for up to thirty seconds. Or lie back with a cold pack or a bag of ice wrapped in a cloth over your eyes and cheeks. Lean forward if you can. Skip this if you have a heart condition, a slow heart rate or an eating disorder.',
              'Cold water on the face sets off the dive reflex, which slows your heart and calms your body quickly. It’s the first of DBT’s TIPP skills, meant for when a feeling is so strong you can’t think. It buys a few minutes of calm, enough to choose what to do next.',
            ],
          },
          {
            title: 'STOP before you react',
            body: 'Stop. Take a step back and breathe. Observe what’s happening, inside you and around you. Proceed with what will help, not what the feeling wants.',
            from: 'DBT',
            more: [
              'Stop: freeze for a moment and don’t act. Take a step back, even literally, and breathe once or twice. Observe: what are you feeling, thinking and wanting to do, and what’s happening around you? Then proceed by asking what will help, and doing that.',
              'STOP is a DBT skill for moments when a strong feeling pushes you toward something you might regret, like sending an angry message or giving up on something. A few seconds’ pause is often enough to choose a better response.',
            ],
          },
          {
            title: 'Make the moment a little better',
            body: 'DBT counts prayer as one of its skills for getting through a hard moment, alongside picturing a calm place, finding any meaning in it, relaxing your body, doing one thing at a time, taking a short break and encouraging yourself.',
            verse: 'Philippians 4:6-7',
            from: 'DBT',
            more: [
              'Pick one or two. Picture a calm, safe place in detail. Ask whether anything good or meaningful could come from this. Pray, handing the moment to God. Relax your shoulders and jaw. Give all your attention to one small task. Take a short break, even five minutes. Tell yourself, “I can get through this.”',
              'In DBT these are called IMPROVE skills, ways to get through a moment you can’t change right now without making it worse. Philippians 4:6–7 frames prayer the same way: bring everything to God, and his peace will guard your heart, even while the situation stays the same.',
            ],
          },
          {
            title: 'Distract yourself on purpose',
            body: 'Distraction isn’t running away when it gets you through a wave. Do something absorbing, help someone, watch something funny, count every blue thing in the room. Come back to the problem when you’re steadier.',
            from: 'DBT',
            more: [
              'Choose something that takes your full attention: a puzzle, a game, a funny video, a phone call, cleaning, helping someone. Give it a set time, like thirty minutes. When the time is up, check in. If the feeling has dropped, come back to the problem. If it hasn’t, give it a little longer.',
              'DBT teaches distraction as a skill for getting through a crisis. It’s different from avoidance because it’s on purpose and time-limited. At the peak of a feeling it’s very hard to think clearly, and distraction lets the wave pass so you can deal with things from steadier ground.',
            ],
          },
          {
            title: 'Shake it out',
            body: 'Stand up and shake your hands, then your arms, shoulders and legs, for about a minute. Then stand still and notice how your body feels.',
            from: 'somatic therapy',
            more: [
              'Start with your hands, loose at the wrists, then let the shaking spread up your arms and into your shoulders. Bounce gently on your knees. Let your jaw go loose. After a minute, stop, stand still, and notice what you feel: tingling, warmth, a heartbeat slowing down.',
              'Animals often shake after a scare, and somatic therapists use gentle shaking to help the body come down from alarm. Strong feelings show up as tension and restlessness. Shaking gives that energy somewhere to go, and the stillness afterwards helps you feel the change.',
            ],
          },
          {
            title: 'Hum one song',
            body: 'Hum a song you know well, slowly, from start to finish. Feel the buzz in your chest and face.',
            from: 'music therapy',
            more: [
              'Pick something slow and familiar: a hymn, a lullaby, a song from when you were young. Hum it softly with your mouth closed, letting each note last. If you’d like, put a hand on your chest to feel the vibration. Sing the words instead if you’re somewhere you can.',
              'Music therapists use singing and humming because they shape your breathing. Each line is a long, slow breath out, which helps your heart rate settle. A familiar tune also gives your mind something easy and comforting to follow.',
            ],
          },
          {
            title: 'Text one person',
            body: '“Having a hard day” is enough. You don’t need to explain.',
            verse: 'Ecclesiastes 4:10',
            more: [
              'Choose someone safe. Copy the message or write your own, and send it before you overthink it. You can add what you need: “Can you call later?” or “Just distract me with something.” If you don’t hear back, try someone else.',
              'Ecclesiastes 4 warns about falling with no one there to help you up. Depression pulls you away from people just when you need them most. A short text is the smallest step back toward them, and it gives them a way to help.',
            ],
          },
        ],
      },
      {
        name: 'Untangle your thoughts',
        items: [
          {
            title: 'Write your thoughts down',
            body: 'As a messy list. Getting them out of your head makes room.',
            more: [
              'Grab paper or your phone and write without stopping for five minutes. Spelling and sense don’t matter. When you’re done, you can tear it up, keep it, or circle one thing worth acting on.',
              'Writing thoughts and feelings down, often called expressive writing, has been studied for decades, and many people find it eases stress. Once thoughts are on paper, your mind doesn’t have to keep holding them, and they’re easier to look at from the outside.',
            ],
          },
          {
            title: 'Find a more exact word than “bad”',
            body: 'Finish this sentence: “Right now I feel ____, because ____.” Lonely, ashamed, disappointed and overstimulated each need something different.',
            from: 'DBT',
            more: [
              'Try a few words until one fits: sad, scared, resentful, guilty, bored, left out, worn out. More than one can be true. If you don’t know why, write “because I don’t know yet.” Then ask what that feeling might need: company, rest, an apology, a boundary.',
              '“Bad” gives you nothing to work with. A more exact word gives you somewhere to start, and in studies, putting a feeling into words often took some of the heat out of it. The feeling is real and worth listening to, even when what it says about you isn’t true.',
            ],
          },
          {
            title: 'Draw how it feels',
            body: 'If the feeling were a colour and a shape, what would it be? Put it on paper. It doesn’t need to look like anything.',
            from: 'art therapy',
            more: [
              'Take any paper and whatever you have to draw with. Choose a colour for how you feel and let your hand move: scribbles, a heavy block, a tangle, a storm. When it’s done, look at it for a moment. If you like, draw a second picture of what you wish you felt, or add one small thing that helps.',
              'Art therapists use drawing because some feelings are hard to put into words. Getting the feeling out onto paper puts a little distance between you and it, so you can look at it instead of being inside it. Skill doesn’t matter at all. What helps is the making, not how it turns out.',
            ],
          },
          {
            title: 'Check one harsh thought',
            top: true,
            body: 'Write it down. Under it, write what shows it’s true and what shows it isn’t. Then write a fairer way to say it.',
            from: 'CBT',
            more: [
              'Pick the thought that hurts most, like “I’m a failure.” Rate how much you believe it, from 0 to 100. Make two columns, evidence for and evidence against, and be as fair as a judge. Then write a balanced thought that fits all the evidence, like “I failed at this, and I’ve done other things well.” Rate the original thought again.',
              'This is a thought record, one of the main tools in CBT. Depression produces thoughts that feel true but leave out half the facts. Writing the evidence down, instead of arguing in your head, makes the fuller picture easier to see.',
            ],
          },
          {
            title: 'Answer with something you can believe',
            body: 'Skip the cheerful slogans. Try “This is hard, and I can get through the next hour,” or “I’m upset, and this won’t last forever,” or “I can ask for help.”',
            from: 'CBT',
            more: [
              'Listen for the words “always,” “never” and “I can’t stand this.” Write one calmer sentence that’s still true. You’re allowed to keep the part that hurts: “I hate this, and I’ve got through days like it before.” Save the one that works where you’ll see it on a bad day.',
              'Forced positivity tends to bounce off, because part of you knows it isn’t true. A coping statement doesn’t pretend that things are fine. It only lets go of the claim that you can’t survive them, and that is usually the part doing the most harm.',
            ],
          },
          {
            title: 'Name the thinking trap',
            body: 'Depression and anxiety bend thoughts in familiar ways: expecting the worst, mind-reading, all-or-nothing, “should” rules, calling yourself names. Spot which one a thought fits. Naming it loosens its grip.',
            from: 'CBT',
            more: [
              'When a painful thought shows up, write it down and ask which trap it fits. Expecting the worst: “This will be a disaster.” Mind-reading: “They think I’m stupid.” All-or-nothing: “If it isn’t perfect, it’s a failure.” “Should” rules: “I should be over this by now.” Name-calling: “I’m pathetic.” Write the trap’s name next to it.',
              'CBT calls these cognitive distortions: predictable ways depression and anxiety bend thinking. Naming the pattern puts a little distance between you and the thought. Once you can see it as a trap, it’s easier to look for a fairer view.',
            ],
          },
          {
            title: 'Give your worries an appointment',
            body: 'Pick fifteen minutes later today as worry time. When a worry shows up before then, jot it down and tell it, “Not now, later.” When the time comes, many won’t seem urgent anymore.',
            from: 'MCT',
            more: [
              'Choose the same fifteen-minute slot each day, not too close to bedtime. During the day, jot down worries as they come and say “later.” At worry time, go through the list: plan what you can do something about, and let the rest go. When the time is up, stop, even mid-worry.',
              'This is called worry postponement, and it’s used in both metacognitive therapy and CBT. Stopping worry is hard, but delaying it is easier. Many people find that by the time worry time comes, most of the list feels less urgent. It also shows you that you have more say over worry than it seems.',
            ],
          },
          {
            title: 'Ask if the worrying is helping',
            body: 'Going over things can feel useful, even responsible. Ask honestly: has it solved anything yet? If not, you’re allowed to leave it alone.',
            from: 'MCT',
            more: [
              'Write down what you believe the worrying does for you: “It keeps me prepared,” “If I stop, I’ll miss something,” “It shows I care.” Then look back over the last few days. Did it actually prepare you, or just wear you out? Next time a worry arrives, try leaving it alone for ten minutes, without arguing with it, and see what really happens.',
              'Metacognitive therapy works on beliefs about thinking itself. Many people keep worrying and brooding because, underneath, they believe it helps, or that they couldn’t stop if they tried. Testing those beliefs shows you that a thought can be left alone, and that you have more say over worry than it feels.',
            ],
          },
          {
            title: 'Weigh a harsh thought against what God says',
            body: 'Write down the harshest thing depression says about you. Next to it, write what Scripture says to people who feel this way. Then write what you actually believe.',
            verse: 'Psalm 34:18',
            from: 'RCBT',
            more: [
              'Pick one thought, like “God must be tired of me” or “I’m beyond help.” Write it at the top of a page. Underneath, write a verse that speaks to it, such as Psalm 34:18. Then ask: if this verse is true, what does it say about my thought? Write a fairer version in your own words, like “I feel crushed, and God is near to the crushed.”',
              'This is how religiously integrated CBT works: the same steps as a thought record, with your own faith as part of the evidence. Depression often turns faith into accusation, saying God is disappointed or far away. Checking those thoughts against what Scripture actually says can loosen their grip.',
            ],
          },
          {
            title: 'Write to yourself as a kind friend would',
            body: 'Imagine someone wise and warm who knows everything you’re going through. Write a short letter from them to you. What would they notice? What would they want for you?',
            from: 'CFT',
            more: [
              'Picture someone wise, warm and strong who understands everything you’re going through and never judges. They can be real or imagined. Write a short letter from them to you: let them name what’s hard, what they see in you, and what they hope for you. Read it back slowly.',
              'Compassion-focused therapy uses this to build a kinder inner voice. People who are hard on themselves often find it easier to imagine kindness coming from someone else first. Writing it down gives you something to come back to when the inner critic gets loud.',
            ],
          },
          {
            title: 'Talk to yourself by name',
            body: 'Use your own name, the way a friend would: “Ana, this is hard. You’ve got through hard days before. What’s the next small thing?”',
            more: [
              'Say it out loud if you’re alone, or in your head if you’re not. Start with your name, say what’s hard, then say one kind and true thing. Keep the tone warm. If it turns into a scolding, stop and try again as if you were talking to someone you love.',
              'It feels silly, and it can still help. Research suggests that using your own name instead of “I” makes strong feelings easier to manage. It gives you a little distance from them, and most of us are kinder to other people than to ourselves.',
            ],
          },
          {
            title: 'Ask what the scrolling is for',
            body: 'If you’ve been on your phone for hours, ask gently: what was I feeling just before I picked it up?',
            more: [
              'Think back to the moment before. Were you bored, lonely, worried, avoiding something? Finish the sentence: “I think I was trying not to feel…” Then ask what that feeling needs. Lonely might need a message to one person. Worried might need the worry written down. If you don’t know, that’s fine. Stand up and get some water.',
              'Scrolling is often a way to get away from a feeling, not a sign that you’re weak. It works for a minute, which is why it’s hard to stop. Being curious about it helps more than being ashamed of it, because shame is one more feeling to scroll away from.',
            ],
          },
        ],
      },
      {
        name: 'Notice the good',
        items: [
          {
            title: 'Look for pinpricks of joy',
            body: 'Simple joys in life: the first sip of something warm, a patch of sun, a dog going past. Micro joys are how we survive macro grief.',
            more: [
              'Keep an eye out for one tiny thing today: a colour in the sky, a clean pillowcase, a song you forgot you liked. It doesn’t have to make you happy. Just notice it was there, and if another one turns up, notice that too.',
              'A small joy doesn’t cancel grief, and it isn’t meant to. Both can be true in the same day. When the big thing can’t be fixed yet, small moments give you somewhere to rest for a second, and depression makes them easy to miss unless you’re looking.',
            ],
          },
          {
            title: 'Do one thing slowly',
            body: 'Drink a cup of tea or wash your hands with all your attention: the warmth, the smell, the feel. When your mind wanders, bring it back. That’s the whole practice.',
            from: 'MBCT',
            more: [
              'Pick an everyday task: drinking tea, washing your hands, eating a piece of fruit. Do it at half your usual speed. Notice what you can see, smell, feel and taste. When your mind drifts, notice where it went and gently bring it back.',
              'This is mindful activity, a practice from MBCT. Depression often runs on autopilot, with the mind stuck going over things while the body goes through the motions. Giving full attention to something simple trains your mind to come back to the present.',
            ],
          },
          {
            title: 'Savour one good moment',
            body: 'When something is even slightly nice, like sunlight or a good bite of food, stop for thirty seconds and really notice it. Depression skips over good moments. Savouring catches them.',
            more: [
              'When something is even a little bit nice, stop and stay with it for thirty seconds. Notice the details, and tell yourself what you like about it. Later, you can tell someone about it or write it down, which helps the moment last.',
              'Depression makes the brain quick to notice what’s wrong and slow to notice what’s good. Savouring deliberately slows down for the good. Research suggests it can strengthen good feelings and help them last longer.',
            ],
          },
          {
            title: 'Look back at one good day',
            body: 'Find a photo from a day that was good. Stay with it: where you were, who was there, what you could hear. Remembering one specific good time can ease stress and low mood.',
            more: [
              'Scroll back through your photos and pick one from a day you’d gladly live again. Then remember it in detail: the weather, the food, what someone said, what made you laugh. If a photo brings up grief or makes today feel worse by comparison, put it down and choose another, or try this another day.',
              'Depression makes good memories feel blurry and far away, and hard ones sharp. In studies, recalling specific happy memories lowered the body’s stress response, and teenagers who were better at it were less likely to become depressed later. A photo is a way in to the detail.',
            ],
          },
          {
            title: 'Write three good things',
            body: 'Before bed, write three things that went well today and why. Tiny counts: a warm meal, a kind text. In studies, people who did this for a week still felt better months later.',
            more: [
              'Each night, write three things that went well, however small. Next to each one, write why it happened: “The tea was good because I took time to make it.” “She texted because she cares.” Keep going for a week.',
              'This comes from positive psychology. In a 2005 study, people who did it for one week were happier and less depressed six months later. Depression filters out good things, and writing them down, along with why they happened, trains your attention to notice them again.',
            ],
          },
        ],
      },
      {
        name: 'Practise mindfulness',
        items: [
          {
            title: 'Sit still for five minutes',
            body: 'Sit comfortably and feel your breath going in and out. When your mind wanders, notice where it went and come back. Wandering and coming back is the practice.',
            from: 'MBCT',
            verse: 'Psalm 46:10',
            more: [
              'Set a timer for five minutes. Sit with your feet on the floor and your hands in your lap. Feel the breath wherever it’s clearest: your nose, your chest or your belly. Don’t change it. Each time your mind drifts to a worry or a plan, say “thinking” silently and bring your attention back to the next breath. If you like, rest on the words “Be still” as you breathe in and “and know” as you breathe out.',
              'Mindful breathing is the core practice of MBCT. You aren’t trying to empty your mind, which nobody can do. You’re practising the moment of noticing you’ve drifted and coming back, which is the same skill that lets you step out of a spiral of low thoughts. Christians have practised stillness before God for centuries, and the two sit easily together.',
            ],
          },
          {
            title: 'Put your thoughts on leaves',
            body: 'Picture a slow stream. Each time a thought comes, put it on a leaf and watch it float away. You don’t have to make the thoughts stop.',
            from: 'ACT',
            more: [
              'Close your eyes and imagine sitting beside a gentle stream with leaves drifting past. Whenever a thought, worry or picture comes, place it on a leaf and let the stream carry it off at its own pace. Good thoughts and bad ones both go on leaves. If you get caught up in one and lose the stream, that’s normal: notice it, and come back to the bank. Try it for three to five minutes.',
              'This is an ACT exercise called leaves on a stream. It trains you to watch thoughts come and go instead of jumping in and arguing with each one. Depression produces a lot of harsh, heavy thoughts. You can’t always stop them, but you can learn to let them pass by without being swept along.',
            ],
          },
          {
            title: 'Listen to the sounds around you',
            body: 'Close your eyes and let sounds come to you, near and far: traffic, birds, a fan, your own breath. Notice them without naming or judging them.',
            from: 'MBCT',
            verse: 'Matthew 6:26',
            more: [
              'Sit or lie comfortably and close your eyes. For three minutes, simply listen. Notice the loudest sound, then the quietest, then sounds that come and go. Notice their pitch, rhythm and where they seem to come from, instead of thinking “that’s a jeepney” or “that’s annoying.” When your mind wanders into thinking, the next sound will bring you back.',
              'Mindfulness of sounds is one of the MBCT practices. Sounds arrive on their own, so they’re an easy anchor when focusing on your breath feels hard. Jesus told anxious people to look at the birds; listening this way pulls your attention out of worry and into what is actually here.',
            ],
          },
          {
            title: 'Walk slowly and feel each step',
            body: 'Walk a few metres at half your usual speed. Feel your heel, then the ball of your foot, then your toes touch the ground. Turn and walk back.',
            from: 'MBCT',
            more: [
              'Find a short path, indoors or outside, ten or so steps long. Walk much more slowly than usual. Feel each part of the step: lifting, moving, placing. Notice your weight shifting from one leg to the other. When you reach the end, pause, turn and walk back. Keep going for five minutes. When your mind wanders, bring it back to the soles of your feet.',
              'Walking meditation is part of MBCT and suits people who find sitting still too hard, especially when anxious or restless. Your feet are always in the present, so they make a steady place to bring a wandering mind back to. It also gets you up and moving, which helps mood on its own.',
            ],
          },
        ],
      },
      {
        name: 'Watch, listen or read',
        items: [
          {
            title: 'Let music meet you, then lift you',
            body: 'Music therapists start with a song that matches your mood, then play slightly brighter ones. Try one song that sounds how you feel, then move to these. If sad songs keep you stuck, skip straight here.',
            from: 'music therapy',
            links: [
              { href: spotify('37i9dQZF1DX3rxVfibe1L0'), label: 'Mood Booster on Spotify' },
              { href: ytm('RDCLAK5uy_mAN54iG7e4mH1GxlhPRHopQCW5eXg17LI'), label: 'Ultimate Feel-Good on YouTube Music' },
            ],
            more: [
              'Start with one song that sounds the way you feel. Then choose one a little brighter, then a little brighter again. Over about fifteen minutes, let the music carry you up gradually instead of jumping straight to upbeat songs that might feel jarring.',
              'Music therapists call this the iso principle: start with music that matches your mood, then shift it bit by bit. Jumping straight from sad to cheerful can feel fake and leave you feeling more alone. Matching first, then lifting, brings your mood along with the music.',
            ],
          },
          {
            title: 'Watch something that makes you laugh',
            body: 'Put on a comedy you already love: a sitcom, a stand-up set, a funny film. In trials, laughing more often eased depression a little.',
            more: [
              'Pick something familiar rather than new. An old favourite takes less effort, and you already know it makes you laugh. One episode is enough. If nothing feels funny today, that’s the depression, not you. Let it be company, or laugh on purpose for a minute, even if it feels silly. Laughing on purpose often turns into real laughing.',
              'Reviews of laughter trials found that laughing regularly over a few weeks eased depression a little. The biggest effects came from laughing on purpose, as in laughter yoga, more than from jokes, so think of the comedy as an easy way to start laughing. Most of the trials were small and short, so it won’t fix things, but it can give you a break from the weight.',
            ],
          },
          {
            title: 'Watch a short film about depression',
            body: 'A few minutes, made by the World Health Organization. Seeing depression explained plainly can make it feel less like your fault, and easier to tell someone about.',
            links: [{ href: yt('XiCrniLQGYc'), label: 'I Had a Black Dog (WHO, YouTube)' }],
            more: [
              'Watch it through; it only takes a few minutes. If it rings true, send it to someone you trust with a line like, “This is what it’s been like for me.” That can be easier than explaining it yourself.',
              'I Had a Black Dog was written and illustrated by Matthew Johnstone, who lived with depression himself, and made with the WHO. It shows depression as an illness, not a weakness. Seeing that can ease shame and make asking for help feel more possible.',
            ],
          },
          {
            title: 'Read a psalm out loud',
            body: 'Psalm 42 was written by someone who felt like this too.',
            verse: 'Psalm 42:11',
            more: [
              'Read the whole of Psalm 42 slowly, out loud if you can. Notice where the writer talks to their own soul: “Why are you cast down, O my soul?” Then read Psalm 43, which carries on the same prayer. Pause on any line that sounds like you.',
              'The psalm was written by someone far from home, mocked, and cut off from worship. They don’t pretend things are fine. They speak honestly to God and then turn to their own soul and point it toward hope. Reading aloud slows you down and lends you words when you don’t have your own.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'some',
    name: 'Some energy',
    tab: 'Some',
    line: 'For a slightly better hour.',
    sections: [
      {
        name: 'Move your body',
        items: [
          {
            title: 'Walk for ten minutes',
            top: true,
            body: 'No destination needed. Movement is one of the most reliable things that helps. A brisker pace helps more.',
            links: [{ href: yt('X3q5e1pV4pc'), label: 'Raining? 1 Mile Happy Walk at home, 15 min (YouTube)' }],
            more: [
              'Step outside and walk anywhere, with no goal. Try to go fast enough that you’re breathing harder but could still talk. If it’s raining or you can’t go out, use the indoor walk. Aim for most days of the week.',
              'In a large review of over 200 trials, walking or jogging was among the most effective kinds of exercise for depression, and more vigorous exercise helped more. You don’t need to feel like it first. The lift in mood tends to come during or after.',
            ],
          },
          {
            title: 'Try a short strength workout',
            top: true,
            body: 'Ten minutes, low impact, no equipment. Strength training is another kind of exercise with strong evidence for easing depression.',
            links: [{ href: yt('zGf-9VVgCDw'), label: '10 Minute Beginners Workout, low impact (YouTube)' }],
            more: [
              'Follow along with the video, using just your body weight. Go at your own pace, and do fewer repetitions or skip moves when you need to. Try it two or three times a week, and notice whether you can do a little more each time.',
              'Strength training was among the most effective kinds of exercise for depression in the large 2024 review. It also gives you progress you can see and feel, which helps when depression insists nothing ever changes.',
            ],
          },
          {
            title: 'Dance to three songs',
            body: 'In a review of over 200 trials, dancing was among the kinds of exercise that eased depression most. Nobody has to see.',
            from: 'dance therapy',
            links: [
              { href: spotify('37i9dQZF1DXaXB8fQg7xif'), label: 'Dance Party on Spotify' },
              { href: ytm('RDCLAK5uy_lvhDOHjoj-PTrwErtypf8M1FMmSiVpjkI'), label: 'Dance Pop Fitness on YouTube Music' },
            ],
            more: [
              'Close the door, put on three songs you like, and move however you want. It doesn’t need to look good or follow any steps. If three feels like too many, do one. If you’d like company, ask someone to join you.',
              'Dancing combines exercise, music and often other people, and each of those helps mood in its own way. That may be why it did so well in the review: it gets you moving without feeling like a workout.',
            ],
          },
          {
            title: 'Move the way you feel',
            body: 'Put on a song that matches your mood and let your body show how you feel. Then put on a brighter song and let the movement change with it.',
            from: 'dance therapy',
            more: [
              'Close the door. For the first song, move the way the feeling wants to: slow, heavy, curled up, restless, whatever is true. For the second, choose something a little lighter and let your movements grow a little bigger. Stop after two or three songs, and notice whether anything has shifted.',
              'Dance movement therapists see the body and feelings as closely linked: how you feel shows in how you move, and changing how you move can change how you feel. Starting with your mood as it is, then shifting, means you don’t have to pretend to be fine first.',
            ],
          },
        ],
      },
      {
        name: 'Act before you feel like it',
        items: [
          {
            title: 'Do one thing you used to enjoy',
            top: true,
            body: 'Badly, briefly, without needing to enjoy it. Joy often comes back after the doing.',
            from: 'BA',
            more: [
              'Make a list of things you used to enjoy, big and small. Pick the easiest and do it for a short time, even badly. Afterwards, rate from 0 to 10 how much you enjoyed it and how much you felt you’d achieved. Plan another one for tomorrow.',
              'This is behavioural activation, a central part of CBT for depression. Depression waits to feel enjoyment before acting, but enjoyment usually returns after you act. Rating it afterwards often shows it went a bit better than you expected.',
            ],
          },
          {
            title: 'Make something, even badly',
            body: 'A drawing, a meal, a few lines of writing, a photo, a song. It only has to exist. It doesn’t have to be good.',
            more: [
              'Choose whatever needs the least setting up: a pen and the back of a receipt, an egg and some rice, your phone camera. Give it fifteen minutes. Don’t judge it while you’re making it, and don’t show anyone unless you want to.',
              'Making something gives a restless or painful feeling somewhere to go. When researchers followed people’s days, those who spent time on small creative things tended to feel a bit better the next day. It also leaves you with something that wasn’t there this morning, and you made it.',
            ],
          },
          {
            title: 'Tidy one small surface',
            body: 'One table, one shelf. A small win you can see.',
            more: [
              'Pick one small area: a bedside table, one shelf, the sink. Set a timer for five minutes. Throw away rubbish, put things where they belong, wipe it down. When the timer goes, stop, and look at what you’ve done.',
              'Clutter can feel like a visible reminder of how hard things have been. Clearing one small space gives you a quick, concrete win you see every time you walk past. Keeping it small stops it turning into another overwhelming job.',
            ],
          },
          {
            title: 'Make a dull task nicer',
            body: 'Add one good thing to a job you’re putting off: music, a favourite drink, a sunny seat, a friend on the phone.',
            more: [
              'Pick the job, then pick the treat that goes with it. Keep them together: this playlist is for dishes, that drink is for paperwork. Start both at the same moment, and do as much as you can bear.',
              'We put things off mostly because they feel bad, so making them feel a little better works on the real problem. Researchers call this temptation bundling. In one study, people went to the gym more often at first when they could only hear a gripping audiobook there.',
            ],
          },
          {
            title: 'Start anywhere but the beginning',
            body: 'Write the last line, the title or the easy bit in the middle. Wash the one cup you like. The first step doesn’t have to be step one.',
            more: [
              'Look at the task and find the part you mind least. Do that part, badly if you like. For a message, write the goodbye first. For a messy room, start with whatever is nearest your hand. When you come back to the beginning, something is already there.',
              'The beginning is often the hardest part, because it’s where you have to decide everything. Skipping it gets you moving with fewer decisions. By the time you return to it, you’re carrying on with something instead of starting it.',
            ],
          },
          {
            title: 'Cut today down to three things',
            body: 'Or one. Write down what truly has to happen today, and let the rest wait. Eating counts as one.',
            more: [
              'Write everything down, then ask of each thing: “What happens if this waits until tomorrow?” Keep up to three that can’t. Move the rest to another page so they’re out of sight. Leave a gap between the ones you keep.',
              'On a low day, a long list makes every task look equally urgent, and it’s easy to freeze and do none of them. A short list can be finished. Doing less on purpose is a plan for the energy you have today. It isn’t giving up.',
            ],
          },
          {
            title: 'Do the opposite of what it tells you',
            body: 'If depression says stay in, go out for ten minutes. If it says cancel, go anyway and leave early if you need to. Acting against the feeling can slowly change it.',
            from: 'DBT',
            more: [
              'Notice the urge: hide, cancel, stay in bed, push people away. Ask whether acting on it will help. If it won’t, do the opposite, and do it fully: go out, reply, stand up straight, speak in a steady voice. Start small, and keep going until the feeling eases a little.',
              'DBT calls this opposite action. Every emotion comes with an urge, and acting on the urge feeds the emotion. Depression urges withdrawal, which deepens depression. Acting against it, fully, is one of the most dependable ways to change how you feel.',
            ],
          },
          {
            title: 'Take one step toward what matters',
            body: 'Ask what kind of person you want to be: kind, faithful, brave, creative. Pick one and do one tiny thing today that fits it. You can act on what matters before you feel better.',
            from: 'ACT',
            more: [
              'Ask yourself: if depression weren’t in the way, how would I want to live? Choose one word, like kind, faithful, brave or creative. Then pick one tiny action today that fits it: an encouraging message, a prayer, a sketch. Do it, even if the feelings haven’t changed.',
              'ACT calls this committed action, guided by your values. Instead of waiting to feel better before living well, you act on what matters now. That brings back a sense of meaning, which depression strips away.',
            ],
          },
          {
            title: 'Plan tomorrow’s one thing',
            body: 'Write down one small task for tomorrow, so morning-you doesn’t have to decide.',
            from: 'BA',
            more: [
              'Before bed, write one small task for tomorrow on a sticky note or in your phone. Make it specific: not “sort my life out” but “send that email at 10.” Put it where you’ll see it first thing. When it’s done, tick it off.',
              'Depression makes decisions feel exhausting, especially in the morning. Deciding the night before takes that weight off. Behavioural activation uses planning like this because following a plan is easier than making a decision.',
            ],
          },
        ],
      },
      {
        name: 'Lean on people',
        items: [
          {
            title: 'Spend time with someone',
            body: 'Coffee, a walk, sitting together at church. Let people carry this with you.',
            verse: 'Galatians 6:2',
            more: [
              'Ask someone to do something simple with you: coffee, a walk, a meal, sitting together after church. You don’t have to talk about how you’re feeling unless you want to. Being together counts.',
              'Galatians 6:2 tells Christians to carry each other’s burdens, and that includes letting others carry part of yours. Isolation feeds depression, and time with people, even quiet time, is one of the most reliable protections against it.',
            ],
          },
          {
            title: 'Reconnect with someone you’ve drifted from',
            body: 'Depression shrinks your world. Message one person you used to be close to. Keep it light: “Saw this and thought of you.” Small contact rebuilds connection.',
            from: 'IPT',
            more: [
              'Think of someone you used to be close to. Send a short, light message: a memory, a photo, a song that reminded you of them. Don’t expect a long conversation straight away. If they reply warmly, suggest a call or meeting up.',
              'Interpersonal therapy works on rebuilding relationships, because isolation and depression feed each other. Small, low-pressure contact is the easiest way back in, and most people are glad to be remembered.',
            ],
          },
          {
            title: 'Do something kind for someone',
            body: 'Bake something, send an encouraging message, help a neighbour. Doing good for others is one of the more reliable ways to lift your own mood.',
            more: [
              'Choose something small and specific: bake for a neighbour, send a thank-you message, help someone with a job, give an honest compliment, give something away. Do it without expecting anything back, then notice how you feel.',
              'Studies of kindness often find that helping others lifts the helper’s mood too. It turns your attention outward, gives you a sense of purpose, and builds connection, all things depression wears away.',
            ],
          },
          {
            title: 'Ask for what you need',
            body: 'Describe the situation plainly. Say how you feel. Ask clearly for one thing, and say why it would help. Stay on track, keep your voice steady, and be open to meeting halfway.',
            from: 'DBT',
            more: [
              'Write it out first if that helps, then practise it once. Stick to facts when you describe the situation. Use “I feel” rather than blaming. Ask for one specific thing. If the conversation drifts, calmly come back to your request. If they can’t do all of it, ask what they could do.',
              'DBT calls this DEAR MAN: Describe, Express, Assert, Reinforce, stay Mindful, Appear confident, Negotiate. It’s a skill for asking for things or saying no while keeping the relationship. Depression often makes people keep quiet about their needs, which leads to resentment and loneliness. A clear structure makes speaking up easier.',
            ],
          },
          {
            title: 'Book an appointment',
            top: true,
            body: 'With a doctor, psychologist or counsellor. Getting help is a strong thing to do.',
            links: [{ href: '/help/#longer', label: 'Where to start' }],
            more: [
              'Call or message a doctor, psychologist or counsellor, or ask your barangay health center where to start. Before you go, write a few notes: how long you’ve felt this way, and how it affects your sleep, work and relationships. Bring someone with you if that helps.',
              'Depression is common and treatable, but it often doesn’t lift on its own. A professional can look at what’s going on, check for physical causes, and offer treatments that work, like talking therapy and, if needed, medicine. Booking is often the hardest step.',
            ],
          },
        ],
      },
      {
        name: 'Work a problem through',
        items: [
          {
            title: 'Solve one problem on paper',
            top: true,
            body: 'Write the problem in one sentence. List every possible fix, even silly ones. Cross out the worst, pick one, and write down its first step. Do the step, then see how it went.',
            from: 'PST',
            more: [
              'Write the problem in one clear sentence. List every possible solution without judging any of them. Note a pro and a con for each. Pick the most workable one, break it into small steps, and do the first. Afterwards, ask whether it helped. If not, try the next one on the list.',
              'This is problem-solving, a structured approach with good evidence for depression. Depression makes problems feel huge and tangled. Breaking one down on paper makes it manageable and turns worry into a plan.',
            ],
          },
          {
            title: 'Test a prediction',
            body: 'Write down what you expect, like “If I ask, they’ll be annoyed.” Then try it and see what actually happens. Depression and anxiety make confident predictions that often turn out wrong.',
            from: 'CBT',
            more: [
              'Write the prediction down and rate how strongly you believe it, from 0 to 100. Plan a small, safe test. Do it, then write down what actually happened and rate the prediction again. Try it a few times with different predictions.',
              'CBT calls these behavioural experiments. Arguing with a thought only goes so far, and real experience is much more convincing. Depression and anxiety predict rejection and failure, and testing those predictions often shows they were wrong, or that you coped better than expected.',
            ],
          },
          {
            title: 'Name what’s changed',
            body: 'Depression often follows a big change: a loss, a move, a breakup, a new job, a conflict that won’t settle. Name yours and talk it through with someone. Grief and change need to be felt, not just pushed through.',
            from: 'IPT',
            more: [
              'Think back to when the low mood started. What happened around then? A death, a move, a breakup, a new job, retirement, an illness, a falling-out? Write it down, along with what you lost and what you miss. Then talk it through with someone you trust.',
              'Interpersonal therapy looks at how depression connects with big life changes and relationships. Naming the change helps the feeling make sense, and talking through grief or change helps you move through it instead of staying stuck.',
            ],
          },
          {
            title: 'Call it an experiment',
            body: 'If a choice feels too heavy, don’t decide forever. Try one option for a week or two, then see how it went.',
            more: [
              'Write it down as a trial: “For two weeks I’ll walk before breakfast, then I’ll look at how I feel.” Put the end date in your calendar. When it comes, ask what helped, what didn’t, and whether to keep it, change it or drop it.',
              'Depression makes choices feel huge and mistakes feel permanent. A trial has an end, so there’s less to get wrong, and you learn something either way. Keep this for things you can undo. Talk to your doctor before you change or stop any medicine, and let big, permanent decisions wait until you’re steadier if you can.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'steadier',
    name: 'When you’re steadier',
    tab: 'Steadier',
    line: 'Things to build over days and weeks.',
    sections: [
      {
        name: 'Build steadier days',
        items: [
          {
            title: 'Keep the same wake-up time',
            top: true,
            body: 'Get up at the same time every day, even after a bad night, even on weekends. It’s one of the most reliable ways to steady your sleep, and your mood with it.',
            from: 'CBT',
            more: [
              'Pick a time you can keep every day, including weekends, and put the alarm across the room. Get up when it goes, even after a bad night, and get some daylight soon after. Avoid long naps. If you need one, keep it under thirty minutes and before mid-afternoon.',
              'Your body clock likes regularity. A fixed wake-up time anchors it, so you start getting sleepy at a steadier time at night. This is part of CBT for insomnia, and steadier sleep often brings steadier mood with it.',
            ],
          },
          {
            title: 'Give your phone its own place to sleep',
            body: 'Charge it across the room or just outside the door, so it isn’t the last thing you see at night or the first thing in the morning.',
            more: [
              'Pick the spot today and leave the charger there. If the phone is your alarm, across the room works well, because you have to get up to turn it off. Keep the ringer on. If your nights can get dark and you might need to call someone, keep it close enough to reach.',
              'A phone in bed keeps your mind busy at night and can swallow the first hour of the day. In a small trial of people who slept badly, those who stayed off their phones for the half hour before bed fell asleep sooner, slept longer and felt a bit better.',
            ],
          },
          {
            title: 'Take an hour for yourself before dark',
            body: 'If you stay up late because night is the only time that’s yours, give yourself some of that time earlier in the day.',
            more: [
              'Choose what you’re really staying up for: quiet, a show, a hobby, talking to a friend. Put a small piece of it in the daytime or early evening, even twenty minutes, and treat it like an appointment. Then let the evening wind down the same way each night: dim the lights, wash, read a page, pray.',
              'Staying up to get your own time back makes sense, but tomorrow pays for it, and short sleep makes low mood harder to carry. When the day already has something in it for you, there’s less to steal back at midnight. If you go to bed on time and still can’t sleep for weeks, talk to a doctor.',
            ],
          },
          {
            title: 'Look after the basics',
            body: 'Treat any illness, eat regular meals, go easy on alcohol and caffeine, keep your sleep steady and move a little each day. A run-down body makes every feeling harder to handle.',
            from: 'DBT',
            more: [
              'Pick one area this week: see a doctor about an illness you’ve been ignoring, eat three times a day, cut back on alcohol or caffeine, go to bed and get up at the same times, or walk for ten minutes a day. Add another area the following week.',
              'DBT calls these PLEASE skills, and they lower what it calls emotional vulnerability. When you’re ill, hungry, tired or hungover, every feeling hits harder and every skill is harder to use. Looking after your body gives your mind a steadier base.',
            ],
          },
          {
            title: 'Grow one tiny habit',
            body: 'Tie something very small to something you already do. After I brush my teeth, I open the curtains.',
            more: [
              'Choose the cue first: a meal, a doorway, brushing your teeth. Then make the new thing so small it’s hard to refuse: one stretch, one line of a psalm, one glass of water. Follow it with something you like, such as tea or a song. Add nothing else until it feels ordinary.',
              'Habits grow from a cue, a small action and a reward, not from willpower. In one study it took about 66 days on average for a habit to feel automatic, and for some people much longer, so slow is normal. Missing one day made little difference. If you miss more, just start again at the next cue.',
            ],
          },
          {
            title: 'Swap a habit instead of only fighting it',
            body: 'Ask what the habit gives you: comfort, escape, company, something to do. Then set out one kinder thing that gives you a bit of the same.',
            more: [
              'Match the swap to the need. For stress: a walk, a shower, slow breaths. For escape: lying down with quiet music. For company: a message to one real person. For boredom: a puzzle or something to make. Leave it where the habit usually happens, and put the habit somewhere awkward to reach.',
              'A habit that hurts you is usually doing a job, so taking it away leaves the need with nothing. Slipping back isn’t failure, and it can show you what set it off. Start again the same day if you can. If it feels out of your control, or it’s hurting you, get help early. If you drink heavily every day, ask a doctor before you stop, because stopping suddenly can be dangerous.',
            ],
          },
          {
            title: 'Plan a few things for the week',
            body: 'Put three small things in your calendar: one you enjoy, one that gives you a sense of getting something done, and one with another person. Do them whether you feel like it or not.',
            from: 'BA',
            more: [
              'Open your calendar and give each of the three a specific day and time. Keep them small enough that you’ll actually do them. Afterwards, rate each from 0 to 10 for how much you enjoyed it and how much you got done. Use what you learn to plan next week.',
              'This is activity scheduling, a key part of behavioural activation. Planned things are far more likely to happen than things you wait to feel like doing. The mix matters too, because pleasure, achievement and connection each help mood in their own way.',
            ],
          },
          {
            title: 'Track what lifts you',
            body: 'For a few days, write down what you did every few hours and rate your mood from 0 to 10. Patterns show up: what helps and what drains you. Do more of what helps.',
            from: 'BA',
            more: [
              'Use a notebook or your phone. Every two or three hours, write a few words about what you were doing and a mood rating. After three or four days, look back. Circle what came before the higher numbers, and what came before the lower ones.',
              'Activity monitoring is the first step of behavioural activation. Depression blurs days together until it feels as if nothing makes a difference. Writing it down shows what actually helps and what drains you, so you can plan more of the first and less of the second.',
            ],
          },
          {
            title: 'Make a playlist for hard days',
            body: 'On a better day, build a playlist that starts where a low day sits and climbs slowly toward hope. Then it’s ready when you need it.',
            from: 'music therapy',
            more: [
              'Start with two or three songs that sound how a hard day feels. Follow them with songs that are a little steadier, then a little warmer, and end with a few that lift you or remind you what you’re living for. Worship songs work well near the end. Keep it to about twenty minutes, and save it somewhere you can find quickly.',
              'This builds the music therapist’s iso principle into something you can use on your own: meet the mood first, then move it gently. On a low day it’s hard to choose anything, so making the choices ahead of time means all you have to do is press play.',
            ],
          },
        ],
      },
      {
        name: 'Learn a skill step by step',
        items: [
          {
            title: 'Read a short illustrated guide',
            body: 'Doing What Matters in Times of Stress is free from the World Health Organization, with short audio exercises to listen along. A few pages a day is enough. In trials, it helped people feel less distressed.',
            links: [{ href: 'https://www.who.int/publications/i/item/9789240003927', label: 'Doing What Matters (WHO, free download)' }],
            from: 'ACT',
            more: [
              'Download it and read one section a day. Each section is short, with simple drawings, and the audio exercises can be done with your eyes closed. Try them even if they seem too simple. Come back to the ones that help.',
              'The guide is based on ACT, and the WHO wrote it for people under heavy stress, including people living through war and displacement. It teaches skills like grounding, unhooking from difficult thoughts and acting on your values. In trials of the course built on it, people reported less distress.',
            ],
          },
          {
            title: 'Work through a self-help course',
            top: true,
            body: 'In many trials, self-help books based on CBT eased mild to moderate depression. Living Life to the Full is a free online course in the same style; it asks you to sign up. If you’d rather read a book, Feeling Good by David Burns has the most research behind it.',
            links: [{ href: 'https://llttf.com/course', label: 'Living Life to the Full (free course)' }],
            from: 'CBT',
            more: [
              'Sign up and work through one short module a week. Do the worksheets, even if they feel basic. If you choose Feeling Good instead, read a chapter at a time and do the exercises, not just the reading. Telling someone you’re doing it helps you keep going.',
              'Self-help based on CBT teaches you to spot unhelpful thoughts and change patterns of behaviour, skills you keep after the course ends. Most of the change comes from doing the exercises, not from reading about them.',
            ],
          },
          {
            title: 'Climb a fear ladder',
            top: true,
            body: 'List the things anxiety makes you avoid and rate each from 0 to 10. Start with one around 3. Do it, and stay until the fear drops. Repeat until it feels easy, then take the next rung. For fears tied to trauma or OCD, do this with a counsellor.',
            from: 'CBT',
            more: [
              'Write down the situations you avoid and give each one a fear rating. Put them in order, from least to most frightening. Start low, and stay in the situation until your fear has dropped by about half. Try not to lean on safety behaviours, like leaving early or holding your phone the whole time, since they stop the fear from shrinking.',
              'This is graded exposure, one of the most effective treatments for anxiety. Avoidance keeps fear alive. Facing it step by step teaches your brain that the situation is safe and that you can cope, so the fear gets smaller.',
            ],
          },
        ],
      },
    ],
  },
];


// Readings page. Text comes from web.json (fetched by scripts/fetch-web.mjs).
export const readings: { title: string; passages: { ref: string; href: string }[] }[] = [
  {
    title: 'When you wish you had never been born',
    passages: [
      { ref: 'Psalm 139:13–18', href: 'https://catenabible.com/ps/139' },
    ],
  },
  {
    title: 'When you need a reason to continue living',
    passages: [
      { ref: 'Psalm 27:13–14', href: 'https://catenabible.com/ps/27' },
      { ref: 'Ephesians 2:10', href: 'https://catenabible.com/eph/2' },
      { ref: 'Lamentations 3:21–26', href: 'https://catenabible.com/lam/3' },
      { ref: 'Lamentations 3:31–33', href: 'https://catenabible.com/lam/3' },
    ],
  },
  {
    title: 'When living feels exhausting',
    passages: [
      { ref: 'Matthew 11:28–30', href: 'https://catenabible.com/mt/11' },
      { ref: 'Psalm 73:25–26', href: 'https://catenabible.com/ps/73' },
      { ref: '2 Corinthians 1:8–10', href: 'https://catenabible.com/2cor/1' },
      { ref: '2 Corinthians 4:8–9', href: 'https://catenabible.com/2cor/4' },
    ],
  },
  {
    title: 'When you want God to heal your suffering',
    passages: [
      { ref: 'Psalm 34:17–19', href: 'https://catenabible.com/ps/34' },
      { ref: 'Psalm 147:3', href: 'https://catenabible.com/ps/147' },
      { ref: 'Isaiah 61:1–3', href: 'https://catenabible.com/is/61' },
    ],
  },
  {
    title: 'When you feel unwanted, abandoned, or unloved',
    passages: [
      { ref: 'Isaiah 41:10', href: 'https://catenabible.com/is/41' },
      { ref: '1 Peter 5:6–10', href: 'https://catenabible.com/1pt/5' },
      { ref: 'Romans 8:31–39', href: 'https://catenabible.com/rom/8' },
      { ref: 'Isaiah 49:14–16', href: 'https://catenabible.com/is/49' },
    ],
  },
];

// Graphics page (/graphics/): DBT skills as pictures. The drawings are in src/components/graphics/; short labels that sit
// inside a drawing are written there, and everything else is here. Each one needs a row in `graphics`.
export const graphics = [
  { id: 'wise-mind', kind: 'Mindfulness', title: 'Wise mind', line: 'Your thinking and your feelings are both telling you something. Wise mind is where you listen to both.' },
  { id: 'distress-scale', kind: 'Distress tolerance', title: 'Distress scale', line: 'Find the number closest to how you feel, then try the skill beside it.' },
  { id: 'urge-surfing', kind: 'Mindfulness', title: 'Urge surfing', line: 'A way to get through an urge in your body or your feelings without acting on it.' },
  { id: 'stop', kind: 'Distress tolerance', title: 'STOP', line: 'Four things to do in a crisis, before you do anything else.' },
  { id: 'barriers', kind: 'Interpersonal effectiveness', title: 'Five things that get in the way with people', line: 'Why it can be hard to ask for what you need or say no, and what helps.' },
] as const;

export const minds = [
  { id: 'rational', name: 'Rational mind', body: 'Ruled by thinking, facts and logic.' },
  { id: 'wise', name: 'Wise mind', body: 'Your inner wisdom. It brings the other two together.' },
  { id: 'emotional', name: 'Emotional mind', body: 'Ruled by feelings and urges.' },
] as const;

// The distress scale (SUDS), highest first, in bands that share a skill. `skills` are ids in `distressSkills`.
export const distressBands: { skills: string[]; levels: { n: number; name: string; body: string }[] }[] = [
  {
    skills: ['stop-skill', 'tipp'],
    levels: [
      { n: 10, name: 'Extreme distress', body: 'Out of control. You can’t function or think clearly, only react.' },
      { n: 9, name: 'High to extreme', body: 'Losing control of your emotions. You feel desperate and could make a choice you’d regret.' },
    ],
  },
  {
    skills: ['accepts'],
    levels: [
      { n: 8, name: 'High distress', body: 'Very uncomfortable feelings that you can’t bear for long.' },
      { n: 7, name: 'Moderately high', body: 'Tense and losing focus. Staying in control is hard.' },
    ],
  },
  {
    skills: ['self-soothing'],
    levels: [
      { n: 6, name: 'Moderate to strong', body: 'Bad enough that you feel something should be done.' },
      { n: 5, name: 'Moderate distress', body: 'Uncomfortable, but you can manage it with effort.' },
    ],
  },
  {
    skills: ['improve'],
    levels: [{ n: 4, name: 'Mild to moderate', body: 'You can still function, but the feeling is harder to ignore.' }],
  },
  {
    skills: ['pros-and-cons'],
    levels: [
      { n: 3, name: 'Mild distress', body: 'Slightly worried, but you can still focus.' },
      { n: 2, name: 'Minimal distress', body: 'A little upset. You only notice it if you think about it.' },
    ],
  },
  {
    skills: ['radical-acceptance'],
    levels: [
      { n: 1, name: 'No acute distress', body: 'Alert, focused and calm.' },
      { n: 0, name: 'No distress at all', body: 'Completely relaxed and at peace.' },
    ],
  },
];

// `letters` spells out a skill named by its initials. `link` goes to the fuller version elsewhere on the site.
export const distressSkills: { id: string; name: string; short: string; body: string; letters?: [string, string][]; link?: { href: string; label: string } }[] = [
  {
    id: 'stop-skill', name: 'STOP', short: 'STOP',
    body: 'Pause before you act on the feeling.',
    letters: [['S', 'Stop'], ['T', 'Take a step back'], ['O', 'Observe'], ['P', 'Proceed mindfully']],
    link: { href: '#stop', label: 'See the STOP graphic' },
  },
  {
    id: 'tipp', name: 'TIPP', short: 'TIPP',
    body: 'Calm your body fast, when the feeling is too strong to think. Skip the cold water and hard exercise if you have a heart condition or an eating disorder.',
    letters: [['T', 'Temperature: cold water on your face'], ['I', 'Intense exercise, for a few minutes'], ['P', 'Paced breathing, with a longer breath out'], ['P', 'Paired muscle relaxation: tense, then let go as you breathe out']],
    link: { href: '/things-to-try/#cool-a-spike-down-fast', label: 'How to use cold water' },
  },
  {
    id: 'accepts', name: 'Distract with ACCEPTS', short: 'Distract with ACCEPTS',
    body: 'Give your mind something else to hold while the wave passes.',
    letters: [['A', 'Activities'], ['C', 'Contributing: help someone'], ['C', 'Comparisons: a time you got through something hard'], ['E', 'Emotions: watch or hear something that brings a different one'], ['P', 'Pushing away: set the problem aside for now'], ['T', 'Thoughts: count, read, do a puzzle'], ['S', 'Sensations: something cold, sour or loud']],
    link: { href: '/things-to-try/#distract-yourself-on-purpose', label: 'How to distract yourself on purpose' },
  },
  {
    id: 'self-soothing', name: 'Self-soothing', short: 'Self-soothing',
    body: 'Be kind to each of your senses: something gentle to see, hear, smell, taste and touch.',
    link: { href: '/things-to-try/#comfort-your-five-senses', label: 'How to comfort your five senses' },
  },
  {
    id: 'improve', name: 'IMPROVE the moment', short: 'IMPROVE',
    body: 'Make a moment you can’t change a little easier to be in.',
    letters: [['I', 'Imagery: picture a calm place'], ['M', 'Meaning: look for any in this'], ['P', 'Prayer'], ['R', 'Relaxation'], ['O', 'One thing at a time'], ['V', 'Vacation: a short break'], ['E', 'Encouragement: be on your own side']],
    link: { href: '/things-to-try/#make-the-moment-a-little-better', label: 'How to make the moment better' },
  },
  {
    id: 'pros-and-cons', name: 'Pros and cons', short: 'Pros and cons',
    body: 'Write down what’s good and bad about acting on the urge, then what’s good and bad about not acting on it. Do it while you’re calm, and keep the list for when you’re not.',
  },
  {
    id: 'radical-acceptance', name: 'Radical acceptance', short: 'Radical acceptance',
    body: 'Let what has already happened be real, without approving of it or giving up. Fighting it adds more pain on top.',
    link: { href: '/things-to-try/#soften-your-face-and-open-your-hands', label: 'Start with your face and hands' },
  },
];

export const urgeTips = [
  { id: 'happen', body: 'Urges and cravings happen to everyone. You can’t get rid of them.' },
  { id: 'learn', body: 'You can learn to accept them, and ride them out without giving in.' },
  { id: 'judge', body: 'Don’t judge yourself or feel guilty for having one.' },
  { id: 'temporary', body: 'It’s temporary. It will pass on its own.' },
] as const;

export const urgeStages = [
  { name: 'Trigger', body: 'Something sets the urge off, around you or inside you.' },
  { name: 'Rise', body: 'The urge gets stronger.' },
  { name: 'Peak', body: 'It’s as strong as it will get.' },
  { name: 'Fall', body: 'It loses strength and fades on its own.' },
];

export const urgeSteps = [
  'Notice that you’re having an urge.',
  'Notice your thoughts and feelings, and where in your body you feel it.',
  'Use your breath as a surfboard. Waves rise and fall, and your breath keeps you upright until this one reaches the shore.',
  'Go on with your day once the urge has dropped to a level you can manage.',
];

export const stopSteps = [
  { id: 's', name: 'Stop', body: 'Freeze. Don’t move a muscle. Your emotions may push you to act without thinking, so don’t just react. Stay in control.' },
  { id: 't', name: 'Take a step back', body: 'Take a break. Let go. Take a deep breath. Don’t let the feeling make you act on impulse.' },
  { id: 'o', name: 'Observe', body: 'Notice what’s going on inside and outside you. What’s the situation? What are you thinking and feeling?' },
  { id: 'p', name: 'Proceed mindfully', body: 'Use wise mind to decide what to do next. Think about:', consider: ['Your goals', 'Your thoughts and feelings', 'The situation', 'Other people’s thoughts and feelings'] },
] as const;

export const barriers: { name: string; body: string; tip: string; link?: { href: string; label: string } }[] = [
  { name: 'Worry thoughts', body: 'You know what to say or do, but worry holds you back from doing it.', tip: 'Answer the worry back, use a skill that calms it, or talk it over with someone you trust.' },
  { name: 'Emotions', body: 'You have the skills, but your feelings get in the way.', tip: 'Notice your breath and find your wise mind. Try paced breathing or one of the distress skills.', link: { href: '#wise-mind', label: 'See wise mind' } },
  { name: 'Not having the skills yet', body: 'You don’t know what to say or do. People sometimes mistake this for not trying.', tip: 'Watch how others do it, then practise asking for what you need.', link: { href: '/things-to-try/#ask-for-what-you-need', label: 'How to ask for what you need' } },
  { name: 'Your surroundings', body: 'You have the skills, but the place you’re in, or the people in it, make it hard.', tip: 'Practise radical acceptance.', link: { href: '#radical-acceptance', label: 'What radical acceptance is' } },
  { name: 'Not being able to decide', body: 'You have the skills, but you can’t decide what to do or what you really want.', tip: 'List the pros and cons of asking or saying no. Then get quiet, and see what your wise mind says.', link: { href: '#pros-and-cons', label: 'How to use pros and cons' } },
];

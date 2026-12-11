/* =========================================================================
   SLIPPING THROUGH THE CRACKS: CONTENT AND SETTINGS
   This is the only file you need to edit for day-to-day changes.

   Word placeholders used in the copy:
     {plural}     clients        {Plural}     Clients
     {singular}   client         {Singular}   Client
     {possessive} clients'
   Older results copy uses [term], which means the same as {plural}.
   ========================================================================= */

window.CXQ = {

  /* ---------- SETTINGS ---------- */
  settings: {
    // "Book my free Deep Dive" button (the Deep Dive page with the Moxie scheduler)
    bookingUrl: "deep-dive.html",

    // The full 28-question audit people take before their Deep Dive
    fullAuditUrl: "slipping-through-the-cracks-full.html",

    // MailerLite embedded form for THIS quiz (not the Hidden in Plain Sight one)
    mailerlite: {
      accountId: "1241699",
      formId: "206517876906002185"
    },

    // Optional Zapier / Make catch-hook URL. Leave "" to switch off.
    webhookUrl: "",

    // Answer options for every stage question (scores 0, 1, 2)
    scale: [
      { label: "Not yet",                                  state: "notyet"   },
      { label: "Yes, because our people make it happen",   state: "people"   },
      { label: "Yes, it's designed in",                    state: "designed" }
    ],

    // When two stages tie for "biggest gap", the earlier one in this list wins.
    // Retention-first: what happens after someone joins matters most.
    gapPriority: ["s4", "s5", "s3", "s6", "s7", "s2", "s1"]
  },

  /* ---------- THE WORD FOR WHO THEY SERVE ---------- */
  terms: [
    { plural: "clients",      singular: "client"      },
    { plural: "customers",    singular: "customer"    },
    { plural: "participants", singular: "participant" },
    { plural: "members",      singular: "member"      },
    { plural: "residents",    singular: "resident"    },
    { plural: "patients",     singular: "patient"     }
  ],

  /* ---------- INTRO SCREEN ---------- */
  intro: {
    eyebrow: "The free 3-minute customer retention quiz",
    headline: "Where are the people you serve slipping through the cracks?",
    body: "Seven stages, from the first hello to the goodbye. You'll see which parts of your experience run on design, which run on your team's effort, and exactly where people are falling away without anyone noticing.",
    button: "Start the quiz",
    meta: "9 questions. About 3 minutes. Results straight away."
  },

  /* ---------- QUESTION 1 ---------- */
  termQuestion: {
    text: "First things first. What do you call the people you serve?",
    hint: "We'll use your word from here on, so the quiz speaks your language."
  },

  /* ---------- THE SEVEN STAGES (one question each, each tests one layer) ---------- */
  stages: [
    { id: "s1", name: "Getting on their radar", label: "Trigger", layer: "pr",
      context: "They don't know you exist yet. They just know something needs to change.",
      text: "We understand what our {plural} are going through before they find us, the problem and how it feels, and we speak to that, not to our solution." },
    { id: "s2", name: "Being easy to understand", label: "Research", layer: "bb",
      context: "They're looking for answers, not for you. Yet.",
      text: "Someone who's never heard of us can quickly understand what we do and who it's for." },
    { id: "s3", name: "Helping them say yes", label: "Decide", layer: "ec",
      context: "They know what they want. Committing feels risky.",
      text: "Our process is designed to ease the fears and doubts that come up when someone is about to commit." },
    { id: "s4", name: "Welcoming them in", label: "Join", layer: "id",
      context: "They said yes. Now what?",
      text: "The first 30–45 days are mapped as one clear experience, so nobody repeats information or hits unnecessary steps." },
    { id: "s5", name: "Keeping them engaged", label: "Engage", layer: "cm",
      context: "The long middle, where relationships compound or flatline.",
      text: "We adapt the experience to how each {singular} is actually progressing, not just what they told us at the start, so they can see and feel that progress for themselves." },
    { id: "s6", name: "Growing with them", label: "Grow", layer: "ci",
      context: "The {singular} isn't the same person who joined.",
      text: "Every step builds towards our {possessive} long-term goals, not just our delivery milestones, and the experience keeps that connection visible to them." },
    { id: "s7", name: "Letting them go well", label: "Go On", layer: "sm",
      context: "They've finished, paused or left. The story they tell starts here.",
      text: "If a {singular} described leaving us to someone else, they'd say something specific about how it was handled, not just that it was fine." }
  ],
  stageHint: "Answer for where you are right now, not where you want to be.",

  /* ---------- READINESS ---------- */
  readiness: {
    text: "If your results showed a clear gap, how ready would you be to act on it?",
    hint: "Choose one. There's no wrong answer.",
    options: [
      { emoji: "🚀", label: "Ready to act. Show us where to start." },
      { emoji: "🧭", label: "Ready, but we'd want help choosing what to focus on." },
      { emoji: "📋", label: "We'd need to bring our leadership or board along first." },
      { emoji: "💰", label: "We'd need to find the budget first." },
      { emoji: "👀", label: "Just curious for now." }
    ]
  },

  /* ---------- DETAILS (EMAIL) SCREEN ---------- */
  details: {
    eyebrow: "Your results are ready",
    headline: "Where should we send your results?",
    body: "Your results appear on the next screen. We'll also email you a copy with a link back to them, plus a few short notes on what to do next.",
    sectors: ["Disability", "Aged care", "Community health", "Education", "Social enterprise", "Not-for-profit (other)", "Other"],
    sizes: ["Just me / under 5", "5–20", "21–50", "51–150", "151–500", "500+"],
    smallPrint: "We'll email your results and a few short follow-ups. We never sell or share your details. Unsubscribe any time.",
    button: "Show my results"
  },

  /* ---------- RESULTS ---------- */
  results: {
    states: {
      designed: { label: "Designed in",          pill: "Designed in" },
      people:   { label: "Runs on your people",  pill: "On your people" },
      notyet:   { label: "Not yet designed",     pill: "Not yet" }
    },
    effortLine: "The stages that run on your people are working, but only because someone remembers. That's where experiences start to leak loyalty, when people get busy, have a bad week or move on.",
    layersHeading: "We measure your ability to attract and retain [term] across 7 layers. Here's how you're going.",
    layersHint: "Hover over each layer (or tap it on your phone) to see a short explanation.",
    stepLabels: ["Start here", "Then look at this", "Build on what's working"],
    cta: {
      eyebrow: "Free 30-minute Deep Dive with Cata",
      headline: "Want to know exactly where to start?",
      body: "In a free 30-minute Deep Dive, we'll go through your results together, look at what they mean for your organisation and your [term], and agree where to start. You'll leave with a clear next step, whether or not we ever work together.",
      button: "Book my free Deep Dive",
      second: "Prefer to go deeper on your own first?",
      fullButton: "Take the full audit",
      leave: "A note from Cata: from mid-January I'll be cuddling a new baby, so Deep Dives will be available again from March, and I'll be fully back at work from the start of May."
    },
    goal: {
      headline: "One last thing, {name}",
      body: "Imagine it's six months from now. Your experience feels calm, clear and designed, and you're proud of it. What's changed?",
      button: "Send to Cata",
      thanks: "Got it, thank you. Cata reads every one of these."
    }
  },

  /* ---------- ARCHETYPES (from your results page) ---------- */
  archetypes: {
    "The Compounding Organisation": {
      headline: "Your experience is one of the most intentionally designed we see.",
      description: "You've moved past delivering good experiences into designing ones that compound: [term] stay, refer and go deeper, and your answers show an organisation that has made experience a strategic priority. From here, the prize is bigger than keeping people. You're in a position to stand apart in your sector, lead the way others follow, and build an organisation that keeps thriving through the government changes and new technology that will come one way or another." },
    "The Intentional Designer": {
      headline: "You think about experience deliberately. That already puts you ahead of most.",
      description: "You've made choices about how your experience works that most organisations haven't even thought to make, and your [term] feel the difference. It's worth going further, because [term] who like you can still move somewhere else very quickly. When people like something, they're still open and still dating; when they love it, they go all in and stop looking around. A value proposition worth staying for, and moments people love, are what turn [term] who like you into [term] who love you." },
    "The Instinctive Deliverer": {
      headline: "Your people are the reason your experience works so well today.",
      description: "You deliver real value and your [term] feel it, and right now that experience runs on people and relationships more than on systems. That's a risk: when Julian from customer service leaves, a lot of what makes you great could leave too. Designing it into how you work reduces that risk, cuts the effort and mental load that aren't adding value, and keeps the experience consistent for the long term, whoever is on the team." },
    "The Natural Connector": {
      headline: "People trust you quickly, and that gives you a head start.",
      description: "Your [term] feel seen when they work with you, and they notice the confidence and warmth in how you show up. That trust is hard to build and easy to lose when your team gets stretched or the people your [term] know move on. Building systems that match that connection protects what you've earned, so every [singular] gets the same experience and keeps choosing to stay and recommend you." },
    "The Careful Builder": {
      headline: "Your foundations are solid and ready for you to build on.",
      description: "You've created something reliable. Your [term] feel safe working with you, and your operations run without much friction. Reliable keeps things running smoothly, but it rarely gives people a reason to stay for the long haul or tell others about you. A few deliberate touches at the right moments are what turn a good experience into one your [term] talk about, and that's what brings the next [singular] to your door." },
    "The Emerging Architect": {
      headline: "You're at the beginning of something with real potential.",
      description: "You haven't had the space or the framework to be fully intentional yet, and you're still doing good work, with clear strengths showing in your results. Right now, though, a lot depends on effort and goodwill, which is tiring for your team and easy for [term] to walk away from. Giving what you already do the structure it deserves means less firefighting, fewer people slipping through the cracks and a foundation you can grow on." }
  },

  /* ---------- LAYERS (from your results page) ---------- */
  layers: {
    bb: { name: "Brilliant Basics",      subtitle: "Operational trust and friction discipline" },
    id: { name: "Intentional Direction", subtitle: "End-to-end experience design" },
    ec: { name: "Embedded Confidence",   subtitle: "Strengthened belief and reduced doubt by design" },
    pr: { name: "Purposeful Relevance",  subtitle: "Contextual adaptation and personalisation" },
    cm: { name: "Clear Movement",        subtitle: "Visible momentum and felt progress" },
    ci: { name: "Compounding Impact",    subtitle: "Long-term relationships and growing advocacy" },
    sm: { name: "× Signature Moments",   subtitle: "Your unique experience amplifies every layer" }
  },

  /* ---------- NEXT STEPS: wording for each stage at each answer (updated 11 Dec 2026) ---------- */
  stageCopy: {
    s1: {
      notyet:   { text: "Right now, the way you talk about your work starts with what you offer rather than with what your [term] are going through before they find you. The people who need you most may not recognise themselves in your words, so they keep looking, or they don't look at all.",
                  question: "Write down the three moments that usually push someone to go looking for help like yours. Then read the first screen of your website and your last three posts. Would someone in one of those moments feel you were talking to them?" },
      people:   { text: "You understand what your [term] are going through, and when someone on your team gets to talk with them, it shows. That understanding mostly lives in conversations, though, so the people who haven't met you yet only see part of it.",
                  question: "Ask your team what [term] usually say in the first five minutes of a first conversation. Use their exact words in the places people find you, like your website, your posts and your referral partners' introductions." },
      designed: { text: "You speak to what your [term] are going through before they find you, and it brings in people who already feel understood. Where you can grow is keeping that in step as their circumstances change, so your words still match the moment they're in.",
                  question: "Look at how your last five [term] first found you and what was happening for them at the time. Is there a new trigger in there that your messages don't speak to yet?" }
    },
    s2: {
      notyet:   { text: "Someone who's never heard of you has to work quite hard to understand what you do and whether it's for them. Every extra click, unclear word or \"call us to find out\" is a moment where they might move on to someone easier to understand.",
                  question: "Ask two people outside your organisation to spend two minutes on your website, then tell you what you do, who it's for and what they'd do next. Where their answers go fuzzy is where people are dropping off." },
      people:   { text: "When people talk to your team, they get it quickly, because your people are great at explaining what you do. Without that conversation the picture is less clear, so the people who prefer to research on their own may not get far enough to reach out.",
                  question: "List the five questions your team answers most often in first conversations. How many of them can someone answer for themselves from your website, brochure or enquiry form today?" },
      designed: { text: "People who find you can quickly understand what you do, who it's for and what happens next, which makes it easy to say \"this is for us\". What's left to polish is the small print of that journey: the forms, waiting times and handovers that people notice but rarely mention.",
                  question: "Go through your own enquiry process as if you were a new [singular], from the first search to the first reply. Note every moment you had to wait, repeat yourself or guess, and fix the first one." }
    },
    s3: {
      notyet:   { text: "Saying yes to you can feel like a risk, and right now nothing in your process is designed to ease that. [term] who are unsure may go silent, take longer than they need to, or choose an option that feels safer, even when you're the better fit.",
                  question: "Write down the three biggest worries someone has right before they commit to working with you. Then check where in your process, if anywhere, each worry gets answered before they have to ask." },
      people:   { text: "When someone hesitates, your team usually notices and reassures them, and that works. It depends on who's looking after them, though, so the less vocal [term], or the ones who come in on a busy week, may not get the same support to feel confident saying yes.",
                  question: "Think of the last three people who took longer to decide, or decided not to go ahead. What were they unsure about, and who helped them through it? What would it take for every [singular] to get that same help?" },
      designed: { text: "Your process is designed to ease the doubts that come up right before someone commits, so saying yes feels like a safe and clear decision. The next step is the people your process wasn't built around: the ones who take longer to decide, or who are deciding on behalf of someone else, like a family member or a board.",
                  question: "Ask your newest [term] what nearly stopped them from saying yes, and what made them go ahead. Then check whether those same answers would reach someone who is deciding for another person, and add the missing piece to your process." }
    },
    s4: {
      notyet:   { text: "The first weeks with you have grown organically, shaped by what each team needed at the time and held together by people who care enough to fill the gaps. Without a clear direction set from day one, new [term] can repeat information, wait without knowing why or wonder whether they made the right choice, and that's often when the first ones start slipping away.",
                  question: "Grab some sticky notes and write one step of your onboarding on each. Are the steps connected by a process, or by someone's memory? Which ones add value and which ones add noise? And what questions do you keep getting in week 3 that better communication or a simpler process could have answered in week 1?" },
      people:   { text: "You've made some deliberate choices about how new [term] are welcomed, and in places they can feel it. The direction isn't set consistently from day one yet, so what feels intentional with one person or team can still feel improvised with another.",
                  question: "Write down, in one sentence, what you want every new [singular] to feel and know by the end of their first 30 days. Then walk through your onboarding steps and mark which ones move them towards that and which ones don't." },
      designed: { text: "New [term] join an experience that's set up with a clear direction from the very first day, so they know what's happening, why, and what comes next. What's left to design is the edges: the [term] who join at a busy time, start with a lot on their plate or don't fit the usual path.",
                  question: "Look at the last few [term] whose start felt bumpy. What was different about them or their timing? Design one small adjustment so your onboarding bends for them without anyone having to remember." }
    },
    s5: {
      notyet:   { text: "Right now, [term] may be getting real value from working with you, but they're not necessarily seeing it. Without clear milestones marking how far they've come, progress feels invisible and even great work can feel uncertain, so [term] can drift away without being able to say why.",
                  question: "Think of your five best [term]. What did they achieve, and when? Can you name those moments, and what do they have in common? That's your starting point for milestones worth looking forward to. Then build the infrastructure around them, so people reach those milestones and know they've reached them." },
      people:   { text: "There are moments where [term] can see their progress and feel things moving forward. Those moments aren't consistent yet, though, so some [term] see results clearly while others are less sure what has changed.",
                  question: "Think of your five best [term]. What did they achieve, and when? Can you name those moments, and what do they have in common? That's your starting point for milestones worth looking forward to. Then build the infrastructure around them, so people reach those milestones and know they've reached them." },
      designed: { text: "[term] generally see clear progress and the results of working with you. You know roughly how long it takes them to reach meaningful value, and the experience is designed to keep them moving rather than stalling. The opportunity is making those milestones even more visible, so [term] feel the momentum as well as see the outcomes.",
                  question: "What happens between milestones, in the long stretches where [term] are doing the work but haven't reached a visible outcome yet? That's where momentum most often stalls. What one touchpoint could celebrate progress along the way?" }
    },
    s6: {
      notyet:   { text: "Your [term] have bigger goals than the service you deliver, but right now your experience is built around your own milestones rather than theirs. As they grow and change, what you offer stays the same, and the [term] who can't see how you fit into where they're heading may leave rather than grow with you.",
                  question: "Pick one long-standing [singular] and ask them where they want to be in a year. Then look at what you're offering them now: does it help them get there, and can they see that it does?" },
      people:   { text: "Some [term] stay, go deeper and refer others, and you can see the longer-term difference you're making. That growth mostly happens when someone on your team knows a [singular]'s bigger goals and links the work back to them, and that connection isn't built into the experience yet.",
                  question: "For your next three [term], write down their long-term goal next to the plan you're delivering, and make it part of every review. Note which conversations change when everyone can see what they're working towards." },
      designed: { text: "Your experience grows with your [term], and you can see it: they stay, refer and go deeper over time. What comes next is helping them see it too, so they can connect what you do together to their bigger goals as well as their next step.",
                  question: "At your next review or renewal conversation, connect what you've done together to where they're heading, and ask them to put the value into their own words." }
    },
    s7: {
      notyet:   { text: "When [term] finish, pause or move on, the relationship tends to simply stop. How someone leaves is the story they'll tell others, and right now that story is left to chance, which can mean a forgettable goodbye instead of a warm referral.",
                  question: "Ask three [term] who finished with you recently how they'd describe working with you to a friend. Their answer is your story. Then design one deliberate moment at the end that makes it worth telling." },
      people:   { text: "Some [term] leave feeling cared for, with a warm goodbye and a door left open, usually because someone on your team made it happen. It isn't built into the experience yet, so how people leave depends on who they were working with and how busy the week was.",
                  question: "Think of the best goodbye your team has given a [singular]. What made it special? Turn it into a step everyone follows, so every [singular] leaves with that same feeling." },
      designed: { text: "People leave you feeling looked after, and they can describe something specific about how it was handled. The next step is the goodbyes that don't follow the plan, like the [term] who pause, leave early or move on unexpectedly, and turning a good ending into a referral or a way back.",
                  question: "Look at the last three [term] who left before they'd finished. Did they get the same goodbye as everyone else? Design how you'll close the loop with them, and one easy way for them to come back or recommend you." }
    }
  },

  /* ---------- LAYER GRAPH: the short note shown when someone hovers over a layer ---------- */
  layerHover: {
    pr: "How well your experience speaks to each person's situation, needs and stage.",
    bb: "How easy and friction-free the basics are: clear information, simple steps, no repeating yourself.",
    ec: "How much your experience builds belief and eases doubt, without relying on someone to notice.",
    id: "Whether the experience has a clear direction from the start, rather than growing by accident.",
    cm: "Whether people can see and feel their progress as they go.",
    ci: "Whether the value you create keeps growing over time, for them and for you.",
    sm: "The moments that are unmistakably yours, the ones people remember and talk about."
  }

};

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
    // "Book a CX Quiz Deep Dive" button
    bookingUrl: "contact.html",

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
    body: "Seven stages, from first hello to goodbye. You'll see which parts of your experience run on design, which run on your team's effort, and exactly where people are quietly falling away.",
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
    effortLine: "The stages that run on your people are working, but only because someone remembers. That's the gap between instinct and infrastructure, and it's where experiences quietly leak loyalty when people get busy, have a bad week or move on.",
    stepLabels: ["Start here", "Then look at this", "Build on what's working"],
    cta: {
      eyebrow: "The CX Quiz Deep Dive",
      headline: "This is your snapshot. Want the full picture?",
      body: "This quiz asks one question per stage. In a 30-minute CX Quiz Deep Dive, we look at your results together, what they actually mean for your organisation, and where the real opportunity is. You leave knowing exactly where to start. No proposal. No pitch.",
      button: "Book a CX Quiz Deep Dive"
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
      description: "You've moved past delivering good experiences into designing ones that compound. [term] stay, refer, and deepen. Your results across most stages show an organisation that has made experience a strategic priority and built accordingly. The opportunity at this stage is about protecting what's working and finding the edges where even more intentionality would pay off."
    },
    "The Intentional Designer": {
      headline: "You think about experience deliberately. That puts you ahead of most.",
      description: "You've made choices about how your experience works that most organisations haven't even thought to make. There's a clear intention behind your touchpoints and your [term] feel the difference. The opportunity is in the long game; the compounding that happens when intentional design is sustained across every stage, not just the ones you've prioritised."
    },
    "The Instinctive Deliverer": {
      headline: "Your experience works because of who you are. Now let's make it work because of how it's designed.",
      description: "You deliver real value and your [term] feel it; but the experience runs on people and relationships rather than systems and architecture. What you've built is impressive. The opportunity is making it consistent, scalable, and sustainable without depending on the same individuals doing the same things every time."
    },
    "The Natural Connector": {
      headline: "Your relationships are your greatest asset. Your systems can catch up.",
      description: "People trust you quickly and feel seen when they work with you. The confidence and warmth in your relationships is genuine and [term] notice it. The opportunity is in building the infrastructure to match the quality of those relationships; so the experience is as well-designed as the connection is natural."
    },
    "The Careful Builder": {
      headline: "Your foundations are solid. Now it's time to build on them.",
      description: "You've created something reliable. Your [term] feel safe working with you and your operations run without significant friction. The opportunity is in moving from reliable to remarkable; taking what's already working and adding the intentional touches that turn a good experience into one [term] talk about."
    },
    "The Emerging Architect": {
      headline: "You're at the beginning of something. The potential in your answers is real.",
      description: "You haven't had the space or the framework to be fully intentional yet; but that doesn't mean you're not doing good work. There are genuine strengths visible in your results. The opportunity is giving what you're already doing the architecture it deserves, so it compounds rather than stays the same."
    }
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

  /* ---------- NEXT-STEP COPY PER LAYER (from your results page) ----------
     notyet = foundation, people = emerging, designed = developing          */
  layerCopy: {
    bb: {
      notyet:   { text: "Your team is working hard to deliver for your [term], but the infrastructure underneath that effort has not been designed yet. Right now, the experience depends on individuals filling gaps rather than systems making it easy. [term] may feel the care, but they are also feeling the friction.",
                  question: "What actually happens between your first contact with a new [singular] and day 30; not what is supposed to happen, but what does? Map it out and find the worst friction point." },
      people:   { text: "You have the building blocks in place and your [term] can feel that you are trying to make things easy. But the experience is inconsistent; some touchpoints are smooth, others create more work than they should, for you and for them. The basics are there; they just have not been joined up yet.",
                  question: "Look at the systems you are currently using and analyse which ones are helping, which ones are adding work, and where you need to connect them or replace them." },
      designed: { text: "Your operational foundations are solid. [term] move through your experience without unnecessary friction, and your team has clear enough systems to deliver consistently. Where the opportunity lives is in making what already works even more seamless; removing the last points of repetition or confusion that [term] probably do not mention but do notice.",
                  question: "Ask three recent [term] what felt unnecessarily complicated about working with you. The things they mention but did not raise as complaints are your next design brief." }
    },
    id: {
      notyet:   { text: "Your experience has evolved organically; built around what was needed at the time, shaped by what worked for your team, and held together by the people who care enough to fill the gaps. That is not a criticism; most organisations start here. But right now, the direction of the experience is implicit, and that makes it very difficult to change, grow or scale.",
                  question: "If you asked your team what do we want [term] to feel at every stage of working with us; would you get the same answer from everyone? That conversation is your starting point." },
      people:   { text: "You have started making deliberate choices about how your experience works; there are moments where the intention is clear and the [term] feel it. But those moments are not consistent yet, and the balance between human connection and process has not been worked out across the whole experience. What is intentional in some areas is still accidental in others.",
                  question: "What do you want your [term] to feel and think throughout your end-to-end experience? Write it down in one sentence. Then check your last three touchpoints against it." },
      designed: { text: "You have designed your experience with genuine thought. There is a clear intention behind how you work, and most of your [term] experience the benefit of that; things feel considered rather than accidental. The opportunity is in the edges: the stages where the intention has not quite made it into the actual touchpoints, or where the design does not yet account for [term] who are stretched, overwhelmed, or having a hard week.",
                  question: "Pick the stage of your experience where intention runs out; where things become habitual rather than designed. What would it look like to bring the same care you have at your best moments to that stage?" }
    },
    ec: {
      notyet:   { text: "Right now, [singular] confidence depends largely on how proactive your team is; the [term] who feel secure are the ones getting regular attention, and the ones who are quieter may be drifting without anyone noticing. Confidence is not yet built into the experience itself; it lives in the people delivering it.",
                  question: "What is the earliest signal that a [singular] is losing confidence in working with you? Name it specifically. Then ask: would you know it was happening if they did not tell you?" },
      people:   { text: "You have created some touchpoints that genuinely build confidence; moments where [term] feel reassured, seen, or clear about what happens next. But those moments are not consistent across all [term] or all circumstances. [term] who are vocal and engaged tend to get what they need; quieter ones might not be getting the same experience.",
                  question: "What are the [term] who get the best results experiencing or accessing? Is the difference in what you provide them with, or in who they are? Sometimes the problem is also in who you are attracting." },
      designed: { text: "Confidence is generally well-supported in your experience. [term] move through the relationship without significant doubt or uncertainty, and when challenges arise, there are usually mechanisms in place to catch them before they become problems. The opportunity is in systematising what currently depends on attentiveness; making sure a [singular] can lose confidence and be noticed, regardless of who is looking after them that week.",
                  question: "If your most attentive team member was away for a month, which [term] would start to drift? That is your confidence gap. What would need to be designed in so it did not depend on that person?" }
    },
    pr: {
      notyet:   { text: "Your experience does not adapt to your [possessive] needs, context, capacity, or stage in the relationship. That consistency can feel safe and fair; but it can also mean [term] feel like they are going through a checklist rather than being fully understood. Right now, personalisation happens when someone on your team takes the initiative, not because the experience is designed to adapt.",
                  question: "What do you know about each [singular] after their first interaction with you that you are not actually using? Pick one thing and build one response to it." },
      people:   { text: "You are starting to adapt to your [term] in meaningful ways; there are moments where they feel seen and responded to as individuals, not just as accounts. But the personalisation is patchy; it tends to happen in the early stages of the relationship and taper off over time, or it relies on whoever manages that [singular] remembering what they know.",
                  question: "Look at your [term] who have been with you the longest. Is the experience you are delivering to them still relevant to where they are now; or is it still calibrated to who they were when they joined?" },
      designed: { text: "You personalise your experience in ways that [term] notice and value. You adapt based on what you know about them, and there are genuine moments where a [singular] feels that the experience was made for them, not just delivered to them. The opportunity is in the middle and later stages of the relationship, where personalisation often gives way to routine; the initial effort has not been maintained as the [singular] has evolved.",
                  question: "What are the moments that matter in the long middle part of your experience; the ones that can make or break it? How can you make those feel seamless and easier to stay than to leave?" }
    },
    cm: {
      notyet:   { text: "Right now, [term] may be experiencing real value in working with you; but they are not necessarily seeing it. Progress feels invisible; there are not clear milestones marking how far they have come or what has been achieved. Without visible movement, even great work can feel uncertain, and [term] can disengage without being able to articulate why.",
                  question: "What would a [singular] say if you asked them what has changed since they started working with you? If they would struggle to answer, progress is invisible. What is the one win you could make visible this week?" },
      people:   { text: "There are moments where [term] can see their progress and feel the forward movement in the relationship. But those moments are inconsistent; some [term] see results clearly, others are less sure of what has changed. The experience does not yet reliably help [term] mark and feel the value of what is happening.",
                  question: "Pick one [singular] who is mid-relationship with you right now and send them a note that names specifically how far they have come. See how they respond. That response tells you how visible progress currently feels." },
      designed: { text: "[term] generally experience clear progress and can see the results of working with you. You know roughly how long it takes for them to reach meaningful value, and the experience is designed to move them forward rather than let them stall. The opportunity is in sharpening the visibility of that movement; making the milestones even more explicit, so [term] feel the momentum as well as see the outcomes.",
                  question: "What happens between milestones; in the long stretches where [term] are doing the work but not yet at a visible outcome? That is where momentum most often stalls. What one touchpoint could acknowledge progress-in-progress?" }
    },
    ci: {
      notyet:   { text: "The impact you are having on your [term] probably does not end when the formal engagement does; but right now, you are not tracking it and you are not designing for it. The relationship exists within the boundaries of the service, and what happens beyond those boundaries is not yet part of your experience design.",
                  question: "What do your best long-term [term] have in common; not who they are, but what you did differently for them? That pattern is the beginning of designing for impact that compounds." },
      people:   { text: "You are starting to think beyond the immediate transaction; there are [term] who have stayed, deepened, and referred, and you can see that what you are doing is having a longer-term effect. But you are not yet measuring it or designing for it consistently. The compounding that is happening is real; it just is not intentional yet.",
                  question: "Choose one measure of long-term impact and start tracking it; even informally. You cannot design for what you are not measuring. Three months of data will show you what is compounding and what is quietly leaking." },
      designed: { text: "Your experience creates real long-term value and you can see evidence of it; [term] stay, refer, and go deeper over time. The opportunity is in making the long-term impact more visible to [term] themselves; helping them see how working with you is contributing to their bigger goals, not just their immediate needs.",
                  question: "At your next key milestone moment with a [singular]; a renewal, a review, a check-in; explicitly connect what you have done together to where they are going. Help them articulate the value in their own words." }
    },
    sm: {
      notyet:   { text: "If you removed your name from your experience, a [singular] moving through it probably could not tell it was yours. Not because the experience is bad; but because it has not yet been designed to express who you are. The touches that make you distinctive exist in your relationships, not in the experience itself.",
                  question: "Ask three of your best [term] one question: when you have recommended us to someone, what do you usually say? Their answer is your signature; and it is waiting to be designed into the experience deliberately." },
      people:   { text: "There are moments in your experience that feel distinctly yours; a specific touchpoint, a way of communicating, something [term] remember and mention. But those moments are inconsistent; they happen in some interactions and not others, and they have not been deliberately placed throughout the experience. Your distinctiveness is visible; it just is not reliable yet.",
                  question: "The moment [term] mention most specifically when describing you; is it designed, or does it happen by accident? If it is accidental, make it deliberate. One intentional signature moment changes how the whole relationship feels." },
      designed: { text: "Your experience has a genuine signature; [term] who work with you notice something specific that they would not find elsewhere. Your values show up in the experience in ways that feel authentic, not performed. The opportunity is in extending that distinctiveness into the stages where it is currently thinner; particularly the later stages of the relationship, where routines can quietly replace intentionality.",
                  question: "Where in your experience does your distinctiveness go quiet; the stages where routine has replaced intention? That is usually where loyalty is most at risk. What would it take to bring your signature into those moments?" }
    }
  }
};

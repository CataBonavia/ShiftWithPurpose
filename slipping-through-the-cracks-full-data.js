/* =========================================================================
   SLIPPING THROUGH THE CRACKS: THE FULL AUDIT: content and settings
   Edit questions and copy here. Archetype text is shared with the short quiz
   (slipping-through-the-cracks-data.js), so it only lives in one place.

   Word placeholders: {plural} clients, {Plural} Clients, {singular} client,
   {Singular} Client, {possessive} clients'. Older results copy uses [term]
   (same as {plural}), [singular] and [possessive].
   ========================================================================= */

window.STTCF = {
  "settings": {
    "bookingUrl": "deep-dive.html",
    "mailerlite": {
      "accountId": "1241699",
      "formId": "206528828964603672"
    },
    "webhookUrl": "",
    "scale": [
      {
        "label": "Not yet",
        "state": "notyet"
      },
      {
        "label": "Our people make it happen",
        "state": "people"
      },
      {
        "label": "Designed in",
        "state": "designed"
      }
    ],
    "bands": [
      {
        "key": "foundation",
        "label": "Foundation",
        "desc": "Largely undesigned",
        "min": 0
      },
      {
        "key": "emerging",
        "label": "Emerging",
        "desc": "Intentional in places",
        "min": 35
      },
      {
        "key": "developing",
        "label": "Developing",
        "desc": "Working well with gaps",
        "min": 60
      },
      {
        "key": "compounding",
        "label": "Compounding",
        "desc": "Building on itself",
        "min": 85
      }
    ]
  },
  "intro": {
    "eyebrow": "Slipping Through the Cracks · The full audit",
    "headlineNamed": "{name}, let's look at the whole picture",
    "headline": "Let's look at the whole picture",
    "body": "28 short statements across the seven stages of your experience, about 8 minutes. You'll see, stage by stage and layer by layer, where people are slipping through the cracks and where to start. If you book a free Deep Dive with me, your answers will shape our conversation, so we can spend the time on what matters most to you.",
    "button": "Start the full audit",
    "meta": "7 short screens. Answer for where you are right now, not where you want to be."
  },
  "setup": {
    "headline": "Two quick things first",
    "nameLabel": "Your first name",
    "termText": "What do you call the people you serve?"
  },
  "scaleHelp": "For each statement, choose the answer that's most true today. \"Our people make it happen\" means it works, but only because someone remembers or goes the extra mile.",
  "stages": [
    {
      "id": "s1",
      "name": "Getting on their radar",
      "label": "Trigger",
      "context": "They don't know you exist yet. They just know something needs to change.",
      "items": [
        {
          "layer": "pr",
          "text": "We understand the problem our {plural} are trying to solve before they find us, and we talk about it in their language, not the language of our solution."
        },
        {
          "layer": "bb",
          "text": "It's easy for someone who isn't a {singular} yet to get genuinely useful help from us, without having to commit first."
        },
        {
          "layer": "ec",
          "text": "We understand how people typically feel when they first go looking for help, and we design for that state, not the ideal one."
        },
        {
          "layer": "sm",
          "text": "There's something distinctive about how we show up at this stage that others wouldn't think to copy."
        }
      ],
      "bandText": {
        "foundation": "Right now, [term] are finding you more by luck than by design. The words you use to describe your work may not match what people search for or say when they're looking for help, so the people who need you most might never get to you.",
        "emerging": "You're showing up in some of the right places, and offering some help before people commit, but not consistently, so some [term] find you while others who need you end up somewhere else first.",
        "developing": "People looking for what you offer can find and recognise you, and you meet them with useful help. Designing for how people actually feel when they first go looking, and giving them something distinctive to remember you by, would bring you more of the right [term] with less effort.",
        "compounding": "You speak to the problem in your [possessive] own language, so they find you at the right moment and already feel understood before they get in touch. That's a big advantage, because your first impression is doing the work for you."
      }
    },
    {
      "id": "s2",
      "name": "Being easy to understand",
      "label": "Research",
      "context": "They're looking for answers, not for you. Yet.",
      "items": [
        {
          "layer": "bb",
          "text": "Someone who's never heard of us can quickly understand what we do and who it's for."
        },
        {
          "layer": "id",
          "text": "We're present in the places and conversations where people look for answers, not just where we'd like to be found."
        },
        {
          "layer": "pr",
          "text": "How we describe what we do shifts depending on who's reading or listening; we don't use one message for everyone."
        },
        {
          "layer": "sm",
          "text": "Someone researching their options would find something about us that makes them stop and take note."
        }
      ],
      "bandText": {
        "foundation": "People researching their options are building their picture of what's possible without much help from you, so it's easy for them to misunderstand what you do or move on to someone clearer.",
        "emerging": "You're present in some of the places where [term] look for answers, but there are gaps, so some will find you and others will find a competitor first.",
        "developing": "It's reasonably easy to understand what you do and whether you're the right fit. Being more present in the conversations people have before they contact you would mean they arrive better informed and readier to say yes.",
        "compounding": "Someone researching their options finds something about you that makes them stop and take note. You're present where it matters and you take the guesswork out before they even reach out, which means warmer enquiries and shorter conversations."
      }
    },
    {
      "id": "s3",
      "name": "Helping them say yes",
      "label": "Decide",
      "context": "They know what they want. Committing feels risky.",
      "items": [
        {
          "layer": "id",
          "text": "We have a clear, consistent way of helping someone make a confident decision to work with us, or not."
        },
        {
          "layer": "ec",
          "text": "Our process is designed to ease the fears and doubts that come up when someone is about to commit, not just to answer their questions."
        },
        {
          "layer": "pr",
          "text": "We tailor how we present our offer to each person's context and needs."
        },
        {
          "layer": "cm",
          "text": "Before they commit, people can clearly see what their first steps with us would look like."
        }
      ],
      "bandText": {
        "foundation": "The decision stage is adding to people's worries instead of easing them, so they may be hesitating, going silent after the first contact or choosing an option that feels safer.",
        "emerging": "You support people's decisions in some ways, but not consistently. Some [term] commit with confidence, while others need more reassurance than you're giving them right now, and some of those won't go ahead.",
        "developing": "You guide the decision well for most [term]. Looking closely at the moments when worry peaks would make it even easier to say yes, or to feel good about saying not yet and coming back later.",
        "compounding": "Your decision stage is designed to ease worries and help [term] make the right choice for them, which builds trust before the relationship even starts and brings you people who are a good fit."
      }
    },
    {
      "id": "s4",
      "name": "Welcoming them in",
      "label": "Join",
      "context": "They said yes. Now what?",
      "items": [
        {
          "layer": "bb",
          "text": "The first 30–45 days are mapped as one clear experience, so nobody repeats information or hits unnecessary steps."
        },
        {
          "layer": "id",
          "text": "Our team shares a clear picture of how joining should look, feel and work, so any handover is invisible to the {singular}."
        },
        {
          "layer": "cm",
          "text": "New {plural} experience a clear early win in the first stage of the relationship."
        },
        {
          "layer": "ci",
          "text": "We onboard {plural} for long-term success, not just to get them started; we're deliberate about what we introduce and when."
        }
      ],
      "bandText": {
        "foundation": "What happens after someone says yes hasn't been designed yet, so the first weeks may not live up to the confidence they had when they committed. That gap is where many people start having second thoughts.",
        "emerging": "Parts of your welcome work well, but the overall picture is inconsistent. Some [term] settle in confidently, while others feel the gap between what they were promised and what they're getting.",
        "developing": "Most [term] join with confidence and know what's coming next. Designing the small details, the moments that confirm they made the right call, would turn a good start into one they tell others about.",
        "compounding": "Your welcome confirms the decision your [term] made: they feel looked after, clear and confident, and their first 30 to 45 days are as well designed as everything before them. People who start this well are much more likely to stay."
      }
    },
    {
      "id": "s5",
      "name": "Keeping them engaged",
      "label": "Engage",
      "context": "The long middle, where relationships compound or flatline.",
      "items": [
        {
          "layer": "ec",
          "text": "If a {singular} starts to disengage or lose confidence, we'd notice early, before they tell us."
        },
        {
          "layer": "pr",
          "text": "We adapt the experience to how each {singular} is actually behaving and progressing, not just what they told us at the start."
        },
        {
          "layer": "cm",
          "text": "Our {plural} can clearly see their progress and the results of working with us."
        },
        {
          "layer": "sm",
          "text": "There's at least one moment in the long middle that {plural} mention when they describe us to others, and it's specific, not just that we were helpful."
        }
      ],
      "bandText": {
        "foundation": "The ongoing relationship is running on autopilot. Touchpoints happen because they always have, and many of them aren't adding value any more, which makes it easy for [term] to drift away without saying anything.",
        "emerging": "There are moments in the ongoing relationship that work well and that [term] value. They're not consistent yet, though, and the experience depends too much on which team member happens to be paying attention.",
        "developing": "The relationship is well supported in most areas, and [term] feel the care and consistency. The long stretches between milestones are where momentum can stall, so that's where a little more design will keep people engaged.",
        "compounding": "Every touchpoint in the ongoing relationship has a clear purpose. [term] feel the difference between working with you and working with anyone else, and they can tell you why, which makes them far more likely to stay."
      }
    },
    {
      "id": "s6",
      "name": "Growing with them",
      "label": "Grow",
      "context": "The {singular} isn't the same person who joined.",
      "items": [
        {
          "layer": "ci",
          "text": "{Plural} can shape their own experience where it matters most to them."
        },
        {
          "layer": "ec",
          "text": "We help {plural} through the doubts and plateaus that naturally come up in longer relationships."
        },
        {
          "layer": "ci",
          "text": "Every step builds towards our {possessive} long-term goals, not just our delivery milestones, and the experience keeps that connection visible to them."
        },
        {
          "layer": "bb",
          "text": "As a {singular}'s needs change, adjusting what they get from us is easy; nobody has to start over or repeat themselves."
        }
      ],
      "bandText": {
        "foundation": "Your experience isn't yet designed to grow with your [term]. Most of the energy goes into delivering the service, so people who've outgrown what you offer may leave rather than grow with you.",
        "emerging": "Some [term] stay and go deeper, while others plateau or drift. Right now that difference has more to do with them than with what you're doing, which means there's room to design for it.",
        "developing": "You support growth well for most [term]. Helping them see how far they've come and where they could go next would give them good reasons to keep going with you for years.",
        "compounding": "Your experience is designed to deepen over time: [term] stay, grow, refer others and speak up for you. The relationship keeps getting more valuable because you designed it to."
      }
    },
    {
      "id": "s7",
      "name": "Letting them go well",
      "label": "Go On",
      "context": "They've finished, paused or left. The story they tell starts here.",
      "items": [
        {
          "layer": "cm",
          "text": "{Plural} leave feeling confident about their next step, whether that's with us or not."
        },
        {
          "layer": "id",
          "text": "We have a clear, deliberate way of closing or pausing a relationship; the ending feels designed, not like falling off a cliff."
        },
        {
          "layer": "ci",
          "text": "We stay meaningfully connected with {plural} who have finished, without it feeling like we're chasing a renewal."
        },
        {
          "layer": "sm",
          "text": "If a {singular} described leaving us to someone else, they'd say something specific about how it was handled, not just that it was fine."
        }
      ],
      "bandText": {
        "foundation": "Endings and pauses happen without much intention, which means you have little say in the story [term] tell about you afterwards, or whether they ever come back.",
        "emerging": "You have some ways of closing relationships well, but they're inconsistent. Some [term] leave feeling looked after, while others simply stop hearing from you.",
        "developing": "Most [term] leave or pause with a reasonable sense of closure. Making the ending as intentional as the welcome means the story they tell is the one you'd want them to tell, and the door stays open.",
        "compounding": "You design the goodbye as carefully as the welcome. [term] who finish or pause leave with clarity, confidence and something specific to say about how it was handled, which makes referrals and returns far more likely."
      }
    }
  ],
  "finish": {
    "headline": "Anything else you'd like me to know?",
    "hint": "Optional. Context, a recent change, a question you'd like answered. If we end up talking, it helps me make our time more useful.",
    "emailLabel": "Where should I send your full results?",
    "sendingTo": "We'll send your full results to",
    "notYou": "Not you?",
    "button": "See my full results"
  },
  "results": {
    "eyebrow": "Your full audit",
    "effortIntro": "Across all 28 practices:",
    "effortLine": "The practices that run on your people are working, but only because someone remembers. That's where experiences start to leak loyalty, when people get busy, have a bad week or move on. Those practices are what we'll focus on together.",
    "stagesHeading": "Stage by stage",
    "layersHeading": "Layer by layer",
    "thinkLabel": "Something to think about",
    "cta": {
      "eyebrow": "Your free CX Quiz Deep Dive",
      "headline": "Want to talk these results through?",
      "body": "Book a free 30-minute Deep Dive and I'll have these results in front of me when we talk. We'll look at what they mean for your organisation and agree where to start, and you'll leave with a clear next step whether or not we ever work together.",
      "button": "Book your Deep Dive",
      "leave": "A note from Cata: from mid-January I'll be cuddling a new baby, so Deep Dives will be available again from March, and I'll be fully back at work from the start of May."
    },
    "saveNote": "Bookmark this page to come back to your results. We've also emailed you the link."
  },
  "terms": [
    {
      "plural": "clients",
      "singular": "client"
    },
    {
      "plural": "customers",
      "singular": "customer"
    },
    {
      "plural": "participants",
      "singular": "participant"
    },
    {
      "plural": "members",
      "singular": "member"
    },
    {
      "plural": "residents",
      "singular": "resident"
    },
    {
      "plural": "patients",
      "singular": "patient"
    }
  ],
  "layers": {
    "bb": {
      "name": "Brilliant Basics",
      "subtitle": "Operational trust and friction discipline",
      "definition": "The infrastructure of your experience; the systems, processes, and handovers that either make it easy for your [term] and your team, or create invisible friction that erodes trust over time."
    },
    "id": {
      "name": "Intentional Direction",
      "subtitle": "End-to-end experience design",
      "definition": "Whether the choices in your experience are deliberate or accidental; the difference between an experience that reflects your values and one that simply grew around what was convenient."
    },
    "ec": {
      "name": "Embedded Confidence",
      "subtitle": "Strengthened belief and reduced doubt by design",
      "definition": "How well your experience builds and maintains [singular] confidence; not through the effort of individuals, but through design choices that make [term] feel secure, seen, and certain they made the right call."
    },
    "pr": {
      "name": "Purposeful Relevance",
      "subtitle": "Contextual adaptation and personalisation",
      "definition": "How well your experience adapts to who your [term] actually are; their context, capacity, and changing needs; rather than delivering the same thing to everyone and hoping it fits."
    },
    "cm": {
      "name": "Clear Movement",
      "subtitle": "Visible momentum and felt progress",
      "definition": "Whether your [term] can see and feel that working with you is moving them forward; through early wins, visible milestones, and an experience that makes progress feel real, not assumed."
    },
    "ci": {
      "name": "Compounding Impact",
      "subtitle": "Long-term relationships and growing advocacy",
      "definition": "Whether your experience is designed to deepen over time; building loyalty, driving referrals, and creating relationships that get more valuable the longer they run."
    },
    "sm": {
      "name": "× Signature Moments",
      "subtitle": "Your unique experience amplifies every layer",
      "definition": "The moments in your experience that are unmistakably yours; the things [term] describe specifically when they tell someone else about you, that no competitor could replicate without also becoming you."
    }
  },
  "layerCopy": {
    "bb": {
      "foundation": {
        "text": "Your team works hard for your [term], but the systems underneath that effort haven't been designed yet, so the experience depends on people filling gaps. [term] may feel the care, and they also feel the friction, and that friction costs your team time every week.",
        "question": "Map what actually happens, day to day, between first contact with a new [singular] and day 30, and find the worst friction point."
      },
      "emerging": {
        "text": "You have the building blocks in place and your [term] can tell you're trying to make things easy. Some touchpoints are smooth and others create more work than they should, for you and for them, because the pieces haven't been joined up.",
        "question": "Look at the systems you use today and sort them into the ones that help, the ones that add work, and the ones you need to connect or replace."
      },
      "developing": {
        "text": "Your foundations are solid: [term] move through your experience without much friction, and your team has clear enough systems to deliver consistently. Removing the last bits of repetition or confusion, the ones people notice but rarely mention, frees up time and makes you easier to recommend.",
        "question": "Ask three recent [term] what felt unnecessarily complicated about working with you. What they mention, even if they never complained, is your next design brief."
      },
      "compounding": {
        "text": "Your basics are excellent. [term] move through your experience without friction, your team delivers consistently without relying on heroics, and the systems underneath are as well designed as the relationships. That's rare, and it's what makes everything else possible.",
        "question": "Document what makes your basics this good, who built them and why they made those choices, so it doesn't live only in a few people's heads."
      }
    },
    "id": {
      "foundation": {
        "text": "Your experience has grown organically, built around what was needed at the time and held together by people who care enough to fill the gaps. Because the direction isn't written down or shared, it's hard to change, grow or hand over without things slipping.",
        "question": "Ask your team what you want [term] to feel at each stage of working with you. If you get different answers, that conversation is your starting point."
      },
      "emerging": {
        "text": "You've started making deliberate choices about how your experience works, and in places [term] can feel it. Those choices aren't consistent yet, so what feels intentional in some areas still feels accidental in others.",
        "question": "Write down, in one sentence, what you want [term] to feel and think across their whole experience with you. Then check your last three touchpoints against it."
      },
      "developing": {
        "text": "You've designed your experience with care and thought, and most [term] feel the difference. The gaps are at the edges: the stages where the intention hasn't reached the actual touchpoints, and the [term] who are stretched, overwhelmed or having a hard week.",
        "question": "Pick the stage where things become habit rather than design. What would it look like to bring the care you give at your best moments to that stage?"
      },
      "compounding": {
        "text": "Your experience is deliberately shaped, and your team knows how to make decisions that fit it, even in situations nobody planned for. The balance between people and process works without depending on any one person, which makes it easier to grow without losing what makes you good.",
        "question": "As you grow or change, how will you keep the experience intentional without it becoming rigid? A regular review rhythm is what protects what you've built."
      }
    },
    "ec": {
      "foundation": {
        "text": "Right now, [singular] confidence depends on how proactive your team is. The [term] who feel secure are the ones getting regular attention, and the less vocal ones may be drifting without anyone noticing, which is often how people leave without warning.",
        "question": "What's the earliest sign that a [singular] is losing confidence in working with you? Name it, then ask yourself whether you'd know it was happening if they didn't tell you."
      },
      "emerging": {
        "text": "Some of your touchpoints build confidence, the moments where [term] feel reassured, seen or clear about what happens next. They don't reach everyone, though, so vocal [term] tend to get what they need while others may miss out.",
        "question": "What are the [term] who get the best results experiencing that others aren't? Is the difference in what you give them, or in who they are? Sometimes it's also about who you're attracting."
      },
      "developing": {
        "text": "Confidence is well supported in your experience, and when challenges come up there's usually something in place to catch them early. Designing in what still depends on someone paying attention means no [singular] slips through, whoever is looking after them that week.",
        "question": "If your most attentive team member was away for a month, which [term] would start to drift? What would need to be designed in so it didn't depend on that person?"
      },
      "compounding": {
        "text": "Confidence is built into how you work. [term] don't worry about being looked after because they've seen enough to know they will be, and the ways you notice disengagement and support people through hard moments don't rely on memory or proximity.",
        "question": "Where are [term] still carrying their confidence on their own, in moments where doubt could creep in without you noticing? That's the edge worth designing for next."
      }
    },
    "pr": {
      "foundation": {
        "text": "Your experience treats everyone much the same, whatever their needs, situation or stage. That can feel fair, and it can also leave [term] feeling like they're working through a checklist. Right now, personalisation happens only when someone on your team takes the initiative.",
        "question": "What do you learn about each [singular] in their first interaction with you that you're not using yet? Pick one thing and build one response to it."
      },
      "emerging": {
        "text": "You're starting to adapt to your [term] in meaningful ways, and there are moments where they feel seen as individuals. The personalisation is patchy, though: it tends to fade after the early stages, or it depends on whoever looks after that [singular] remembering what they know.",
        "question": "Look at the [term] who've been with you longest. Is what you deliver still relevant to where they are now, or to who they were when they joined?"
      },
      "developing": {
        "text": "You personalise your experience in ways [term] notice and value, and many feel the experience was made for them. In the middle and later stages, personalisation can give way to routine, and that's where people who've changed start to feel you haven't kept up.",
        "question": "What are the moments in the long middle of your experience that can make or break it? How could you make them feel so seamless that staying is easier than leaving?"
      },
      "compounding": {
        "text": "Personalisation runs through your whole experience. You adapt to how people behave as well as what they tell you, you keep what you know up to date, and your [term] describe working with you in specific terms. This is what turns good service into a relationship people don't want to leave.",
        "question": "Can your [term] see how much you adapt to them? Sometimes the personalisation is there but invisible, and making it visible, without it feeling like showing off, builds the next layer of trust."
      }
    },
    "cm": {
      "foundation": {
        "text": "Right now, [term] may be getting real value from working with you, but they're not necessarily seeing it. Without clear milestones marking how far they've come, even great work can feel uncertain, and [term] can drift away without being able to say why.",
        "question": "What would a [singular] say if you asked what has changed since they started working with you? If they'd struggle to answer, progress is invisible. What's one win you could make visible this week?"
      },
      "emerging": {
        "text": "There are moments where [term] can see their progress and feel things moving forward. Those moments aren't consistent yet, so some [term] see results clearly while others are less sure what has changed.",
        "question": "Pick one [singular] who's midway through working with you and send them a note that names how far they've come. Their response will tell you how visible progress feels right now."
      },
      "developing": {
        "text": "[term] generally see clear progress, you know roughly how long it takes them to reach meaningful value, and the experience keeps them moving. Making milestones even more visible means [term] feel the momentum as well as see the outcomes, which keeps them engaged through the slower stretches.",
        "question": "What happens between milestones, in the long stretches where [term] are doing the work but haven't reached a visible outcome yet? What one touchpoint could celebrate progress along the way?"
      },
      "compounding": {
        "text": "Progress is one of the defining features of your experience. [term] see their results, feel them and can describe them, because early wins and milestones are designed in. The people who reach meaningful value quickly are your most engaged, most loyal and most likely to refer others.",
        "question": "In longer relationships, how do you keep progress feeling visible when results are slower or harder to see? The organisations that keep people for the long term have an answer to this."
      }
    },
    "ci": {
      "foundation": {
        "text": "The difference you make for your [term] probably keeps going after your formal work together ends, but right now you're not tracking it or designing for it. That means you're missing the renewals, referrals and stories that long-term value could bring you.",
        "question": "What do your best long-term [term] have in common? Look at what you did differently for them. That pattern is where designing for long-term impact starts."
      },
      "emerging": {
        "text": "You're starting to think beyond the immediate service: some [term] have stayed, gone deeper and referred others. You're not measuring or designing for it consistently yet, so the growth you're seeing depends on luck as much as on design.",
        "question": "Choose one measure of long-term impact and start tracking it, even informally. Three months of data will show you what's growing and what's slipping away."
      },
      "developing": {
        "text": "Your experience creates long-term value and you can see the evidence: [term] stay, refer and go deeper over time. Helping [term] see how working with you contributes to their bigger goals makes that value visible to them too, and gives them reasons to keep going with you.",
        "question": "At your next renewal, review or check-in with a [singular], connect what you've done together to where they're heading, and help them put the value into their own words."
      },
      "compounding": {
        "text": "Your experience keeps adding value over time. [term] who work with you stay, go deeper, refer others and speak up for you, and the relationship reinforces itself. Few organisations get here, and it makes growth easier year after year.",
        "question": "Could a [singular] who's worked with you for two years tell a compelling story about what has changed? If they can, you have people ready to advocate for you. If they struggle, that's your next design project."
      }
    },
    "sm": {
      "foundation": {
        "text": "If you took your name off your experience, a [singular] going through it probably couldn't tell it was yours. What makes you distinctive lives in your relationships and hasn't been designed into the experience yet, so it's easy for [term] to compare you on price or convenience alone.",
        "question": "Ask three of your best [term] what they usually say when they recommend you. Their answer is your signature, waiting to be designed into the experience deliberately."
      },
      "emerging": {
        "text": "There are moments in your experience that feel distinctly yours, like a particular touchpoint or way of communicating that [term] remember and mention. They happen in some interactions and not others, because they haven't been placed deliberately throughout the experience.",
        "question": "Is the moment [term] mention most when they describe you designed, or does it happen by accident? If it's accidental, make it deliberate, because one intentional signature moment changes how the whole relationship feels."
      },
      "developing": {
        "text": "Your experience has a clear signature: [term] notice something specific they wouldn't find elsewhere, and your values show up in ways that feel authentic. In the later stages, routine can take over, and that's usually where loyalty is most at risk.",
        "question": "Where in your experience does your personal touch fade and routine take over? What would it take to bring your signature into those moments?"
      },
      "compounding": {
        "text": "Your signature is unmistakable. [term] describe specific moments, details and ways of working they haven't found anywhere else, and your values show up in ways competitors couldn't copy because they come from who you are. This is your most lasting advantage.",
        "question": "Is what makes you unmistakably yours visible before someone commits to working with you? If your signature only shows up after they've joined, you're missing people who would have chosen you."
      }
    }
  }
};

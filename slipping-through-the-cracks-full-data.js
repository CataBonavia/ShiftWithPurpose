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
    "bookingUrl": "contact.html",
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
    "headlineNamed": "{name}, let's look at the whole picture before we talk",
    "headline": "Let's look at the whole picture before we talk",
    "body": "28 short statements across the seven stages of your experience, about 8 minutes. Your answers shape our conversation, so we spend the call on what matters most to you, not on getting up to speed.",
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
        "foundation": "Your [term] are finding you by accident rather than by design. The language you use to describe yourself may not match what they are searching for.",
        "emerging": "You are showing up in some of the right places, but not consistently. [term] who find you may still be unsure whether you are the right fit.",
        "developing": "You are findable and recognisable to the people looking for what you offer. The opportunity is in being even more present in the moments before they know they need you.",
        "compounding": "You show up in the language of the problem, not just the solution. [term] find you at exactly the right moment and already feel understood before they make contact."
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
        "foundation": "The research stage is largely undesigned. [term] are building their picture of what is possible without much help from you.",
        "emerging": "You are present in some of the spaces where [term] look for answers, but gaps remain. Some will find you; others will find a competitor first.",
        "developing": "You make it reasonably easy to understand what you do and whether you are right for someone. There is room to be more present in the conversations happening before they contact you.",
        "compounding": "Someone researching their options will find something about you that makes them stop and take note. You are present where it matters and you reduce uncertainty before they even reach out."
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
        "foundation": "The decision stage is creating anxiety rather than resolving it. People may be hesitating or going quiet after initial contact.",
        "emerging": "You have some ways of supporting the decision, but they are inconsistent. Some [term] commit with confidence; others need more reassurance than you currently provide.",
        "developing": "You guide the decision well for most [term]. The opportunity is in the moments where anxiety peaks; making it even easier to say yes, or to feel confident saying not yet.",
        "compounding": "Your decision stage is designed to reduce anxiety and guide [term] toward the right choice; for them, not just for you. This builds trust before the relationship even starts."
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
        "foundation": "The joining experience is not yet designed. What happens after someone says yes is largely unintentional and may not be matching the confidence they had when they committed.",
        "emerging": "There are parts of your joining experience that work well, but the overall picture is inconsistent. Some [term] land confidently; others feel the gap between the promise and the reality.",
        "developing": "Most [term] join with confidence and have a clear enough picture of what comes next. The opportunity is in the details; the moments that confirm they made the right call.",
        "compounding": "Your joining experience reinforces the decision your [term] made. They feel welcomed, clear, and confident. The first 30-45 days are as well-designed as everything that preceded them."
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
        "foundation": "The ongoing relationship is running on autopilot. Touchpoints exist because they always have, not because they are adding value.",
        "emerging": "There are moments in the ongoing relationship that work well and that [singular] value. But they are not consistent, and the experience depends too much on which team member is paying attention.",
        "developing": "The relationship is well-supported in most areas. [term] feel the care and the consistency. The opportunity is in the long middle; the stretches between milestones where momentum can quietly stall.",
        "compounding": "Every touchpoint in the ongoing relationship has a clear purpose. [term] feel the difference between working with you and working with anyone else; and they can say why."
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
        "foundation": "The experience is not yet designed to grow with your [term]. Most of the energy goes into delivery rather than deepening the relationship over time.",
        "emerging": "Some [term] stay and deepen; others plateau or drift. The difference is more about them than about what you are doing; and that is the opportunity.",
        "developing": "You support growth in the relationship well for most [term]. The opportunity is in making the evolution of the relationship more visible; helping [term] see how far they have come and where they could go next.",
        "compounding": "Your experience is designed to deepen over time. [term] do not just stay; they grow, refer, and advocate. The relationship compounds because you have designed it to."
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
        "foundation": "The exit is not designed. Relationships end or pause without intention, which means you have little control over the story [term] tell about you afterward.",
        "emerging": "You have some closing practices, but they are inconsistent. Some [term] leave well; others simply stop hearing from you.",
        "developing": "Most [term] leave or pause with a reasonable sense of closure. The opportunity is in making the ending as intentional as the welcome; so the story they tell is the one you would want them to tell.",
        "compounding": "You design the goodbye as carefully as the welcome. [term] who finish or pause their relationship with you leave with clarity, confidence, and something specific to say about how it was handled."
      }
    }
  ],
  "finish": {
    "headline": "Anything else I should know before our call?",
    "hint": "Optional. Context, a recent change, a question you'd like answered. Anything that makes our time more useful.",
    "emailLabel": "Where should I send your full results?",
    "sendingTo": "We'll send your full results to",
    "notYou": "Not you?",
    "button": "See my full results"
  },
  "results": {
    "eyebrow": "Your full audit",
    "effortIntro": "Across all 28 practices:",
    "effortLine": "The practices that run on your people are working, but only because someone remembers. That's the gap between instinct and infrastructure, and it's what we'll focus on together.",
    "stagesHeading": "Stage by stage",
    "layersHeading": "Layer by layer",
    "thinkLabel": "Before our call, think about",
    "cta": {
      "eyebrow": "Your CX Quiz Deep Dive",
      "headline": "I'll have these results in front of me when we talk",
      "body": "If you haven't booked your 30-minute Deep Dive yet, now's a great time. We'll look at what these results mean for your organisation and where the real opportunity is. No proposal. No pitch.",
      "button": "Book your Deep Dive"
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
        "text": "Your team is working hard to deliver for your [term], but the infrastructure underneath that effort has not been designed yet. Right now, the experience depends on individuals filling gaps rather than systems making it easy. [term] may feel the care, but they are also feeling the friction.",
        "question": "What actually happens between your first contact with a new [term] and day 30; not what is supposed to happen, but what does? Map it out and find the worst friction point."
      },
      "emerging": {
        "text": "You have the building blocks in place and your [term] can feel that you are trying to make things easy. But the experience is inconsistent; some touchpoints are smooth, others create more work than they should, for you and for them. The basics are there; they just have not been joined up yet.",
        "question": "Look at the systems you are currently using and analyse which ones are helping, which ones are adding work, and where you need to connect them or replace them."
      },
      "developing": {
        "text": "Your operational foundations are solid. [term] move through your experience without unnecessary friction, and your team has clear enough systems to deliver consistently. Where the opportunity lives is in making what already works even more seamless; removing the last points of repetition or confusion that [singular] probably do not mention but do notice.",
        "question": "Ask three recent [term] what felt unnecessarily complicated about working with you. The things they mention but did not raise as complaints are your next design brief."
      },
      "compounding": {
        "text": "Your basics are genuinely brilliant. [term] move through your experience without friction, your team can deliver consistently without depending on heroics, and the infrastructure underneath the relationship is as well-designed as the relationship itself. This is rare, and it is the foundation that makes everything else possible.",
        "question": "Document what makes your basics this good; who built it, why they made those choices; so it does not live only in the heads of the people who designed it."
      }
    },
    "id": {
      "foundation": {
        "text": "Your experience has evolved organically; built around what was needed at the time, shaped by what worked for your team, and held together by the people who care enough to fill the gaps. That is not a criticism; most organisations start here. But right now, the direction of the experience is implicit, and that makes it very difficult to change, grow or scale.",
        "question": "If you asked your team what do we want [term] to feel at every stage of working with us; would you get the same answer from everyone? That conversation is your starting point."
      },
      "emerging": {
        "text": "You have started making deliberate choices about how your experience works; there are moments where the intention is clear and the [term] feel it. But those moments are not consistent yet, and the balance between human connection and process has not been worked out across the whole experience. What is intentional in some areas is still accidental in others.",
        "question": "What do you want your [term] to feel and think throughout your end-to-end experience? Write it down in one sentence. Then check your last three touchpoints against it."
      },
      "developing": {
        "text": "You have designed your experience with genuine thought. There is a clear intention behind how you work, and most of your [term] experience the benefit of that; things feel considered rather than accidental. The opportunity is in the edges: the stages where the intention has not quite made it into the actual touchpoints, or where the design does not yet account for [term] who are stretched, overwhelmed, or having a hard week.",
        "question": "Pick the stage of your experience where intention runs out; where things become habitual rather than designed. What would it look like to bring the same care you have at your best moments to that stage?"
      },
      "compounding": {
        "text": "Your experience is genuinely designed; not only documented, but deliberately shaped. [term] feel the intention behind every touchpoint, and your team knows how to make decisions that are consistent with it, even in situations that were not anticipated. The balance between human connection and process is working, and it does not depend on any one person to hold it together.",
        "question": "As your organisation grows or changes, how will you keep the experience intentional without it becoming rigid? A regular review rhythm is what protects what you have built."
      }
    },
    "ec": {
      "foundation": {
        "text": "Right now, [singular] confidence depends largely on how proactive your team is; the [term] who feel secure are the ones getting regular attention, and the ones who are quieter may be drifting without anyone noticing. Confidence is not yet built into the experience itself; it lives in the people delivering it.",
        "question": "What is the earliest signal that a [singular] is losing confidence in working with you? Name it specifically. Then ask: would you know it was happening if they did not tell you?"
      },
      "emerging": {
        "text": "You have created some touchpoints that genuinely build confidence; moments where [term] feel reassured, seen, or clear about what happens next. But those moments are not consistent across all [term] or all circumstances. [term] who are vocal and engaged tend to get what they need; quieter ones might not be getting the same experience.",
        "question": "What are the [term] who get the best results experiencing or accessing? Is the difference in what you provide them with, or in who they are? Sometimes the problem is also in who you are attracting."
      },
      "developing": {
        "text": "Confidence is generally well-supported in your experience. [term] move through the relationship without significant doubt or uncertainty, and when challenges arise, there are usually mechanisms in place to catch them before they become problems. The opportunity is in systematising what currently depends on attentiveness; making sure a [singular] can lose confidence and be noticed, regardless of who is looking after them that week.",
        "question": "If your most attentive team member was away for a month, which [term] would start to drift? That is your confidence gap. What would need to be designed in so it did not depend on that person?"
      },
      "compounding": {
        "text": "Confidence in your experience is not something [term] have to maintain; it is built into how you work. [term] do not worry about whether they will be looked after because they have seen enough evidence that they will be. The systems for noticing disengagement, adapting to different needs, and supporting [term] through hard moments are designed in, not dependent on memory or proximity.",
        "question": "Where in the experience are [term] still carrying confidence on their own; moments where doubt could creep in without you noticing? That is the edge worth designing for next."
      }
    },
    "pr": {
      "foundation": {
        "text": "Your experience does not adapt to your [possessive] needs, context, capacity, or stage in the relationship. That consistency can feel safe and fair; but it can also mean [term] feel like they are going through a checklist rather than being fully understood. Right now, personalisation happens when someone on your team takes the initiative, not because the experience is designed to adapt.",
        "question": "What do you know about each [singular] after their first interaction with you that you are not actually using? Pick one thing and build one response to it."
      },
      "emerging": {
        "text": "You are starting to adapt to your [term] in meaningful ways; there are moments where they feel seen and responded to as individuals, not just as accounts. But the personalisation is patchy; it tends to happen in the early stages of the relationship and taper off over time, or it relies on whoever manages that [singular] remembering what they know.",
        "question": "Look at your [term] who have been with you the longest. Is the experience you are delivering to them still relevant to where they are now; or is it still calibrated to who they were when they joined?"
      },
      "developing": {
        "text": "You personalise your experience in ways that [singular] notice and value. You adapt based on what you know about them, and there are genuine moments where a [singular] feels that the experience was made for them, not just delivered to them. The opportunity is in the middle and later stages of the relationship, where personalisation often gives way to routine; the initial effort has not been maintained as the [singular] has evolved.",
        "question": "What are the moments that matter in the long middle part of your experience; the ones that can make or break it? How can you make those feel seamless and easier to stay than to leave?"
      },
      "compounding": {
        "text": "Personalisation is woven through your entire experience. You adapt based on behaviour, not just information; you review what you know and update it; and your [term] feel the difference; they describe working with you in specific terms, not general ones. This is the layer that turns good service into a relationship [term] do not want to leave.",
        "question": "Can your [term] see how much you adapt to them specifically? Sometimes the personalisation is real but invisible. Making it visible; without it feeling self-congratulatory; is the next layer of trust."
      }
    },
    "cm": {
      "foundation": {
        "text": "Right now, [term] may be experiencing real value in working with you; but they are not necessarily seeing it. Progress feels invisible; there are not clear milestones marking how far they have come or what has been achieved. Without visible movement, even great work can feel uncertain, and [term] can disengage without being able to articulate why.",
        "question": "What would a [singular] say if you asked them what has changed since you started working with us? If they would struggle to answer, progress is invisible. What is the one win you could make visible this week?"
      },
      "emerging": {
        "text": "There are moments where [term] can see their progress and feel the forward movement in the relationship. But those moments are inconsistent; some [term] see results clearly, others are less sure of what has changed. The experience does not yet reliably help [term] mark and feel the value of what is happening.",
        "question": "Pick one [singular] who is mid-relationship with you right now and send them a note that names specifically how far they have come. See how they respond. That response tells you how visible progress currently feels."
      },
      "developing": {
        "text": "[term] generally experience clear progress and can see the results of working with you. You know roughly how long it takes for them to reach meaningful value, and the experience is designed to move them forward rather than let them stall. The opportunity is in sharpening the visibility of that movement; making the milestones even more explicit, so [term] feel the momentum as well as see the outcomes.",
        "question": "What happens between milestones; in the long stretches where [term] are doing the work but not yet at a visible outcome? That is where momentum most often stalls. What one touchpoint could acknowledge progress-in-progress?"
      },
      "compounding": {
        "text": "Movement is one of the defining features of your experience. [term] do not just experience results; they see them, feel them, and can articulate them. Early wins are designed in, milestones are visible, and the experience makes it easier to move forward than to stall. [term] who reach meaningful value quickly are your most engaged, most loyal, and most likely to refer.",
        "question": "In your longer relationships, how do you keep progress feeling visible and meaningful when the results are slower or harder to see? The organisations that retain people long-term have an answer to this."
      }
    },
    "ci": {
      "foundation": {
        "text": "The impact you are having on your [term] probably does not end when the formal engagement does; but right now, you are not tracking it and you are not designing for it. The relationship exists within the boundaries of the service, and what happens beyond those boundaries is not yet part of your experience design.",
        "question": "What do your best long-term [term] have in common; not who they are, but what you did differently for them? That pattern is the beginning of designing for impact that compounds."
      },
      "emerging": {
        "text": "You are starting to think beyond the immediate transaction; there are [term] who have stayed, deepened, and referred, and you can see that what you are doing is having a longer-term effect. But you are not yet measuring it or designing for it consistently. The compounding that is happening is real; it just is not intentional yet.",
        "question": "Choose one measure of long-term impact and start tracking it; even informally. You cannot design for what you are not measuring. Three months of data will show you what is compounding and what is quietly leaking."
      },
      "developing": {
        "text": "Your experience creates real long-term value and you can see evidence of it; [term] stay, refer, and go deeper over time. You track engagement beyond the first milestone and you understand what is driving retention. The opportunity is in making the long-term impact more visible to [term] themselves; helping them see how working with you is contributing to their bigger goals, not just their immediate needs.",
        "question": "At your next key milestone moment with a [singular]; a renewal, a review, a check-in; explicitly connect what you have done together to where they are going. Help them articulate the value in their own words."
      },
      "compounding": {
        "text": "Your experience does not just deliver value; it compounds it. [term] who work with you over time do not just stay; they deepen, refer, and advocate. You track what matters beyond the first milestone, you help [term] connect your work to their long-term goals, and the relationship reinforces itself. This is the rarest thing in experience design: an architecture that gets better the longer it runs.",
        "question": "Can a [singular] who has worked with you for two years tell a compelling story about what has changed? If they can, you have an advocacy engine. If they struggle, there is a design opportunity."
      }
    },
    "sm": {
      "foundation": {
        "text": "If you removed your name from your experience, a [singular] moving through it probably could not tell it was yours. Not because the experience is bad; but because it has not yet been designed to express who you are. The touches that make you distinctive exist in your relationships, not in the experience itself.",
        "question": "Ask three of your best [term] one question: when you have recommended us to someone, what do you usually say? Their answer is your signature; and it is waiting to be designed into the experience deliberately."
      },
      "emerging": {
        "text": "There are moments in your experience that feel distinctly yours; a specific touchpoint, a way of communicating, something [term] remember and mention. But those moments are inconsistent; they happen in some interactions and not others, and they have not been deliberately placed throughout the experience. Your distinctiveness is visible; it just is not reliable yet.",
        "question": "The moment [term] mention most specifically when describing you; is it designed, or does it happen by accident? If it is accidental, make it deliberate. One intentional signature moment changes how the whole relationship feels."
      },
      "developing": {
        "text": "Your experience has a genuine signature; [term] who work with you notice something specific that they would not find elsewhere. Your values show up in the experience in ways that feel authentic, not performed. The opportunity is in extending that distinctiveness into the stages where it is currently thinner; particularly the later stages of the relationship, where routines can quietly replace intentionality.",
        "question": "Where in your experience does your distinctiveness go quiet; the stages where routine has replaced intention? That is usually where loyalty is most at risk. What would it take to bring your signature into those moments?"
      },
      "compounding": {
        "text": "Your signature is unmistakable. [term] who have worked with you describe specific things; not that you were helpful or professional, but moments, details, ways of working that they have not experienced anywhere else. Your values are expressed in the experience in ways that competitors could not replicate even if they tried, because they are not just features; they are the product of who you are and how you think. This is your most durable competitive advantage.",
        "question": "Is what makes you unmistakably yours visible before someone commits to working with you? If your signature only shows up after they have joined, you are leaving conversion on the table."
      }
    }
  }
};

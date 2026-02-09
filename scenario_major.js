window.SCENARIOS = window.SCENARIOS || {};
window.SCENARIOS.major_donor = {
  id: 'major_donor',
  title: 'Major Donor Lunch',
  icon: '🍽️',
  summary: "You're at a private lunch with a high net worth individual who cares about the environment. Can you understand their vision and inspire a transformative first gift?",
  npc: {
    name: 'James Whitfield',
    role: 'Businessman & Philanthropist',
    portrait: '👔'
  },
  estimatedTurns: 11,
  checklist: [
    { id: 'greeting', label: 'Professional greeting' },
    { id: 'motivation', label: 'Discovered their motivation' },
    { id: 'vision', label: 'Shared vision alignment' },
    { id: 'evidence', label: 'Presented impact evidence' },
    { id: 'ask', label: 'Made the ask' },
    { id: 'objection', label: 'Handled objection' },
    { id: 'commitment', label: 'Secured commitment' }
  ],
  startNode: 'opening',
  tips: {
    opening: {
      default: "Listen first. Discover what drives them before presenting your cause.",
      lowRapport: "Focus on genuine connection — treat them as a partner, not a target."
    },
    discovery: {
      default: "You're learning what matters to them — this is gold for your ask later.",
      lowTrust: "Share something genuine about yourself too. Trust goes both ways."
    },
    rapport: {
      default: "Great listening! Keep exploring their personal connection to the cause.",
      lowRapport: "Ask about their experiences — people give to people they connect with."
    },
    vision: {
      default: "Connect their passion directly to your charity's mission.",
      lowInspiration: "Paint a vivid picture of the impact their support could have."
    },
    evidence: {
      default: "Balance compelling stories with hard data — major donors want both.",
      lowTrust: "Concrete numbers build credibility. Be specific about outcomes."
    },
    pre_ask: {
      default: "Frame the gift as their opportunity to create change, not your need.",
      lowConfidence: "Be direct and specific. Major donors respect clarity."
    },
    ask: {
      default: "State the exact amount and tie it to specific, measurable outcomes.",
      lowConfidence: "Don't apologise for the amount. This is an opportunity, not a favour."
    },
    objection: {
      default: "Validate their concern, then address it with evidence and flexibility."
    },
    close: {
      default: "Confirm next steps clearly and maintain the relationship warmth."
    }
  },
  nodes: {
    opening: {
      npcText: "Thank you for arranging this lunch. I've heard good things about Penguin Rescue from the CEO, but I'll be honest — I get pitched by charities constantly. I'm curious to hear what makes yours different.",
      npcMood: 'neutral',
      phase: 'opening',
      responses: [
        {
          text: "Thank you for taking the time, James. Before I tell you about us, I'd love to hear about you. What first drew you to environmental causes?",
          effects: { rapport: 12, trust: 8 },
          checklist: ['greeting'],
          nextNode: 'discovery_good'
        },
        {
          text: "Thanks for coming, James. Let me walk you through our programmes and the impact we're making.",
          effects: { rapport: -3, confidence: 5, inspiration: 5 },
          checklist: ['greeting'],
          nextNode: 'pitch_early'
        },
        {
          text: "Thanks James. We're looking for founding donors for our Antarctic programme — gifts in the region of £10,000.",
          effects: { rapport: -12, trust: -10, confidence: -5 },
          checklist: ['greeting', 'ask'],
          nextNode: 'too_direct'
        }
      ]
    },

    discovery_good: {
      npcText: "Well, I visited Antarctica about five years ago on an expedition. Seeing those penguin colonies — thousands of them — it was extraordinary. But our guide told us the colonies were shrinking year on year. That stuck with me.",
      npcMood: 'friendly',
      phase: 'discovery',
      responses: [
        {
          text: "That sounds like a powerful experience. What was it about seeing the colonies that affected you most?",
          effects: { rapport: 15, trust: 5 },
          checklist: ['motivation'],
          nextNode: 'discovery_deep'
        },
        {
          text: "That's exactly what we're working to change. Our Antarctic Conservation Programme is specifically designed to address colony decline.",
          effects: { rapport: 3, inspiration: 8, trust: 5 },
          checklist: ['motivation'],
          nextNode: 'vision_align'
        },
        {
          text: "Interesting. Well, Penguin Rescue was founded 15 years ago and has grown to be the leading...",
          effects: { rapport: -8, trust: -3 },
          checklist: [],
          nextNode: 'pitch_generic'
        }
      ]
    },

    pitch_early: {
      npcText: "Go ahead, I'm listening.",
      npcMood: 'neutral',
      phase: 'rapport',
      responses: [
        {
          text: "Actually — before I do, I realise I should ask what matters to you. What drew you to environmental philanthropy?",
          effects: { rapport: 10, trust: 8 },
          checklist: [],
          nextNode: 'discovery_good'
        },
        {
          text: "We run three core programmes: rescue operations, habitat protection, and research. Last year we rescued over 800 penguins.",
          effects: { inspiration: 5, trust: 5, rapport: -3 },
          checklist: [],
          nextNode: 'evidence_early'
        }
      ]
    },

    too_direct: {
      npcText: "That's... quite direct. I appreciate the honesty, but I'd like to understand what I'd be supporting before we talk numbers.",
      npcMood: 'skeptical',
      phase: 'rapport',
      responses: [
        {
          text: "You're absolutely right — I apologise. Tell me, what drew you to environmental causes? I want to make sure what I share is relevant to you.",
          effects: { rapport: 8, trust: 8, confidence: 5 },
          checklist: [],
          nextNode: 'discovery_good'
        },
        {
          text: "Of course. Let me walk you through our programmes.",
          effects: { rapport: 3, trust: 3 },
          checklist: [],
          nextNode: 'evidence_early'
        }
      ]
    },

    discovery_deep: {
      npcText: "I think it was realising how fragile it all is. My company works in shipping, and I'm acutely aware of the impact our industry has on marine life. I suppose I feel a responsibility to give something back.",
      npcMood: 'warm',
      phase: 'discovery',
      responses: [
        {
          text: "That's a really thoughtful perspective, James. Not many people in your position would make that connection so honestly. It sounds like you want your philanthropy to create tangible change in an area you feel personally connected to.",
          effects: { rapport: 10, trust: 12, inspiration: 5 },
          checklist: ['motivation'],
          nextNode: 'vision_align'
        },
        {
          text: "That sense of responsibility is exactly what drives our best supporters. Let me show you how we turn that into action.",
          effects: { rapport: 5, trust: 5, inspiration: 5 },
          checklist: ['motivation'],
          nextNode: 'vision_align'
        },
        {
          text: "The shipping industry definitely has a lot to answer for. That's actually why penguin populations are declining.",
          effects: { rapport: -8, trust: -5 },
          checklist: [],
          nextNode: 'evidence_factual'
        }
      ]
    },

    pitch_generic: {
      npcText: "I've read about your charity. But what I really want to know is why I should choose you over the dozen other environmental charities that have approached me.",
      npcMood: 'neutral',
      phase: 'rapport',
      responses: [
        {
          text: "That's a fair challenge. Rather than me telling you why, let me understand what matters to you in a partnership. What would you need to see?",
          effects: { rapport: 8, trust: 10 },
          checklist: [],
          nextNode: 'discovery_good'
        },
        {
          text: "What sets us apart is direct, measurable impact. For every pound donated, we demonstrate exactly where it goes.",
          effects: { trust: 5, inspiration: 3 },
          checklist: [],
          nextNode: 'evidence_factual'
        }
      ]
    },

    evidence_early: {
      npcText: "Those numbers are encouraging. But I hear statistics from every charity. What does the day-to-day actually look like?",
      npcMood: 'neutral',
      phase: 'evidence',
      responses: [
        {
          text: "When an oil spill hits, our emergency team deploys within 24 hours. Last winter, we rescued 83 penguins from a single spill — one was a chick we named Pip, barely alive. Six weeks of care later, he was back in the wild. Our monitoring programme tracks every rescued penguin, and colony populations have increased 23% in our areas.",
          effects: { rapport: 5, inspiration: 12, trust: 10 },
          checklist: ['evidence'],
          nextNode: 'vision_align_late'
        },
        {
          text: "We run rescue operations when oil spills occur, plus long-term habitat protection and monitoring.",
          effects: { trust: 5, inspiration: 3 },
          checklist: [],
          nextNode: 'vision_align_late'
        }
      ]
    },

    evidence_factual: {
      npcText: "Data is important to me. What specific outcomes can you point to?",
      npcMood: 'neutral',
      phase: 'evidence',
      responses: [
        {
          text: "Absolutely. Over the past five years: 847 penguins rescued, 92% survival rate post-rehabilitation, 23% colony growth in protected areas, and two new marine protected areas established. Every programme has independently verified metrics.",
          effects: { trust: 12, inspiration: 5 },
          checklist: ['evidence'],
          nextNode: 'vision_align_late'
        },
        {
          text: "We've rescued hundreds of penguins and our colony numbers are growing. I can send you our annual report.",
          effects: { trust: 5, inspiration: 3 },
          checklist: ['evidence'],
          nextNode: 'vision_align_late'
        }
      ]
    },

    vision_align: {
      npcText: "So how does your work connect to what I described — protecting these ecosystems for the long term?",
      npcMood: 'engaged',
      phase: 'vision',
      responses: [
        {
          text: "Your experience in Antarctica and awareness of shipping's impact — that's exactly the perspective our Conservation Programme was built on. We're not just rescuing individual penguins; we're protecting entire ecosystems. Imagine being the person who turns that concern you feel into genuine, measurable change.",
          effects: { rapport: 8, inspiration: 15, trust: 5 },
          checklist: ['vision'],
          nextNode: 'evidence_case'
        },
        {
          text: "Our Antarctic Programme directly protects the colonies you visited. We combine rescue with habitat protection and research.",
          effects: { inspiration: 8, trust: 8 },
          checklist: ['vision'],
          nextNode: 'evidence_case'
        },
        {
          text: "We do a lot of Antarctic work. It's one of our main programme areas.",
          effects: { inspiration: 3, trust: 3 },
          checklist: ['vision'],
          nextNode: 'evidence_case'
        }
      ]
    },

    vision_align_late: {
      npcText: "I can see there's real substance here. How does this fit into the bigger picture — long-term conservation?",
      npcMood: 'engaged',
      phase: 'vision',
      responses: [
        {
          text: "Our 20-year strategy doesn't just react to crises — it builds permanent protections. Marine protected areas, colony research, community training. James, this isn't a charity that reacts. It's one that's building a future where penguins thrive.",
          effects: { inspiration: 12, trust: 10 },
          checklist: ['vision'],
          nextNode: 'evidence_case'
        },
        {
          text: "We have a 20-year conservation strategy covering rescue, habitat protection, and research.",
          effects: { trust: 8, inspiration: 5 },
          checklist: ['vision'],
          nextNode: 'evidence_case'
        }
      ]
    },

    evidence_case: {
      npcText: "Walk me through the specifics. What would my support actually achieve?",
      npcMood: 'engaged',
      phase: 'evidence',
      responses: [
        {
          text: "A founding gift of £10,000 would fund an entire season of Antarctic monitoring — three researchers, tracking 12 colonies, for a full breeding season. Last year's monitoring detected early-stage oil contamination that would have affected 400 penguins. We caught it, cleaned it, zero casualties. That's the precision this funding enables.",
          effects: { rapport: 5, inspiration: 12, trust: 15, confidence: 5 },
          checklist: ['evidence'],
          nextNode: 'pre_ask'
        },
        {
          text: "£10,000 funds a full season of monitoring — three researchers tracking 12 colonies. Our data shows this prevents crises before they happen.",
          effects: { trust: 10, inspiration: 5 },
          checklist: ['evidence'],
          nextNode: 'pre_ask'
        },
        {
          text: "Your support would help fund our various programmes. We can discuss what level works for you.",
          effects: { confidence: -8, trust: -3 },
          checklist: [],
          nextNode: 'pre_ask_weak'
        }
      ]
    },

    pre_ask: {
      npcText: "That's compelling. I like that you can point to specific, measurable outcomes. Too many charities speak in generalities.",
      npcMood: 'engaged',
      phase: 'pre_ask',
      responses: [
        {
          text: "That's exactly our philosophy — every programme has clear metrics. James, I believe this is the kind of partnership where your values align perfectly with what we're building. Can I share what I had in mind?",
          effects: { rapport: 5, confidence: 12, trust: 5 },
          checklist: [],
          nextNode: 'the_ask'
        },
        {
          text: "I'm glad that resonates. Shall we talk about how you could be involved?",
          effects: { confidence: 5, trust: 5 },
          checklist: [],
          nextNode: 'the_ask'
        },
        {
          text: "So, would you like to make a donation?",
          effects: { confidence: -8 },
          checklist: [],
          nextNode: 'the_ask'
        }
      ]
    },

    pre_ask_weak: {
      npcText: "I'd need to understand specifically what I'd be funding before committing anything.",
      npcMood: 'neutral',
      phase: 'pre_ask',
      responses: [
        {
          text: "Absolutely. The programme I think would resonate most is our Antarctic monitoring — targeted, evidence-based work connected to your experience. Would you like me to explain what a founding partnership looks like?",
          effects: { trust: 8, confidence: 5, inspiration: 5 },
          checklist: [],
          nextNode: 'the_ask'
        },
        {
          text: "Of course. We have various programmes at different funding levels.",
          effects: { trust: 3 },
          checklist: [],
          nextNode: 'the_ask'
        }
      ]
    },

    the_ask: {
      npcText: "Yes, let's hear it.",
      npcMood: 'neutral',
      phase: 'ask',
      isAskNode: true,
      responses: [
        {
          text: "James, I'd like to invite you to become a founding supporter of our Antarctic Conservation Programme with a gift of £10,000. That funds a complete monitoring season — three researchers, twelve colonies, one full breeding cycle. You'd receive quarterly impact reports, and I'd personally invite you to visit our station in the Falklands next spring. This is the transformative impact I think you're looking for.",
          effects: { confidence: 15, trust: 5 },
          checklist: ['ask'],
          successNode: 'success_direct',
          objectionNode: 'objection_evidence',
          failureNode: 'failure_polite'
        },
        {
          text: "Would you consider a founding gift of £10,000 for our Antarctic programme? It would fund a full monitoring season.",
          effects: { confidence: 5 },
          checklist: ['ask'],
          successNode: 'success_direct',
          objectionNode: 'objection_evidence',
          failureNode: 'failure_polite'
        },
        {
          text: "I know it's a significant amount, but would £10,000 be something you'd consider? No pressure of course.",
          effects: { confidence: -10 },
          checklist: ['ask'],
          successNode: 'objection_evidence',
          objectionNode: 'failure_polite',
          failureNode: 'failure_cold'
        }
      ]
    },

    success_direct: {
      npcText: "You know, I'm impressed. The specificity, the connection to my experience, the measurability — this is exactly what I look for. I'd like to go ahead with the £10,000.",
      npcMood: 'happy',
      phase: 'close',
      responses: [
        {
          text: "James, that's extraordinary — thank you. This is the beginning of a meaningful partnership. I'll have our impact team send details this week, and let's get that Falklands trip in the diary. This is going to be something you're proud of.",
          effects: { rapport: 5, trust: 5 },
          checklist: ['commitment'],
          nextNode: 'end_success'
        },
        {
          text: "That's wonderful. Thank you, James. I'll send over the details this week.",
          effects: {},
          checklist: ['commitment'],
          nextNode: 'end_success'
        }
      ]
    },

    objection_evidence: {
      npcText: "It's an interesting proposal. But £10,000 is significant. I'd want to see more detailed impact evidence before committing. How do I know this actually works?",
      npcMood: 'cautious',
      phase: 'objection',
      responses: [
        {
          text: "That's exactly the right question. Here's what I can offer: our full annual impact report with independently verified data, a call with our Head of Research to walk you through the methodology, and that Falklands invitation still stands — no better evidence than seeing it yourself. Would that give you the confidence you need?",
          effects: { trust: 15, rapport: 5, confidence: 5 },
          checklist: ['objection'],
          nextNode: 'objection_resolved'
        },
        {
          text: "We publish annual impact reports and all data is independently verified. I can send you the latest.",
          effects: { trust: 8 },
          checklist: ['objection'],
          nextNode: 'objection_partial'
        },
        {
          text: "I assure you the money is well spent. We're a very efficient charity.",
          effects: { trust: -10, rapport: -5 },
          checklist: [],
          nextNode: 'failure_polite'
        }
      ]
    },

    objection_resolved: {
      npcText: "That's thorough. I appreciate the transparency. Let's proceed with £10,000. If the impact data holds up — and I suspect it will — we can talk about ongoing partnership.",
      npcMood: 'warm',
      phase: 'close',
      responses: [
        {
          text: "James, I couldn't ask for more. I'll make sure you have everything you need, and I'll personally follow up after you've reviewed the data. This is going to be a great partnership.",
          effects: { rapport: 5, trust: 8 },
          checklist: ['commitment'],
          nextNode: 'end_success'
        }
      ]
    },

    objection_partial: {
      npcText: "Send me the report. If I'm satisfied, I'll commit to £5,000 initially with a view to increasing.",
      npcMood: 'neutral',
      phase: 'close',
      responses: [
        {
          text: "That's a very sensible approach, and I'm grateful for that commitment. I'll have the report with you by Friday, plus an invitation to speak with our research team.",
          effects: { trust: 5 },
          checklist: ['commitment'],
          nextNode: 'end_partial'
        },
        {
          text: "That works. I'll send it over.",
          effects: {},
          checklist: ['commitment'],
          nextNode: 'end_partial'
        }
      ]
    },

    failure_polite: {
      npcText: "I appreciate the presentation, but I'm not ready to commit. Let me think about it.",
      npcMood: 'neutral',
      phase: 'close',
      responses: [
        {
          text: "Of course — no rush. I've genuinely enjoyed our conversation and I'd love to stay in touch. Would it be okay if I sent our quarterly newsletter?",
          effects: { rapport: 5, trust: 5 },
          checklist: [],
          nextNode: 'end_failure_graceful'
        },
        {
          text: "I understand. Can I follow up in a few weeks?",
          effects: { trust: 3 },
          checklist: [],
          nextNode: 'end_failure'
        }
      ]
    },

    failure_cold: {
      npcText: "I don't think this is the right fit for me. But thank you for your time.",
      npcMood: 'neutral',
      phase: 'close',
      responses: [
        {
          text: "I appreciate your honesty, James, and I've enjoyed learning about your Antarctica experience. If anything changes, my door is always open.",
          effects: { rapport: 3 },
          checklist: [],
          nextNode: 'end_failure'
        }
      ]
    },

    end_success: {
      npcText: "James committed to a £10,000 founding gift for the Antarctic Conservation Programme. A transformative partnership begins!",
      npcMood: 'happy',
      phase: 'close',
      isEndNode: true,
      endOutcome: 'success',
      endText: "James committed to a £10,000 founding gift for the Antarctic Conservation Programme. A transformative partnership begins!",
      responses: []
    },

    end_partial: {
      npcText: "James committed to an initial £5,000 with potential to grow. A solid foundation — deeper rapport and stronger evidence could have secured the full amount.",
      npcMood: 'friendly',
      phase: 'close',
      isEndNode: true,
      endOutcome: 'partial',
      endText: "James committed to an initial £5,000 with potential to grow. A solid foundation — deeper rapport and stronger evidence could have secured the full amount.",
      responses: []
    },

    end_failure_graceful: {
      npcText: "James didn't commit today, but the relationship is intact. Better preparation and stronger evidence could create a second chance.",
      npcMood: 'neutral',
      phase: 'close',
      isEndNode: true,
      endOutcome: 'failure',
      endText: "James didn't commit today, but the relationship is intact. Better preparation and stronger evidence could create a second chance.",
      responses: []
    },

    end_failure: {
      npcText: "James wasn't convinced. Consider how listening more and presenting stronger evidence could change the outcome.",
      npcMood: 'neutral',
      phase: 'close',
      isEndNode: true,
      endOutcome: 'failure',
      endText: "James wasn't convinced. Consider how listening more and presenting stronger evidence could change the outcome.",
      responses: []
    }
  }
};

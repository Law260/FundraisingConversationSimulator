window.SCENARIOS = window.SCENARIOS || {};
window.SCENARIOS.f2f = {
  id: 'f2f',
  title: 'Face-to-Face at an Event',
  icon: '🤝',
  summary: "You're at a busy charity event and a friendly passerby has stopped at your stand. Can you build a connection and sign them up as a regular supporter?",
  npc: {
    name: 'Sarah',
    role: 'Passerby at charity event',
    portrait: '👩'
  },
  estimatedTurns: 10,
  checklist: [
    { id: 'greeting', label: 'Warm greeting' },
    { id: 'rapport', label: 'Built rapport' },
    { id: 'earlyyes', label: 'Got early agreement' },
    { id: 'story', label: 'Shared compelling story' },
    { id: 'ask', label: 'Made the ask' },
    { id: 'objection', label: 'Handled objection' },
    { id: 'close', label: 'Closed successfully' }
  ],
  startNode: 'opening',
  tips: {
    opening: {
      default: "Start friendly — ask about them before pitching the charity."
    },
    rapport: {
      default: "You're building a connection — keep listening and asking questions!",
      lowRapport: "Try showing genuine interest in what they're saying. People give to people."
    },
    story: {
      default: "Balance emotion with facts for maximum impact.",
      lowInspiration: "A personal story about a real penguin could really move them."
    },
    pre_ask: {
      default: "You're nearly there! A small agreement first makes the final ask feel natural.",
      lowConfidence: "Be ready to state a specific amount and what it achieves."
    },
    ask: {
      default: "This is the moment — be specific, confident, and warm.",
      lowConfidence: "Name the exact amount and connect it to tangible impact. Don't apologise for asking."
    },
    objection: {
      default: "Listen first, acknowledge their concern fully, then gently reframe."
    },
    close: {
      default: "Thank them warmly and tell them what happens next."
    }
  },
  nodes: {
    opening: {
      npcText: "Oh, hello! I was just walking past and noticed the penguin photos. They're adorable! What's all this about?",
      npcMood: 'curious',
      phase: 'opening',
      responses: [
        {
          text: "Hi there! Aren't they gorgeous? I love that you stopped. Are you a bit of a penguin fan?",
          nextNode: 'rapport_good',
          effects: { rapport: 12, trust: 5 },
          checklist: ['greeting']
        },
        {
          text: "Hi! We're Penguin Rescue — we protect penguins affected by oil spills and climate change. Let me tell you what we do.",
          nextNode: 'info_dump',
          effects: { rapport: -5, confidence: 5, inspiration: 5 },
          checklist: ['greeting']
        },
        {
          text: "We're collecting donations for penguins. Would you like to set up a monthly gift today?",
          nextNode: 'too_fast',
          effects: { rapport: -10, trust: -5, confidence: -5 },
          checklist: ['greeting', 'ask']
        }
      ]
    },
    rapport_good: {
      npcText: "Ha, I really am! I took my niece to the aquarium last month and she was completely obsessed. She'd live with the penguins if she could!",
      npcMood: 'friendly',
      phase: 'rapport',
      responses: [
        {
          text: "That's brilliant! How old is she? I bet she'd love to hear about some of the penguins we've rescued.",
          nextNode: 'rapport_deep',
          effects: { rapport: 15 },
          checklist: ['rapport']
        },
        {
          text: "That's lovely! So you'll appreciate what we're doing — we rescue penguins affected by oil spills.",
          nextNode: 'charity_intro',
          effects: { rapport: 5, inspiration: 5 },
          checklist: ['rapport']
        },
        {
          text: "Great. So since you like penguins, would you consider supporting our work financially?",
          nextNode: 'premature_ask',
          effects: { rapport: -8, trust: -5 },
          checklist: []
        }
      ]
    },
    info_dump: {
      npcText: "Oh right, that sounds like important work. I didn't know penguins were affected by oil spills.",
      npcMood: 'neutral',
      phase: 'rapport',
      responses: [
        {
          text: "They really are — but before I go on, what was it that caught your eye about our stand? Are you an animal lover?",
          nextNode: 'recovery_rapport',
          effects: { rapport: 10, trust: 5 },
          checklist: []
        },
        {
          text: "Yes, thousands are affected every year. Our teams rescue them, clean them, and rehabilitate them.",
          nextNode: 'charity_intro_cold',
          effects: { inspiration: 8, rapport: -3 },
          checklist: []
        },
        {
          text: "Yeah it's a big problem. Anyway, we're looking for people to set up monthly donations.",
          nextNode: 'premature_ask',
          effects: { rapport: -10, trust: -8 },
          checklist: []
        }
      ]
    },
    too_fast: {
      npcText: "Oh! I wasn't really planning to donate to anything today. I just thought the photos were cute...",
      npcMood: 'hesitant',
      phase: 'rapport',
      responses: [
        {
          text: "Ha, no pressure at all! I get excited about our penguins. But genuinely — what caught your eye? Are you an animal person?",
          nextNode: 'recovery_rapport',
          effects: { rapport: 10, trust: 8, confidence: 5 },
          checklist: []
        },
        {
          text: "Totally understand. Would you like to just hear a bit about what we do? No commitment at all.",
          nextNode: 'charity_intro_cold',
          effects: { rapport: 3, trust: 3 },
          checklist: []
        },
        {
          text: "I understand, but even a small amount like £3 a month would make a huge difference...",
          nextNode: 'early_exit',
          effects: { rapport: -12, trust: -10 },
          checklist: []
        }
      ]
    },
    rapport_deep: {
      npcText: "She's seven — completely penguin-mad! She'd probably want to adopt every single one. So you actually rescue real penguins?",
      npcMood: 'warm',
      phase: 'rapport',
      responses: [
        {
          text: "We do! Last year we rescued over 200 penguins from oil spills. Your niece would love Pip — he was found covered in oil as a tiny chick and now he's thriving. Do you think protecting wildlife like that matters?",
          nextNode: 'story_emotional',
          effects: { rapport: 8, inspiration: 10, trust: 5 },
          checklist: ['earlyyes']
        },
        {
          text: "Yes, absolutely. Penguin Rescue has been going for 15 years. We work mainly in South Africa and South America where oil spills devastate penguin colonies.",
          nextNode: 'story_factual',
          effects: { rapport: 3, inspiration: 5, trust: 8 },
          checklist: []
        },
        {
          text: "Yeah — and it costs a lot of money. That's why we need supporters like you.",
          nextNode: 'premature_ask',
          effects: { rapport: -5, trust: -5, confidence: -5 },
          checklist: []
        }
      ]
    },
    recovery_rapport: {
      npcText: "I am, actually! I've always loved wildlife. I used to volunteer at a wildlife centre when I was at uni.",
      npcMood: 'friendly',
      phase: 'rapport',
      responses: [
        {
          text: "No way, that's amazing! What kind of animals did you work with? It sounds like you really get conservation.",
          nextNode: 'charity_intro',
          effects: { rapport: 12, trust: 5 },
          checklist: ['rapport']
        },
        {
          text: "That's great — so you'll really appreciate what Penguin Rescue does. We work to save penguins from oil spills.",
          nextNode: 'charity_intro',
          effects: { rapport: 5, inspiration: 5 },
          checklist: ['rapport']
        }
      ]
    },
    charity_intro: {
      npcText: "So tell me more — what exactly does Penguin Rescue do?",
      npcMood: 'engaged',
      phase: 'story',
      responses: [
        {
          text: "When there's an oil spill, penguins get coated in oil and can't swim or stay warm. Our rescue teams go in, collect them, and spend weeks carefully cleaning and rehabilitating each one. Last year we saved over 200. Would you say that's the kind of thing worth supporting?",
          nextNode: 'story_emotional',
          effects: { rapport: 5, inspiration: 10, trust: 8 },
          checklist: ['story', 'earlyyes']
        },
        {
          text: "We rescue penguins from oil spills, rehabilitate them, and protect their habitats. Last year we saved over 200 penguins and established two new protected nesting sites.",
          nextNode: 'story_factual',
          effects: { inspiration: 8, trust: 10 },
          checklist: ['story']
        },
        {
          text: "We do loads — rescue, rehab, habitat protection. It would be easier if I just signed you up and sent you our newsletter?",
          nextNode: 'premature_ask',
          effects: { rapport: -5, trust: -8, inspiration: 3 },
          checklist: []
        }
      ]
    },
    charity_intro_cold: {
      npcText: "That does sound worthwhile. How do the penguins actually end up in trouble?",
      npcMood: 'neutral',
      phase: 'story',
      responses: [
        {
          text: "Oil spills are the biggest threat — when penguins swim through oil, it destroys their feather waterproofing. Without help, they'd die. But here's what gives me hope: when people step in, we can save them. Like Pip, a tiny chick we found barely alive — now he's healthy and back in the wild.",
          nextNode: 'story_emotional',
          effects: { rapport: 5, inspiration: 12, trust: 5 },
          checklist: ['story']
        },
        {
          text: "Oil spills mainly. It strips the waterproofing from their feathers. We have trained teams that go in and rescue them.",
          nextNode: 'story_factual',
          effects: { inspiration: 5, trust: 5 },
          checklist: ['story']
        }
      ]
    },
    story_emotional: {
      npcText: "Oh wow, poor little Pip! That's incredible that he survived though. It must be such rewarding work.",
      npcMood: 'moved',
      phase: 'story',
      responses: [
        {
          text: "It really is — and honestly, it's people like you who make it possible. Every penguin we save is because someone decided to help. I can see you really care about this.",
          nextNode: 'pre_ask_strong',
          effects: { rapport: 8, inspiration: 10, trust: 8, confidence: 5 },
          checklist: []
        },
        {
          text: "It is. And the good news is penguin populations in our areas have grown 23% since we started. So the work genuinely makes a measurable difference.",
          nextNode: 'pre_ask_medium',
          effects: { inspiration: 5, trust: 10 },
          checklist: []
        },
        {
          text: "Yeah it's great. So we're always looking for new monthly supporters...",
          nextNode: 'pre_ask_weak',
          effects: { rapport: -5, confidence: -5 },
          checklist: []
        }
      ]
    },
    story_factual: {
      npcText: "Those are impressive numbers. How is it all funded?",
      npcMood: 'engaged',
      phase: 'story',
      responses: [
        {
          text: "Mostly by regular supporters — ordinary people who give a small monthly amount. It keeps our rescue teams ready 24/7. Can I share a quick story about what that support actually means?",
          nextNode: 'story_pivot',
          effects: { rapport: 5, trust: 8, inspiration: 5 },
          checklist: []
        },
        {
          text: "A mix of grants and individual donors. Monthly supporters are particularly important for reliable funding.",
          nextNode: 'pre_ask_medium',
          effects: { trust: 8, confidence: 3 },
          checklist: []
        },
        {
          text: "Well that's actually why I'm here — we need more regular donors.",
          nextNode: 'pre_ask_weak',
          effects: { rapport: -5, trust: -3 },
          checklist: []
        }
      ]
    },
    story_pivot: {
      npcText: "Sure, go on.\n\nLast winter, we got an emergency call — an oil tanker had leaked off the coast and over 80 penguins were affected. Our team worked through the night rescuing them. One tiny chick, Pip, was barely alive. It took six weeks of round-the-clock care, but he pulled through. He's now back in the wild, thriving. That's what monthly supporters make possible.",
      npcMood: 'engaged',
      phase: 'story',
      responses: [
        {
          text: "Can you see why this matters? Someone like you, with your love of wildlife, would really be part of something meaningful.",
          nextNode: 'pre_ask_strong',
          effects: { rapport: 5, inspiration: 12, trust: 5, confidence: 5 },
          checklist: ['story']
        },
        {
          text: "So that's the kind of impact we're talking about. Real, tangible results.",
          nextNode: 'pre_ask_medium',
          effects: { inspiration: 8, trust: 5 },
          checklist: ['story']
        }
      ]
    },
    pre_ask_strong: {
      npcText: "It really is wonderful. I love that you can actually see the difference it makes.",
      npcMood: 'warm',
      phase: 'pre_ask',
      responses: [
        {
          text: "Exactly — and for just the cost of a couple of coffees a month, you could be the reason a penguin like Pip gets a second chance. If there was a simple way you could be part of this, would that interest you?",
          nextNode: 'the_ask',
          effects: { rapport: 5, confidence: 10, inspiration: 5 },
          checklist: ['earlyyes']
        },
        {
          text: "I'm glad you think so. Would you be open to hearing how you could support this?",
          nextNode: 'the_ask',
          effects: { confidence: 5 },
          checklist: ['earlyyes']
        },
        {
          text: "So yeah, do you want to sign up?",
          nextNode: 'the_ask',
          effects: { confidence: -8 },
          checklist: []
        }
      ]
    },
    pre_ask_medium: {
      npcText: "It's good to know the money actually goes somewhere useful.",
      npcMood: 'engaged',
      phase: 'pre_ask',
      responses: [
        {
          text: "That's one thing I can promise — every penny goes directly to penguin rescue and protection. Would it be okay if I shared how you could be part of this?",
          nextNode: 'the_ask',
          effects: { trust: 8, confidence: 8 },
          checklist: ['earlyyes']
        },
        {
          text: "Absolutely. So we're looking for people who'd like to support this work regularly.",
          nextNode: 'the_ask',
          effects: { confidence: 3 },
          checklist: []
        },
        {
          text: "Right, so shall I sign you up then?",
          nextNode: 'the_ask',
          effects: { confidence: -10, rapport: -5 },
          checklist: []
        }
      ]
    },
    pre_ask_weak: {
      npcText: "Okay... what are you suggesting exactly?",
      npcMood: 'neutral',
      phase: 'pre_ask',
      responses: [
        {
          text: "No pressure at all. I just think what we do is special and I'd love for you to be part of it. Can I explain what being a supporter looks like?",
          nextNode: 'the_ask',
          effects: { rapport: 5, confidence: 5, trust: 5 },
          checklist: []
        },
        {
          text: "We're looking for monthly donors. Can I sign you up?",
          nextNode: 'the_ask',
          effects: { confidence: -5, rapport: -5 },
          checklist: []
        }
      ]
    },
    the_ask: {
      npcText: "Go ahead, I'm listening.",
      npcMood: 'neutral',
      phase: 'ask',
      isAskNode: true,
      responses: [
        {
          text: "A lot of our supporters give £10 a month — that's less than 35p a day — and it's enough to fund the rescue and rehabilitation of a penguin like Pip every year. It would mean the world to us, and to the penguins. Would you like to join them today?",
          effects: { confidence: 15 },
          checklist: ['ask'],
          successNode: 'success_direct',
          objectionNode: 'objection_cost',
          failureNode: 'failure_gentle'
        },
        {
          text: "Would you consider setting up a monthly donation? Even £5 a month makes a real difference to our rescue work.",
          effects: { confidence: 5 },
          checklist: ['ask'],
          successNode: 'success_direct',
          objectionNode: 'objection_cost',
          failureNode: 'failure_gentle'
        },
        {
          text: "I don't suppose you'd want to set up a monthly donation, would you? No worries if not.",
          effects: { confidence: -10 },
          checklist: ['ask'],
          successNode: 'objection_cost',
          objectionNode: 'failure_gentle',
          failureNode: 'failure_abrupt'
        }
      ]
    },
    success_direct: {
      npcText: "You know what, yes! I'd love to. £10 a month feels very doable and I love knowing exactly where it's going. Pip's story really got to me!",
      npcMood: 'happy',
      phase: 'close',
      responses: [
        {
          text: "That's wonderful, Sarah — thank you so much! You're going to make such a difference. I'll get you set up now, and you'll receive a welcome pack with an update on Pip. Your niece is going to love it!",
          nextNode: 'end_success',
          effects: { rapport: 5, trust: 5 },
          checklist: ['close']
        },
        {
          text: "Great, thanks! Let me get you signed up.",
          nextNode: 'end_success',
          effects: {},
          checklist: ['close']
        }
      ]
    },
    objection_cost: {
      npcText: "I'd love to help, but honestly, things are a bit tight right now. I'm not sure I can commit to a monthly payment.",
      npcMood: 'hesitant',
      phase: 'objection',
      responses: [
        {
          text: "I completely understand — and I really appreciate your honesty. The great thing is you can cancel or pause any time, no lock-in. And even £3 a month — about the price of a coffee — helps keep our rescue line running. Would something smaller feel more comfortable?",
          nextNode: 'objection_resolved',
          effects: { rapport: 5, trust: 12, confidence: 5 },
          checklist: ['objection']
        },
        {
          text: "No problem at all. How about starting with just £3 a month? You can always change it later.",
          nextNode: 'partial_success',
          effects: { trust: 5, confidence: 3 },
          checklist: ['objection']
        },
        {
          text: "But it's really not much when you think about what it does for the penguins. £10 is nothing really.",
          nextNode: 'failure_gentle',
          effects: { rapport: -10, trust: -10 },
          checklist: []
        }
      ]
    },
    objection_resolved: {
      npcText: "Oh, I didn't realise you could cancel any time. That makes it much easier. Yes, okay — let's go with £5 a month. I can manage that!",
      npcMood: 'warm',
      phase: 'close',
      responses: [
        {
          text: "Brilliant! That's genuinely going to make a difference, Sarah. Thank you. Let me get you set up — you'll get updates so you can see exactly where your support is going. Maybe some photos for your niece too!",
          nextNode: 'end_success',
          effects: { rapport: 5, trust: 5 },
          checklist: ['close']
        }
      ]
    },
    partial_success: {
      npcText: "£3 a month... yeah, I think I could do that. It's for a good cause.",
      npcMood: 'friendly',
      phase: 'close',
      responses: [
        {
          text: "Every bit counts, Sarah, and I really mean that. Thank you. You'll get updates showing exactly what your support achieves.",
          nextNode: 'end_partial',
          effects: { trust: 3 },
          checklist: ['close']
        }
      ]
    },
    failure_gentle: {
      npcText: "I'm sorry, I just don't think I can commit right now. Maybe another time.",
      npcMood: 'hesitant',
      phase: 'close',
      responses: [
        {
          text: "Please don't apologise — I completely understand. It was lovely chatting with you, and if you ever want to find out more, our website is penguinrescue.org. I hope your niece keeps loving those penguins!",
          nextNode: 'end_failure_graceful',
          effects: { rapport: 5, trust: 3 },
          checklist: []
        },
        {
          text: "Are you sure? Even £1 would help...",
          nextNode: 'end_failure',
          effects: { rapport: -5, trust: -5 },
          checklist: []
        }
      ]
    },
    failure_abrupt: {
      npcText: "No thanks. I need to get going.",
      npcMood: 'neutral',
      phase: 'close',
      responses: [
        {
          text: "No problem at all. Thanks for stopping by — have a great day!",
          nextNode: 'end_failure',
          effects: { trust: 3 },
          checklist: []
        }
      ]
    },
    early_exit: {
      npcText: "Look, I really just stopped to look at the photos. I'm not interested in donating, sorry.",
      npcMood: 'neutral',
      phase: 'close',
      responses: [
        {
          text: "That's absolutely fine! Thanks for stopping by. If you ever want to learn more, check out penguinrescue.org!",
          nextNode: 'end_failure',
          effects: { rapport: 3 },
          checklist: []
        }
      ]
    },
    premature_ask: {
      npcText: "Woah, that's a bit forward. I barely know what you do yet.",
      npcMood: 'skeptical',
      phase: 'ask',
      responses: [
        {
          text: "You're right, I'm sorry — I got ahead of myself! Let me slow down. We rescue penguins from oil spills and protect their habitats. Can I tell you about one penguin we saved?",
          nextNode: 'charity_intro_cold',
          effects: { rapport: 5, trust: 5, confidence: 5 },
          checklist: []
        },
        {
          text: "Fair enough. Well, take a leaflet and have a think about it?",
          nextNode: 'early_exit',
          effects: { rapport: -5 },
          checklist: []
        }
      ]
    },
    end_success: {
      npcText: "",
      npcMood: 'happy',
      phase: 'close',
      isEndNode: true,
      endOutcome: 'success',
      endText: "Sarah signed up for a monthly donation to Penguin Rescue! Her niece is going to love the penguin updates.",
      responses: []
    },
    end_partial: {
      npcText: "",
      npcMood: 'friendly',
      phase: 'close',
      isEndNode: true,
      endOutcome: 'partial',
      endText: "Sarah signed up for a small monthly donation. A good start — with stronger rapport and confidence, you might have secured a larger gift.",
      responses: []
    },
    end_failure_graceful: {
      npcText: "",
      npcMood: 'neutral',
      phase: 'close',
      isEndNode: true,
      endOutcome: 'failure',
      endText: "Sarah didn't sign up today, but you parted on good terms. She might visit the website later.",
      responses: []
    },
    end_failure: {
      npcText: "",
      npcMood: 'neutral',
      phase: 'close',
      isEndNode: true,
      endOutcome: 'failure',
      endText: "Sarah walked away without signing up. Reflect on what you might do differently next time.",
      responses: []
    }
  }
};

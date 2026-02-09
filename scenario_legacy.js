window.SCENARIOS = window.SCENARIOS || {};
window.SCENARIOS.legacy = {
  id: 'legacy',
  title: 'Legacy Phone Call',
  icon: '📞',
  summary: "A long-standing supporter has expressed interest in leaving a gift in their will. Can you have a sensitive conversation that honours their values and secures the next step?",
  npc: {
    name: 'Margaret Collins',
    role: 'Long-standing supporter',
    portrait: '👵'
  },
  estimatedTurns: 9,
  checklist: [
    { id: 'thanks', label: 'Thanked for their support' },
    { id: 'values', label: 'Connected to their values' },
    { id: 'longevity', label: 'Emphasised charity longevity' },
    { id: 'legacy', label: 'Discussed legacy giving' },
    { id: 'concerns', label: 'Addressed concerns' },
    { id: 'nextstep', label: 'Secured next step' }
  ],
  startNode: 'opening',
  tips: {
    opening: {
      default: "Start with genuine gratitude. This person has supported you for years.",
      lowRapport: "Warmth and sincerity matter most. Thank them before anything else."
    },
    rapport: {
      default: "Listen to their story — understanding their connection is essential.",
      lowRapport: "Ask about their personal journey with the charity. Show you value them."
    },
    values: {
      default: "Connect their life's work and values to the legacy conversation.",
      lowInspiration: "Help them see how a gift extends their life's impact."
    },
    longevity: {
      default: "Reassure them about the charity's future. Stability matters for legacy donors.",
      lowTrust: "Share concrete plans for the future — they need to trust you'll be here."
    },
    legacy_intro: {
      default: "Tread gently. Let them lead the pace of this conversation.",
      lowConfidence: "Be clear but never pushy. This is about their wishes, not your targets."
    },
    sensitive: {
      default: "Honour the emotion. This is about their life, values, and family."
    },
    concerns: {
      default: "Put family first, always. A legacy gift should never conflict with family."
    },
    close: {
      default: "Keep it low-pressure. The goal is the next step, not a final commitment."
    }
  },
  nodes: {
    opening: {
      npcText: "Hello?",
      npcMood: 'neutral',
      phase: 'opening',
      responses: [
        {
          text: "Hello, Mrs Collins? This is Alex from Penguin Rescue. I'm calling first and foremost to say a huge thank you — you've been supporting us for fifteen years and that means the world to us. I also wanted to follow up on the legacy information card you sent back. Is now a good time to chat?",
          effects: { rapport: 12, trust: 10 },
          checklist: ['thanks'],
          nextNode: 'warm_start'
        },
        {
          text: "Hello Mrs Collins, this is Alex from Penguin Rescue. I'm calling about the legacy giving card you returned. Do you have a few minutes?",
          effects: { rapport: -3, trust: 3 },
          checklist: ['thanks'],
          nextNode: 'functional_start'
        },
        {
          text: "Hi, I'm calling from Penguin Rescue about gifts in wills. Can I speak to you about leaving a legacy?",
          effects: { rapport: -10, trust: -8 },
          checklist: [],
          nextNode: 'cold_start'
        }
      ]
    },
    warm_start: {
      npcText: "Oh, how lovely! Yes, of course I have time. And fifteen years — goodness, has it really been that long? It doesn't feel it. My husband Gerald and I started supporting you together, actually, back when we saw that documentary about the penguins.",
      npcMood: 'warm',
      phase: 'rapport',
      responses: [
        {
          text: "Fifteen years is incredible, Mrs Collins. It sounds like you and Gerald shared something really special with your connection to the penguins. Would you mind telling me what it was about that documentary that moved you both?",
          effects: { rapport: 15, inspiration: 5 },
          checklist: ['values'],
          nextNode: 'values_deep'
        },
        {
          text: "That's wonderful. So, you sent back our legacy information card — what prompted you to do that?",
          effects: { rapport: 3, trust: 3 },
          checklist: [],
          nextNode: 'legacy_early'
        },
        {
          text: "Great. So the legacy card — were you thinking about a specific amount?",
          effects: { rapport: -12, trust: -10 },
          checklist: [],
          nextNode: 'too_pushy'
        }
      ]
    },
    functional_start: {
      npcText: "Yes, I sent that back. I've been thinking about it for a while actually.",
      npcMood: 'neutral',
      phase: 'rapport',
      responses: [
        {
          text: "I'm really glad you did. Before we get into that, I just want to say — your fifteen years of support has genuinely made a difference. Can I ask, what first inspired you and your husband to support Penguin Rescue?",
          effects: { rapport: 10, trust: 8, inspiration: 5 },
          checklist: ['thanks', 'values'],
          nextNode: 'values_deep'
        },
        {
          text: "That's great. Can I ask what prompted you to send it back?",
          effects: { rapport: 5, trust: 3 },
          checklist: [],
          nextNode: 'values_surface'
        }
      ]
    },
    cold_start: {
      npcText: "Oh... well, yes, I did send back a card. But I'm not sure I'm ready to discuss specifics.",
      npcMood: 'cautious',
      phase: 'rapport',
      responses: [
        {
          text: "Of course, and there's absolutely no pressure. I'm sorry if I jumped in too quickly. Actually, I'd love to start by saying thank you — you've been supporting us for fifteen years and that's extraordinary. Can I ask what first drew you to Penguin Rescue?",
          effects: { rapport: 10, trust: 10 },
          checklist: ['thanks'],
          nextNode: 'values_deep'
        },
        {
          text: "No problem. Would you like me to just send you some information in the post?",
          effects: { rapport: 3, trust: 5 },
          checklist: [],
          nextNode: 'early_exit_offer'
        }
      ]
    },
    values_deep: {
      npcText: "It was a BBC documentary about penguin colonies being devastated by an oil spill. Gerald — that's my late husband — he just sat there with tears in his eyes. He was a biology teacher, you see, and he always said we had a duty to protect the natural world. We signed up the very next day.",
      npcMood: 'emotional',
      phase: 'values',
      responses: [
        {
          text: "What a beautiful memory. It sounds like protecting the natural world was woven into both your lives — through Gerald's teaching and through your years of supporting conservation. That kind of lifelong commitment is genuinely rare and special.",
          effects: { rapport: 10, inspiration: 15, trust: 5 },
          checklist: ['values'],
          nextNode: 'longevity_talk'
        },
        {
          text: "That's a lovely story. Gerald sounds wonderful. Your support since then has helped save hundreds of penguins.",
          effects: { rapport: 5, inspiration: 8, trust: 5 },
          checklist: [],
          nextNode: 'longevity_talk'
        },
        {
          text: "That's nice. So since you care about the cause, have you considered what leaving a gift in your will might look like?",
          effects: { rapport: -8, trust: -5 },
          checklist: [],
          nextNode: 'legacy_premature'
        }
      ]
    },
    values_surface: {
      npcText: "Well, I've been thinking about it since Gerald passed two years ago. He always said we should do something meaningful with what we leave behind.",
      npcMood: 'gentle',
      phase: 'values',
      responses: [
        {
          text: "I'm sorry for your loss, Mrs Collins. It sounds like Gerald's values live on strongly in you. The fact that you're thinking about this — about continuing to make a difference — that's really remarkable.",
          effects: { rapport: 12, inspiration: 10, trust: 8 },
          checklist: ['values'],
          nextNode: 'longevity_talk'
        },
        {
          text: "I understand. It's a thoughtful thing to consider. Let me tell you about our legacy programme.",
          effects: { rapport: 3, trust: 3, inspiration: 5 },
          checklist: ['values'],
          nextNode: 'legacy_intro'
        }
      ]
    },
    legacy_premature: {
      npcText: "I... well, I haven't really thought about specifics. I just wanted to find out more about what's involved.",
      npcMood: 'hesitant',
      phase: 'legacy_intro',
      responses: [
        {
          text: "Of course — just information, no commitment at all. But actually, before we get to that, I'd love to know more about your connection to our work. Fifteen years means you've seen us grow — what's kept you giving all this time?",
          effects: { rapport: 8, trust: 8 },
          checklist: [],
          nextNode: 'values_deep'
        },
        {
          text: "No problem. I'll talk you through the basics of how it works.",
          effects: { trust: 3, rapport: -3 },
          checklist: [],
          nextNode: 'legacy_explain'
        }
      ]
    },
    early_exit_offer: {
      npcText: "Actually... yes, maybe that would be better. Although — well, I do have a few questions if you don't mind?",
      npcMood: 'neutral',
      phase: 'rapport',
      responses: [
        {
          text: "Of course! I'd be happy to answer anything. And honestly, there's no rush with any of this. What's on your mind?",
          effects: { rapport: 8, trust: 10 },
          checklist: [],
          nextNode: 'values_surface'
        },
        {
          text: "Sure, what would you like to know?",
          effects: { trust: 5 },
          checklist: [],
          nextNode: 'legacy_explain'
        }
      ]
    },
    legacy_early: {
      npcText: "I've been thinking about it since Gerald passed. He always said we should do something meaningful.",
      npcMood: 'neutral',
      phase: 'legacy_intro',
      responses: [
        {
          text: "I'm sorry to hear about Gerald. It sounds like continuing to make a difference was something you shared. Before we talk about the specifics, can I ask — what's kept you supporting Penguin Rescue all these years?",
          effects: { rapport: 10, trust: 8 },
          checklist: ['values'],
          nextNode: 'values_deep'
        },
        {
          text: "I understand. Let me explain how legacy giving works.",
          effects: { trust: 3 },
          checklist: [],
          nextNode: 'legacy_explain'
        }
      ]
    },
    too_pushy: {
      npcText: "Goodness, I only sent back a card! I'm not ready to discuss amounts. That's very personal.",
      npcMood: 'defensive',
      phase: 'rapport',
      responses: [
        {
          text: "Mrs Collins, I sincerely apologise. That was completely inappropriate. You're right — this is deeply personal. Can we start again? I'd actually just love to hear about your experience as a supporter.",
          effects: { rapport: 5, trust: 5, confidence: 5 },
          checklist: [],
          nextNode: 'values_surface'
        },
        {
          text: "I'm sorry. Shall I just send you the information pack?",
          effects: { rapport: 3, trust: 3 },
          checklist: [],
          nextNode: 'early_exit_offer'
        }
      ]
    },
    longevity_talk: {
      npcText: "I do worry sometimes though — you hear about charities closing down or merging. Will Penguin Rescue still be here in twenty, thirty years?",
      npcMood: 'curious',
      phase: 'longevity',
      responses: [
        {
          text: "That's such an important question. Penguin Rescue has been operating for over 30 years, and we've just launched a 50-year conservation strategy. We have long-term partnerships with universities and government agencies, and our endowment fund means we're built to last. A legacy gift would be part of protecting penguins for generations — much like how Gerald's teaching shaped generations of students.",
          effects: { rapport: 5, trust: 15, inspiration: 10 },
          checklist: ['longevity'],
          nextNode: 'legacy_natural'
        },
        {
          text: "We've been going for 30 years and recently put in place a 50-year strategy. We're not going anywhere.",
          effects: { trust: 8, inspiration: 3 },
          checklist: ['longevity'],
          nextNode: 'legacy_natural'
        },
        {
          text: "I wouldn't worry about that. We're well-established.",
          effects: { trust: -3 },
          checklist: ['longevity'],
          nextNode: 'legacy_natural'
        }
      ]
    },
    legacy_natural: {
      npcText: "That's very reassuring. Gerald would have approved of the long-term thinking. So... the card I sent back. I suppose I've been thinking about what kind of mark I want to leave.",
      npcMood: 'warm',
      phase: 'legacy_intro',
      responses: [
        {
          text: "That's a beautiful way to put it. It sounds like for you, that mark is about continuing something you and Gerald started — protecting the natural world. Many dedicated supporters feel the same. Can I share how a gift in a will works with us? It's simpler than most people expect.",
          effects: { rapport: 8, trust: 8, confidence: 8, inspiration: 5 },
          checklist: ['legacy'],
          nextNode: 'legacy_explain'
        },
        {
          text: "That's a lovely thought. Shall I explain how legacy giving works?",
          effects: { trust: 5, confidence: 3 },
          checklist: ['legacy'],
          nextNode: 'legacy_explain'
        },
        {
          text: "Great. Basically you'd just need to speak to your solicitor about adding us to your will.",
          effects: { rapport: -5, trust: -3, confidence: -5 },
          checklist: ['legacy'],
          nextNode: 'concern_family'
        }
      ]
    },
    legacy_intro: {
      npcText: "Yes, tell me how it all works.",
      npcMood: 'neutral',
      phase: 'legacy_intro',
      responses: [
        {
          text: "A gift in your will is one of the most meaningful ways to support a cause you care about. It only takes effect after your family and loved ones are taken care of — that's always the priority. Most people leave a specific amount or a small percentage of their estate. Your solicitor adds a simple clause. No obligation, and you can change it any time.",
          effects: { trust: 10, confidence: 5 },
          checklist: ['legacy'],
          nextNode: 'concern_family'
        },
        {
          text: "It's straightforward — you speak to your solicitor about adding a clause to your will leaving a gift to Penguin Rescue.",
          effects: { trust: 3, confidence: 3 },
          checklist: ['legacy'],
          nextNode: 'concern_family'
        }
      ]
    },
    legacy_explain: {
      npcText: "And there's no minimum amount or anything like that?",
      npcMood: 'curious',
      phase: 'legacy_intro',
      responses: [
        {
          text: "Not at all. Every gift, whatever the size, makes a difference. Some leave a specific sum, others a small percentage — perhaps 1% or 5%. What matters isn't the amount, it's the intention. And your family always comes first — a legacy gift only ever comes after your loved ones are provided for.",
          effects: { rapport: 5, trust: 12, confidence: 5, inspiration: 5 },
          checklist: [],
          nextNode: 'concern_family'
        },
        {
          text: "No minimum at all. Any amount helps.",
          effects: { trust: 5 },
          checklist: [],
          nextNode: 'concern_family'
        }
      ]
    },
    concern_family: {
      npcText: "That's the thing that concerns me most. I want to do something for Penguin Rescue, but my grandchildren — I have three — I want to make sure they're looked after first. I wouldn't want them to feel I was giving their inheritance away.",
      npcMood: 'worried',
      phase: 'concerns',
      responses: [
        {
          text: "Absolutely, Mrs Collins, and that is exactly how it should be. Your grandchildren come first, always. Many people find that after providing for family, they can leave a small gift to a cause they love — even 1% makes a real difference while barely affecting the estate. And some of our supporters tell us their grandchildren are actually proud that gran is helping save penguins. It becomes part of the family's values.",
          effects: { rapport: 8, trust: 15, inspiration: 5 },
          checklist: ['concerns'],
          nextNode: 'concern_resolved'
        },
        {
          text: "Your family should always come first. A legacy gift is typically a small percentage after family is taken care of.",
          effects: { trust: 8 },
          checklist: ['concerns'],
          nextNode: 'concern_partial'
        },
        {
          text: "I'm sure your grandchildren will be well looked after. Even a small gift to us would make such a difference.",
          effects: { rapport: -10, trust: -8 },
          checklist: [],
          nextNode: 'concern_dismissed'
        }
      ]
    },
    concern_resolved: {
      npcText: "Oh, that's lovely to hear — about the grandchildren being proud. I think Gerald's grandchildren would actually love knowing that their grandad's legacy of caring for wildlife lives on. You've given me a lot to think about.",
      npcMood: 'relieved',
      phase: 'close',
      responses: [
        {
          text: "I'm so glad, Mrs Collins. There's absolutely no rush. What I'd love to do is pop our legacy information pack in the post — it explains everything simply, no jargon, no obligation. You could read it at your leisure, chat with your family, and I'd be happy to call again in a few weeks to answer any questions. Would that be helpful?",
          effects: { rapport: 5, trust: 8, confidence: 10, inspiration: 5 },
          checklist: [],
          nextNode: 'the_ask'
        },
        {
          text: "Shall I send you our information pack to read at home?",
          effects: { trust: 3, confidence: 5 },
          checklist: [],
          nextNode: 'the_ask'
        }
      ]
    },
    concern_partial: {
      npcText: "That makes sense. I think I need to think about it more and perhaps talk to my daughter.",
      npcMood: 'neutral',
      phase: 'close',
      responses: [
        {
          text: "That's a really wise idea. These decisions are much better made as a family. Would it help if I sent our legacy information pack? It's straightforward and might help you have that conversation.",
          effects: { trust: 8, confidence: 8, rapport: 3 },
          checklist: [],
          nextNode: 'the_ask'
        },
        {
          text: "Of course. Can I send you some information?",
          effects: { trust: 3, confidence: 3 },
          checklist: [],
          nextNode: 'the_ask'
        }
      ]
    },
    concern_dismissed: {
      npcText: "Well, I'm not so sure about that. My eldest granddaughter is just starting university and...",
      npcMood: 'defensive',
      phase: 'concerns',
      responses: [
        {
          text: "Mrs Collins, I'm sorry — I didn't mean to be dismissive. Your grandchildren's needs are the most important thing. A legacy gift should only ever be something you're completely comfortable with. Would it help if I simply sent some information to read in your own time? No pressure at all.",
          effects: { rapport: 8, trust: 8, confidence: 3 },
          checklist: ['concerns'],
          nextNode: 'the_ask'
        },
        {
          text: "I understand. Perhaps it's not the right time.",
          effects: { rapport: 3 },
          checklist: [],
          nextNode: 'end_failure_graceful'
        }
      ]
    },
    the_ask: {
      npcText: "Yes, I think that would be good.",
      npcMood: 'warm',
      phase: 'close',
      isAskNode: true,
      responses: [
        {
          text: "Wonderful. I'll pop the legacy information pack in the post this week — it covers everything clearly and simply. I'll include my direct number so you can call any time. And if it's alright with you, I'd love to give you a ring in about three weeks, just to see if there's anything I can help with. Would that be okay?",
          effects: { confidence: 10, trust: 5, rapport: 3 },
          checklist: ['nextstep'],
          successNode: 'success_warm',
          objectionNode: 'hesitation',
          failureNode: 'failure_gentle'
        },
        {
          text: "I'll send you the information pack. Can I call you again in a few weeks to follow up?",
          effects: { confidence: 5 },
          checklist: ['nextstep'],
          successNode: 'success_warm',
          objectionNode: 'hesitation',
          failureNode: 'failure_gentle'
        },
        {
          text: "Great. And when you've read it, you can just call your solicitor to get it set up.",
          effects: { confidence: -8, trust: -5 },
          checklist: ['nextstep'],
          successNode: 'hesitation',
          objectionNode: 'failure_gentle',
          failureNode: 'failure_cold'
        }
      ]
    },
    success_warm: {
      npcText: "That would be lovely, dear. You know, I feel much better about this now. Gerald would have wanted this — I know he would. Thank you for being so patient and kind.",
      npcMood: 'grateful',
      phase: 'close',
      responses: [
        {
          text: "Thank you, Mrs Collins — and thank you for fifteen years of making a difference for penguins. Gerald's legacy of caring is something truly special, and it's been a privilege to talk with you today. You'll have the pack by the end of the week.",
          effects: { rapport: 5, trust: 5, inspiration: 5 },
          checklist: [],
          nextNode: 'end_success'
        }
      ]
    },
    hesitation: {
      npcText: "Well... I'm not sure about the follow-up call. Can I just read the information first and get in touch if I want to?",
      npcMood: 'cautious',
      phase: 'close',
      responses: [
        {
          text: "Of course — absolutely no pressure. I'll include my details in the pack and you can reach out whenever suits you, whether that's next week or next year. The door is always open, Mrs Collins.",
          effects: { rapport: 5, trust: 8 },
          checklist: [],
          nextNode: 'end_partial'
        },
        {
          text: "Sure, but it's usually helpful to have someone to talk through questions. Are you sure?",
          effects: { trust: -3 },
          checklist: [],
          nextNode: 'end_partial'
        }
      ]
    },
    failure_gentle: {
      npcText: "I think I need more time to think about all of this. It's quite a big decision.",
      npcMood: 'neutral',
      phase: 'close',
      responses: [
        {
          text: "It absolutely is, and there's no rush at all. I'll send the information pack anyway, and it'll be there whenever you're ready. It's been lovely chatting with you, Mrs Collins, and thank you for everything you do for Penguin Rescue.",
          effects: { rapport: 5, trust: 5 },
          checklist: [],
          nextNode: 'end_failure_graceful'
        },
        {
          text: "I understand. Thanks for your time.",
          effects: { trust: 3 },
          checklist: [],
          nextNode: 'end_failure'
        }
      ]
    },
    failure_cold: {
      npcText: "I think I'll leave it for now, actually. I'm not sure it's for me.",
      npcMood: 'neutral',
      phase: 'close',
      responses: [
        {
          text: "That's completely fine, Mrs Collins. Thank you for even considering it, and thank you for your years of wonderful support. We're grateful for every month.",
          effects: { rapport: 3, trust: 3 },
          checklist: [],
          nextNode: 'end_failure'
        }
      ]
    },
    end_success: {
      npcText: "",
      npcMood: 'grateful',
      phase: 'close',
      isEndNode: true,
      endOutcome: 'success',
      endText: "Margaret agreed to receive the legacy pack and welcomed a follow-up call. She feels connected, valued, and inspired to continue Gerald's legacy of conservation.",
      responses: []
    },
    end_partial: {
      npcText: "",
      npcMood: 'friendly',
      phase: 'close',
      isEndNode: true,
      endOutcome: 'partial',
      endText: "Margaret will receive the information pack but didn't agree to a follow-up call. A gentler approach and stronger rapport could have secured that next step.",
      responses: []
    },
    end_failure_graceful: {
      npcText: "",
      npcMood: 'neutral',
      phase: 'close',
      isEndNode: true,
      endOutcome: 'failure',
      endText: "Margaret wasn't ready to take the next step, but the relationship is intact. She may return to this in her own time.",
      responses: []
    },
    end_failure: {
      npcText: "",
      npcMood: 'neutral',
      phase: 'close',
      isEndNode: true,
      endOutcome: 'failure',
      endText: "Margaret didn't engage with the legacy conversation. A more sensitive, values-led approach could have opened the door.",
      responses: []
    }
  }
};

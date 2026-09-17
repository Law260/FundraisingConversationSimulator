# Fundraising Conversation Simulator

Branching dialogue practice for three fundraising conversations: a face-to-face
sign-up at an event, a major donor lunch, and a legacy phone call.

## This version is superseded

The maintained version now lives inside PurposeKit, at
[`/tools/conversation-simulator`](https://purposekit.org/tools/conversation-simulator)
(source: `Law260/purposekit`). **Edit it there, not here.** This repo is kept as
the origin of the dialogue content, which was carried across word for word.

What changed in the move:

- The four stats (rapport, inspiration, confidence, trust) are visible while you
  play. In this version they were invisible — `updateStatsDisplay()` looked for
  elements like `#stat-rapport-fill` that do not exist anywhere in the markup, so
  nothing rendered until the results screen.
- The checklist affects your score. `getFinalScore()` here calculates a bonus for
  it that nothing ever reads, so ticking every box changes your rating by zero.
- Scores discriminate. Every stat starts at 50 and rarely leaves the 30–95 band,
  so averaging them directly meant picking the worst answer at every turn still
  scored around 50 — two stars out of three.
- After each answer you are told how it ranked against the alternatives and what
  the stronger line would have been, and the results screen replays the whole
  conversation turn by turn with the cost of each answer.

## What is in this repo

- `index.html` — the whole thing. Scenario data and engine are both inline, in a
  single `<script>` block near the bottom. This is the file that runs.
- `engine.js`, `scenario_f2f.js`, `scenario_legacy.js`, `scenario_major.js` —
  **dead files.** `index.html` loads no local scripts, so none of these are ever
  fetched. They are an earlier split-file arrangement that was superseded when
  everything moved inline, and they have since drifted: `engine.js` reads
  `item.text` for checklist labels where the live data uses `item.label`, so it
  would render blank labels if it were wired back up. Deleting them is safe, but
  that is a call for the repo owner rather than something to do in passing.

## Running it

No build step and no dependencies — open `index.html` in a browser.

## Content

The charity in every scenario ("Penguin Rescue") is fictional and nothing in the
dialogue is real casework.

Created by [Steve Law](https://www.linkedin.com/in/stevejohnlaw/).

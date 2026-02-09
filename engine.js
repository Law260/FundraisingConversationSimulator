(function() {
  'use strict';

  // ============================================================================
  // GAME STATE
  // ============================================================================

  const GameState = {
    currentScenario: null,
    currentNode: null,
    turnCount: 0,
    stats: {
      rapport: 50,
      inspiration: 50,
      confidence: 50,
      trust: 50
    },
    completedChecklist: new Set(),
    history: [],
    typing: false,

    reset() {
      this.currentScenario = null;
      this.currentNode = null;
      this.turnCount = 0;
      this.stats = {
        rapport: 50,
        inspiration: 50,
        confidence: 50,
        trust: 50
      };
      this.completedChecklist = new Set();
      this.history = [];
      this.typing = false;
    },

    applyEffects(effects) {
      if (!effects) return;

      for (const [stat, delta] of Object.entries(effects)) {
        if (this.stats.hasOwnProperty(stat)) {
          this.stats[stat] += delta;
          // Clamp between 0 and 100
          this.stats[stat] = Math.max(0, Math.min(100, this.stats[stat]));
        }
      }
    },

    getOverallScore() {
      const { rapport, inspiration, confidence, trust } = this.stats;
      return (rapport + inspiration + confidence + trust) / 4;
    },

    getStarRating() {
      const score = this.getOverallScore();
      if (score >= 75) return 3;
      if (score >= 50) return 2;
      if (score >= 25) return 1;
      return 0;
    },

    getFinalScore(scenario) {
      if (!scenario) return this.getOverallScore();

      const overall = this.getOverallScore();
      const checklistBonus = scenario.checklist
        ? (this.completedChecklist.size / scenario.checklist.length) * 15
        : 0;

      return Math.min(100, overall + checklistBonus);
    }
  };

  // ============================================================================
  // SCENARIOS GLOBAL
  // ============================================================================

  // Initialize scenarios object if not already present
  window.SCENARIOS = window.SCENARIOS || {};

  // ============================================================================
  // SCREEN MANAGEMENT
  // ============================================================================

  function showScreen(screenId) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));

    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
      targetScreen.classList.add('active');
    }
  }

  // ============================================================================
  // MENU RENDERING
  // ============================================================================

  function renderMenu() {
    const grid = document.getElementById('scenario-grid');
    if (!grid) return;

    grid.innerHTML = '';

    // Render each scenario as a card
    for (const [id, scenario] of Object.entries(window.SCENARIOS)) {
      const card = document.createElement('div');
      card.className = 'scenario-card';

      card.innerHTML = `
        <div class="scenario-icon">${scenario.icon || '💬'}</div>
        <h2>${scenario.title || 'Untitled Scenario'}</h2>
        <p class="scenario-summary">${scenario.summary || ''}</p>
        <button class="btn btn-primary" data-scenario="${id}">Start Scenario</button>
      `;

      // Add click handler to button
      const button = card.querySelector('button');
      button.addEventListener('click', () => startScenario(id));

      grid.appendChild(card);
    }
  }

  // ============================================================================
  // SCENARIO INITIALIZATION
  // ============================================================================

  function startScenario(scenarioId) {
    // Reset game state
    GameState.reset();
    GameState.currentScenario = scenarioId;

    const scenario = window.SCENARIOS[scenarioId];
    if (!scenario) {
      console.error(`Scenario "${scenarioId}" not found`);
      return;
    }

    // Update NPC info in sidebar
    const npcPortrait = document.getElementById('npc-portrait');
    const npcName = document.getElementById('npc-name');
    const npcRole = document.getElementById('npc-role');

    if (npcPortrait && scenario.npc) {
      npcPortrait.textContent = scenario.npc.portrait || '👤';
    }
    if (npcName && scenario.npc) {
      npcName.textContent = scenario.npc.name || 'NPC';
    }
    if (npcRole && scenario.npc) {
      npcRole.textContent = scenario.npc.role || '';
    }

    // Render checklist
    updateChecklist(scenario);

    // Clear dialogue log
    const dialogueLog = document.getElementById('dialogue-log');
    if (dialogueLog) {
      dialogueLog.innerHTML = '';
    }

    // Clear response options
    const responseOptions = document.getElementById('response-options');
    if (responseOptions) {
      responseOptions.innerHTML = '';
    }

    // Reset progress
    updateProgress(0, scenario.maxTurns || 10);

    // Show conversation screen
    showScreen('screen-conversation');

    // Start at the beginning
    renderNode(scenario.startNode || 'start');
  }

  // ============================================================================
  // NODE RENDERING
  // ============================================================================

  function renderNode(nodeId) {
    GameState.currentNode = nodeId;

    const scenario = window.SCENARIOS[GameState.currentScenario];
    if (!scenario || !scenario.nodes) {
      console.error('Invalid scenario or missing nodes');
      return;
    }

    const node = scenario.nodes[nodeId];
    if (!node) {
      console.error(`Node "${nodeId}" not found`);
      return;
    }

    // Check if this is an end node
    if (node.isEndNode) {
      showResults(node.endOutcome, node.endText);
      return;
    }

    // Increment turn count
    GameState.turnCount++;
    updateProgress(GameState.turnCount, scenario.maxTurns || 10);

    // Update NPC mood
    if (node.npcMood) {
      updateMood(node.npcMood);
    }

    // Update coaching tip
    updateCoachingTip(node, GameState.stats, scenario);

    // Show typing indicator, then NPC message
    showTypingIndicator();

    // Calculate typing delay based on text length
    const typingDelay = calculateTypingDelay(node.npcText);

    setTimeout(() => {
      hideTypingIndicator();
      addMessage('npc', node.npcText, scenario.npc);

      // Show response buttons after message appears
      if (node.responses && node.responses.length > 0) {
        showResponseButtons(node.responses);
      }
    }, typingDelay);
  }

  // ============================================================================
  // TYPING INDICATOR
  // ============================================================================

  function calculateTypingDelay(text) {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return 0;

    // Calculate based on text length: ~30ms per character, min 500ms, max 2000ms
    const baseDelay = text ? text.length * 30 : 500;
    return Math.max(500, Math.min(2000, baseDelay));
  }

  function showTypingIndicator() {
    GameState.typing = true;

    const dialogueLog = document.getElementById('dialogue-log');
    if (!dialogueLog) return;

    const scenario = window.SCENARIOS[GameState.currentScenario];
    const npc = scenario ? scenario.npc : {};

    const indicator = document.createElement('div');
    indicator.className = 'dialogue-msg npc typing-indicator';
    indicator.id = 'typing-indicator';
    indicator.innerHTML = `
      <div class="msg-avatar npc">${npc.portrait || '👤'}</div>
      <div class="msg-bubble">
        <span class="msg-name">${npc.name || 'NPC'}</span>
        <div class="typing-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    `;

    dialogueLog.appendChild(indicator);
    scrollDialogueToBottom();

    // Disable response buttons during typing
    disableResponseButtons();
  }

  function hideTypingIndicator() {
    GameState.typing = false;

    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
      indicator.remove();
    }
  }

  // ============================================================================
  // MESSAGE DISPLAY
  // ============================================================================

  function addMessage(speaker, text, npcData) {
    const dialogueLog = document.getElementById('dialogue-log');
    if (!dialogueLog) return;

    const messageDiv = document.createElement('div');
    messageDiv.className = `dialogue-msg ${speaker}`;

    let avatar, name;

    if (speaker === 'npc') {
      avatar = npcData && npcData.portrait ? npcData.portrait : '👤';
      name = npcData && npcData.name ? npcData.name : 'NPC';
    } else {
      avatar = '🧑';
      name = 'You';
    }

    messageDiv.innerHTML = `
      <div class="msg-avatar ${speaker}">${avatar}</div>
      <div class="msg-bubble">
        <span class="msg-name">${name}</span>
        <p>${text}</p>
      </div>
    `;

    dialogueLog.appendChild(messageDiv);

    // Add to history
    GameState.history.push({ speaker, text });

    scrollDialogueToBottom();
  }

  function scrollDialogueToBottom() {
    const dialogueLog = document.getElementById('dialogue-log');
    if (dialogueLog) {
      dialogueLog.scrollTop = dialogueLog.scrollHeight;
    }
  }

  // ============================================================================
  // RESPONSE BUTTONS
  // ============================================================================

  function showResponseButtons(responses) {
    const responseOptions = document.getElementById('response-options');
    if (!responseOptions) return;

    responseOptions.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];

    responses.forEach((response, index) => {
      const button = document.createElement('button');
      button.className = 'response-btn';
      button.dataset.index = index;

      button.innerHTML = `
        <span class="response-letter">${letters[index] || ''}</span>
        <span class="response-text">${response.text}</span>
      `;

      button.addEventListener('click', () => handleChoice(index));

      responseOptions.appendChild(button);
    });

    // Focus first button for accessibility
    const firstButton = responseOptions.querySelector('.response-btn');
    if (firstButton) {
      setTimeout(() => firstButton.focus(), 50);
    }
  }

  function disableResponseButtons() {
    const buttons = document.querySelectorAll('.response-btn');
    buttons.forEach(btn => {
      btn.disabled = true;
      btn.style.opacity = '0.5';
      btn.style.cursor = 'not-allowed';
    });
  }

  function enableResponseButtons() {
    const buttons = document.querySelectorAll('.response-btn');
    buttons.forEach(btn => {
      btn.disabled = false;
      btn.style.opacity = '1';
      btn.style.cursor = 'pointer';
    });
  }

  // ============================================================================
  // CHOICE HANDLING
  // ============================================================================

  function handleChoice(index) {
    const scenario = window.SCENARIOS[GameState.currentScenario];
    if (!scenario || !scenario.nodes) return;

    const node = scenario.nodes[GameState.currentNode];
    if (!node || !node.responses || !node.responses[index]) return;

    const response = node.responses[index];

    // Add player message to log
    addMessage('player', response.text);

    // Apply stat effects
    if (response.effects) {
      GameState.applyEffects(response.effects);
      updateStatsDisplay();
    }

    // Mark checklist items
    if (response.checklist && Array.isArray(response.checklist)) {
      response.checklist.forEach(item => {
        GameState.completedChecklist.add(item);
      });
      updateChecklist(scenario);
    }

    // Determine next node
    let nextNodeId;

    if (response.nextNode) {
      // Simple next node
      nextNodeId = response.nextNode;
    } else if (response.successNode && response.objectionNode && response.failureNode) {
      // Ask node - evaluate based on stats
      const result = evaluateAsk();
      if (result === 'success') {
        nextNodeId = response.successNode;
      } else if (result === 'objection') {
        nextNodeId = response.objectionNode;
      } else {
        nextNodeId = response.failureNode;
      }
    } else {
      console.error('Response has no valid next node configuration');
      return;
    }

    // Clear response options
    const responseOptions = document.getElementById('response-options');
    if (responseOptions) {
      responseOptions.innerHTML = '';
    }

    // Render next node
    if (nextNodeId) {
      renderNode(nextNodeId);
    }
  }

  // ============================================================================
  // ASK EVALUATION
  // ============================================================================

  function evaluateAsk() {
    const { rapport, inspiration, confidence, trust } = GameState.stats;

    // Weighted score calculation
    const askScore = (rapport * 0.25) + (inspiration * 0.20) + (confidence * 0.30) + (trust * 0.25);

    if (askScore >= 65) return 'success';
    if (askScore >= 45) return 'objection';
    return 'failure';
  }

  // ============================================================================
  // CHECKLIST MANAGEMENT
  // ============================================================================

  function updateChecklist(scenario) {
    const checklistEl = document.getElementById('checklist');
    if (!checklistEl || !scenario.checklist) return;

    checklistEl.innerHTML = '';

    scenario.checklist.forEach(item => {
      const li = document.createElement('li');
      const isCompleted = GameState.completedChecklist.has(item.id);

      if (isCompleted) {
        li.className = 'completed';
      }

      li.innerHTML = `
        <span class="check-icon">${isCompleted ? '✅' : '⬜'}</span>
        <span>${item.text}</span>
      `;

      checklistEl.appendChild(li);
    });
  }

  // ============================================================================
  // COACHING TIP
  // ============================================================================

  function updateCoachingTip(node, stats, scenario) {
    const coachingTip = document.getElementById('coaching-tip');
    if (!coachingTip || !scenario.tips || !node.phase) return;

    const phaseTips = scenario.tips[node.phase];
    if (!phaseTips) {
      coachingTip.textContent = 'Stay focused and listen carefully.';
      return;
    }

    // Check for specific low stat tips
    if (stats.rapport < 50 && phaseTips.lowRapport) {
      coachingTip.textContent = phaseTips.lowRapport;
    } else if (stats.trust < 50 && phaseTips.lowTrust) {
      coachingTip.textContent = phaseTips.lowTrust;
    } else if (stats.confidence < 50 && phaseTips.lowConfidence) {
      coachingTip.textContent = phaseTips.lowConfidence;
    } else if (stats.inspiration < 50 && phaseTips.lowInspiration) {
      coachingTip.textContent = phaseTips.lowInspiration;
    } else {
      coachingTip.textContent = phaseTips.default || 'Stay focused and listen carefully.';
    }
  }

  // ============================================================================
  // MOOD DISPLAY
  // ============================================================================

  function updateMood(mood) {
    const moodEl = document.getElementById('npc-mood');
    if (!moodEl) return;

    const moodMap = {
      curious: '😊 Curious',
      friendly: '😄 Friendly',
      warm: '🥰 Warm',
      engaged: '👀 Engaged',
      moved: '🥺 Moved',
      skeptical: '🤨 Skeptical',
      hesitant: '😟 Hesitant',
      grateful: '🙏 Grateful',
      happy: '😊 Happy',
      neutral: '😐 Neutral',
      cautious: '🤔 Cautious',
      emotional: '🥺 Emotional',
      worried: '😟 Worried',
      defensive: '😤 Guarded',
      relieved: '😌 Relieved',
      gentle: '🤗 Gentle'
    };

    moodEl.innerHTML = moodMap[mood] || '😐 Neutral';
  }

  // ============================================================================
  // PROGRESS DISPLAY
  // ============================================================================

  function updateProgress(turn, total) {
    const progressFill = document.getElementById('progress-fill');
    const turnCounter = document.getElementById('turn-counter');

    if (progressFill) {
      const percentage = (turn / total) * 100;
      progressFill.style.width = `${percentage}%`;
    }

    if (turnCounter) {
      turnCounter.textContent = `Turn ${turn}`;
    }
  }

  // ============================================================================
  // STATS DISPLAY
  // ============================================================================

  function updateStatsDisplay() {
    // Update stat bars in sidebar (if they exist)
    for (const [stat, value] of Object.entries(GameState.stats)) {
      const fillEl = document.getElementById(`stat-${stat}-fill`);
      if (fillEl) {
        fillEl.style.width = `${value}%`;
      }

      const valueEl = document.getElementById(`stat-${stat}-value`);
      if (valueEl) {
        valueEl.textContent = Math.round(value);
      }
    }
  }

  // ============================================================================
  // RESULTS SCREEN
  // ============================================================================

  function showResults(outcome, endText) {
    const scenario = window.SCENARIOS[GameState.currentScenario];
    if (!scenario) return;

    showScreen('screen-results');

    const resultsContainer = document.getElementById('results-container');
    if (!resultsContainer) return;

    resultsContainer.innerHTML = '';

    // 1. Outcome banner
    const outcomeBanner = document.createElement('div');
    outcomeBanner.className = `outcome-banner ${outcome || 'neutral'}`;
    outcomeBanner.innerHTML = `<h2>${endText || 'Conversation Complete'}</h2>`;
    resultsContainer.appendChild(outcomeBanner);

    // 2. Star rating
    const starRating = GameState.getStarRating();
    const starSection = document.createElement('div');
    starSection.className = 'star-rating';

    let starsHTML = '';
    for (let i = 0; i < 3; i++) {
      starsHTML += i < starRating ? '⭐' : '☆';
    }
    starSection.innerHTML = `<div class="stars">${starsHTML}</div>`;
    resultsContainer.appendChild(starSection);

    // 3. Stats grid
    const statsSection = document.createElement('div');
    statsSection.className = 'results-section';
    statsSection.innerHTML = '<h3>Your Performance</h3>';

    const statsGrid = document.createElement('div');
    statsGrid.className = 'stats-grid';

    for (const [stat, value] of Object.entries(GameState.stats)) {
      const statDiv = document.createElement('div');
      statDiv.className = 'stat-item';

      const label = stat.charAt(0).toUpperCase() + stat.slice(1);
      statDiv.innerHTML = `
        <div class="stat-label">${label}</div>
        <div class="stat-bar">
          <div class="stat-fill" data-stat="${stat}" style="width: 0%"></div>
        </div>
        <div class="stat-value">${Math.round(value)}</div>
      `;

      statsGrid.appendChild(statDiv);
    }

    statsSection.appendChild(statsGrid);
    resultsContainer.appendChild(statsSection);

    // Animate stat bars after a short delay
    setTimeout(() => {
      for (const [stat, value] of Object.entries(GameState.stats)) {
        const fillEl = statsGrid.querySelector(`[data-stat="${stat}"]`);
        if (fillEl) {
          fillEl.style.width = `${value}%`;
        }
      }
    }, 100);

    // 4. Checklist recap
    const checklistSection = document.createElement('div');
    checklistSection.className = 'results-section';
    checklistSection.innerHTML = '<h3>Key Actions</h3>';

    const checklistRecap = document.createElement('ul');
    checklistRecap.className = 'checklist-recap';

    scenario.checklist.forEach(item => {
      const li = document.createElement('li');
      const isCompleted = GameState.completedChecklist.has(item.id);
      li.innerHTML = `
        <span class="check-icon">${isCompleted ? '✅' : '❌'}</span>
        <span>${item.text}</span>
      `;
      checklistRecap.appendChild(li);
    });

    checklistSection.appendChild(checklistRecap);
    resultsContainer.appendChild(checklistSection);

    // 5. Feedback
    const feedback = generateFeedback(GameState, scenario);

    const feedbackSection = document.createElement('div');
    feedbackSection.className = 'results-section feedback-section';

    if (feedback.strengths.length > 0) {
      const strengthsDiv = document.createElement('div');
      strengthsDiv.className = 'feedback-strengths';
      strengthsDiv.innerHTML = '<h4>💪 What You Did Well</h4>';

      const strengthsList = document.createElement('ul');
      feedback.strengths.forEach(strength => {
        const li = document.createElement('li');
        li.textContent = strength;
        strengthsList.appendChild(li);
      });

      strengthsDiv.appendChild(strengthsList);
      feedbackSection.appendChild(strengthsDiv);
    }

    if (feedback.improvements.length > 0) {
      const improvementsDiv = document.createElement('div');
      improvementsDiv.className = 'feedback-improvements';
      improvementsDiv.innerHTML = '<h4>📈 Areas to Improve</h4>';

      const improvementsList = document.createElement('ul');
      feedback.improvements.forEach(improvement => {
        const li = document.createElement('li');
        li.textContent = improvement;
        improvementsList.appendChild(li);
      });

      improvementsDiv.appendChild(improvementsList);
      feedbackSection.appendChild(improvementsDiv);
    }

    resultsContainer.appendChild(feedbackSection);

    // 6. Action buttons
    const actionButtons = document.createElement('div');
    actionButtons.className = 'results-actions';
    actionButtons.innerHTML = `
      <button class="btn btn-secondary" id="btn-try-again">Try Again</button>
      <button class="btn btn-primary" id="btn-back-to-menu">Back to Menu</button>
    `;

    resultsContainer.appendChild(actionButtons);

    // Add event listeners to buttons
    document.getElementById('btn-try-again').addEventListener('click', () => {
      startScenario(GameState.currentScenario);
    });

    document.getElementById('btn-back-to-menu').addEventListener('click', () => {
      showScreen('screen-menu');
    });
  }

  // ============================================================================
  // FEEDBACK GENERATION
  // ============================================================================

  function generateFeedback(state, scenario) {
    const strengths = [];
    const improvements = [];

    // Stat-based feedback
    const statFeedback = {
      rapport: {
        strength: "You built excellent rapport and made a genuine personal connection.",
        improvement: "Spend more time building personal connection before discussing the charity. Ask questions and listen."
      },
      inspiration: {
        strength: "You told a compelling story that really moved them.",
        improvement: "Use more emotive storytelling — combine a personal rescue story with concrete facts."
      },
      confidence: {
        strength: "Your ask was clear, specific, and confident.",
        improvement: "Make your ask more specific and confident. State the exact amount and what it achieves."
      },
      trust: {
        strength: "You established strong credibility and trust.",
        improvement: "Build trust by sharing evidence of impact and being transparent about how donations are used."
      }
    };

    for (const [stat, value] of Object.entries(state.stats)) {
      if (value >= 65) {
        strengths.push(statFeedback[stat].strength);
      } else if (value < 50) {
        improvements.push(statFeedback[stat].improvement);
      }
    }

    // Checklist-based feedback
    const checklistFeedback = {
      greeting: "Start with a warmer, more personal greeting.",
      rapport: "Take time to build rapport before moving to business.",
      thanks: "Take time to build rapport before moving to business.",
      earlyyes: "Get the person saying 'yes' to smaller questions first.",
      motivation: "Get the person saying 'yes' to smaller questions first.",
      story: "Share a compelling story or impact evidence before making the ask.",
      evidence: "Share a compelling story or impact evidence before making the ask.",
      ask: "You need to actually make the ask! Be specific about what you're requesting.",
      objection: "When concerns are raised, acknowledge them fully before offering solutions.",
      concerns: "When concerns are raised, acknowledge them fully before offering solutions.",
      close: "Close warmly — confirm next steps and thank them.",
      commitment: "Close warmly — confirm next steps and thank them.",
      nextstep: "Close warmly — confirm next steps and thank them.",
      values: "Connect the conversation to their personal values and motivations.",
      longevity: "Emphasise the charity's long-term plans and stability.",
      vision: "Align your charity's mission with their personal vision.",
      legacy: "Discuss the legacy opportunity clearly and sensitively."
    };

    if (scenario.checklist) {
      const missedItems = scenario.checklist.filter(item => !state.completedChecklist.has(item.id));

      // Add unique improvement suggestions for missed items
      const addedSuggestions = new Set();
      missedItems.forEach(item => {
        const suggestion = checklistFeedback[item.id];
        if (suggestion && !addedSuggestions.has(suggestion)) {
          improvements.push(suggestion);
          addedSuggestions.add(suggestion);
        }
      });
    }

    // Scenario-specific tip
    const scenarioTips = {
      f2f: "Remember: get them talking, get them saying yes, then make a confident ask.",
      major_donor: "Major donors want to be partners, not targets. Facilitate their vision.",
      legacy: "Legacy conversations are about honouring someone's life values. Never rush."
    };

    if (scenarioTips[state.currentScenario]) {
      improvements.push(scenarioTips[state.currentScenario]);
    }

    return { strengths, improvements };
  }

  // ============================================================================
  // EVENT LISTENERS
  // ============================================================================

  function initializeEventListeners() {
    // Back button in conversation screen
    const btnBack = document.getElementById('btn-back');
    if (btnBack) {
      btnBack.addEventListener('click', () => {
        const confirmed = confirm('Are you sure? Progress will be lost.');
        if (confirmed) {
          showScreen('screen-menu');
        }
      });
    }
  }

  // ============================================================================
  // INITIALIZATION
  // ============================================================================

  document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    initializeEventListeners();
    showScreen('screen-menu');
  });

})();

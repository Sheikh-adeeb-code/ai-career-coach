// app.js - Student Guidance & AI Career Coach Logic

// App State
let userProfile = {
  name: "",
  email: "",
  grade: "",
  answers: {}, // Question index -> selected value object
  topCategory: "",
  topStyle: "",
  env: "",
  recommendedStream: ""
};

let currentQuestionIndex = 0;
let isTyping = false;

// Initialize on Load
document.addEventListener("DOMContentLoaded", () => {
  // Check local storage for existing session
  const savedProfile = localStorage.getItem("student_profile");
  if (savedProfile) {
    userProfile = JSON.parse(savedProfile);
    showSection("dashboard");
    updateProfileWidgets();
    initializeMentor(true); // fast initialize
    renderAllGrids();
  } else {
    showSection("hero");
  }
  
  // Initialize Lucide icons
  lucide.createIcons();
});

// SPA Page Management
function showSection(sectionId) {
  const sections = document.querySelectorAll(".page-section");
  sections.forEach(section => {
    section.classList.remove("active");
  });
  
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add("active");
    
    // Smooth scroll to top of section
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Adjust navigation header button states
    const actionBtn = document.getElementById("nav-action-btn");
    if (sectionId === "hero" || sectionId === "auth") {
      actionBtn.style.display = "none";
    } else {
      actionBtn.style.display = "inline-flex";
    }
  }
}

function resetJourney() {
  localStorage.removeItem("student_profile");
  localStorage.removeItem("chat_history");
  
  userProfile = {
    name: "",
    email: "",
    grade: "",
    answers: {},
    topCategory: "",
    topStyle: "",
    env: "",
    recommendedStream: ""
  };
  
  currentQuestionIndex = 0;
  
  // Reset Sign-up form
  document.getElementById("signup-form").reset();
  
  showSection("hero");
}

// Onboarding Form Submit
function handleSignUp(event) {
  event.preventDefault();
  
  const nameInput = document.getElementById("student-name").value.trim();
  const emailInput = document.getElementById("student-email").value.trim();
  const gradeSelect = document.getElementById("student-grade").value;
  
  if (nameInput && emailInput && gradeSelect) {
    userProfile.name = nameInput;
    userProfile.email = emailInput;
    userProfile.grade = gradeSelect;
    
    showSection("quiz");
    currentQuestionIndex = 0;
    userProfile.answers = {};
    loadQuizQuestion(0);
  }
}

// Quiz Rendering & Selection
function loadQuizQuestion(index) {
  if (index < 0 || index >= QUIZ_QUESTIONS.length) return;
  
  currentQuestionIndex = index;
  const question = QUIZ_QUESTIONS[index];
  
  // Progress bar
  const progressPercent = ((index + 1) / QUIZ_QUESTIONS.length) * 100;
  document.getElementById("quiz-progress").style.width = `${progressPercent}%`;
  
  // Question headers
  document.getElementById("quiz-question-number").innerText = `Question ${index + 1} of ${QUIZ_QUESTIONS.length}`;
  
  // Category tags mapping
  const categories = [
    "Interests & Activities",
    "Problem Solving Style",
    "Working Environment",
    "Academic Strengths",
    "Core Career Motivation"
  ];
  document.getElementById("quiz-category-tag").innerText = categories[index] || "Career Quiz";
  document.getElementById("quiz-question-text").innerText = question.question;
  
  // Render options
  const optionsList = document.getElementById("quiz-options-list");
  optionsList.innerHTML = "";
  
  question.options.forEach((option, idx) => {
    const card = document.createElement("div");
    card.className = "quiz-opt-card";
    
    // Check if previously selected
    const isSelected = userProfile.answers[index] && userProfile.answers[index].value === option.value;
    if (isSelected) {
      card.classList.add("selected");
    }
    
    card.onclick = () => selectQuizOption(card, option);
    
    card.innerHTML = `
      <div class="quiz-opt-circle"></div>
      <div class="quiz-opt-text">${option.text}</div>
    `;
    optionsList.appendChild(card);
  });
  
  // Enable/Disable navigation buttons
  document.getElementById("quiz-back-btn").disabled = (index === 0);
  
  const nextBtn = document.getElementById("quiz-next-btn");
  if (userProfile.answers[index]) {
    nextBtn.removeAttribute("disabled");
    nextBtn.querySelector("span").innerText = (index === QUIZ_QUESTIONS.length - 1) ? "Submit Profile" : "Next Question";
  } else {
    nextBtn.setAttribute("disabled", "true");
    nextBtn.querySelector("span").innerText = (index === QUIZ_QUESTIONS.length - 1) ? "Submit Profile" : "Next Question";
  }
}

function selectQuizOption(selectedCard, option) {
  // Deselect previous
  const options = document.querySelectorAll(".quiz-opt-card");
  options.forEach(opt => opt.classList.remove("selected"));
  
  // Select current
  selectedCard.classList.add("selected");
  
  // Save response
  userProfile.answers[currentQuestionIndex] = option;
  
  // Enable Next button
  const nextBtn = document.getElementById("quiz-next-btn");
  nextBtn.removeAttribute("disabled");
  nextBtn.querySelector("span").innerText = (currentQuestionIndex === QUIZ_QUESTIONS.length - 1) ? "Submit Profile" : "Next Question";
}

function previousQuestion() {
  if (currentQuestionIndex > 0) {
    loadQuizQuestion(currentQuestionIndex - 1);
  }
}

function nextQuestion() {
  if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
    loadQuizQuestion(currentQuestionIndex + 1);
  } else {
    processQuizResults();
  }
}

// Calculate matches & populate profile
function processQuizResults() {
  // Compute analytics
  const q1 = userProfile.answers[0]; // Interests Category
  const q2 = userProfile.answers[1]; // Problem style
  const q3 = userProfile.answers[2]; // Environment
  const q4 = userProfile.answers[3]; // Subject comfort
  const q5 = userProfile.answers[4]; // Motivation
  
  userProfile.topCategory = q1 ? q1.category : "General Interest";
  userProfile.topStyle = q2 ? q2.category : "Balanced";
  
  // Map environment
  const envMap = {
    "office_tech": "Modern Tech Office",
    "studio": "Creative Art/Design Studio",
    "lab_medical": "Research Lab or Clinic",
    "office_biz": "Corporate Business Setup"
  };
  userProfile.env = q3 ? (envMap[q3.value] || "Dynamic Workspace") : "Flexible Env";
  
  // Recommended Stream determination
  let stream = "General / Humanities";
  if (q4) {
    if (q4.value === "pcm") stream = "Science (PCM)";
    else if (q4.value === "pcb") stream = "Science (PCB)";
    else if (q4.value === "commerce_sub") stream = "Commerce / Finance";
    else if (q4.value === "arts_sub") stream = "Arts & Humanities";
  }
  userProfile.recommendedStream = stream;
  
  // Save profile to local storage
  localStorage.setItem("student_profile", JSON.stringify(userProfile));
  
  // Update UI widgets
  updateProfileWidgets();
  
  // Populate all database displays
  renderAllGrids();
  
  // Show dashboard and start AI Coach greeting
  showSection("dashboard");
  initializeMentor(false);
}

function updateProfileWidgets() {
  document.getElementById("widget-username").innerText = userProfile.name;
  document.getElementById("widget-userclass").innerText = `${userProfile.grade} Student`;
  
  document.getElementById("profile-top-interest").innerText = userProfile.topCategory;
  document.getElementById("profile-solve-style").innerText = userProfile.topStyle;
  document.getElementById("profile-env").innerText = userProfile.env;
  document.getElementById("profile-stream").innerText = userProfile.recommendedStream;
}

// Render data lists
function renderAllGrids() {
  renderColleges();
  renderScholarships();
  renderCareers();
  
  // Re-run Lucide
  lucide.createIcons();
}

// --- RENDER COLLEGES ---
function renderColleges(filteredData = COLLEGES) {
  const grid = document.getElementById("colleges-grid");
  grid.innerHTML = "";
  
  if (filteredData.length === 0) {
    grid.innerHTML = `<div class="glass-card" style="grid-column: 1/-1; padding: 2rem; text-align: center; color: var(--text-muted);">No colleges found matching your filter details.</div>`;
    return;
  }
  
  filteredData.forEach(col => {
    const card = document.createElement("div");
    card.className = "resource-card glass-card";
    
    card.innerHTML = `
      <div class="card-top">
        <span class="badge badge-stream">${col.stream}</span>
        <h3>${col.name}</h3>
        <p class="detail-sub"><i data-lucide="map-pin" style="width: 14px; height: 14px;"></i> ${col.location}</p>
        <p class="description"><strong>Programs:</strong> ${col.programs}</p>
      </div>
      <div class="card-meta-info">
        <div class="meta-row">
          <span class="label">Admission Entrance:</span>
          <span class="value" style="color: var(--accent-secondary); font-weight:600;">${col.exams}</span>
        </div>
        <div class="meta-row">
          <span class="label">Average Fee Structure:</span>
          <span class="value">${col.fee}</span>
        </div>
        <div class="meta-row">
          <span class="label">Institute Tier:</span>
          <span class="value">${col.rating}</span>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function filterColleges() {
  const searchVal = document.getElementById("college-search").value.toLowerCase();
  const filterStream = document.getElementById("college-filter-stream").value;
  
  const results = COLLEGES.filter(col => {
    const matchesSearch = col.name.toLowerCase().includes(searchVal) || 
                          col.location.toLowerCase().includes(searchVal) ||
                          col.exams.toLowerCase().includes(searchVal) ||
                          col.programs.toLowerCase().includes(searchVal);
                          
    let matchesStream = true;
    if (filterStream !== "all") {
      const streamMap = {
        "engineering": "Engineering & Technology",
        "medicine": "Medicine & Healthcare",
        "design": "Creative Design",
        "commerce": "Commerce & Economics",
        "law": "Law & Legal Studies",
        "humanities": "Humanities & Liberal Arts"
      };
      matchesStream = (col.stream === streamMap[filterStream]);
    }
    
    return matchesSearch && matchesStream;
  });
  
  renderColleges(results);
  lucide.createIcons();
}

// --- RENDER SCHOLARSHIPS ---
function renderScholarships(filteredData = SCHOLARSHIPS) {
  const grid = document.getElementById("scholarships-grid");
  grid.innerHTML = "";
  
  if (filteredData.length === 0) {
    grid.innerHTML = `<div class="glass-card" style="grid-column: 1/-1; padding: 2rem; text-align: center; color: var(--text-muted);">No scholarships found matching your criteria.</div>`;
    return;
  }
  
  filteredData.forEach(schol => {
    const card = document.createElement("div");
    card.className = "resource-card glass-card";
    
    card.innerHTML = `
      <div class="card-top">
        <span class="badge badge-sec">${schol.stream}</span>
        <span class="badge badge-warning">${schol.category}</span>
        <h3>${schol.name}</h3>
        <p class="detail-sub"><i data-lucide="building" style="width: 14px; height: 14px;"></i> Provided by: ${schol.provider}</p>
        <p class="description"><strong>Eligibility:</strong> ${schol.eligibility}</p>
      </div>
      <div class="card-meta-info">
        <div class="meta-row">
          <span class="label">Funding / Reward:</span>
          <span class="value" style="color: var(--accent-warning); font-weight:600;">${schol.reward}</span>
        </div>
      </div>
      <div class="card-bottom-actions">
        <a href="${schol.link}" target="_blank" class="btn btn-outline" style="padding: 0.4rem 1rem; font-size: 0.8rem;">
          <span>Apply Details</span>
          <i data-lucide="external-link" style="width: 12px; height: 12px;"></i>
        </a>
      </div>
    `;
    grid.appendChild(card);
  });
}

function filterScholarships() {
  const searchVal = document.getElementById("scholarship-search").value.toLowerCase();
  const filterStream = document.getElementById("scholarship-filter-stream").value;
  
  const results = SCHOLARSHIPS.filter(schol => {
    const matchesSearch = schol.name.toLowerCase().includes(searchVal) || 
                          schol.provider.toLowerCase().includes(searchVal) ||
                          schol.eligibility.toLowerCase().includes(searchVal);
                          
    let matchesStream = true;
    if (filterStream !== "all") {
      const streamMap = {
        "science": "Science (PCM/PCB)",
        "tech": "Technology / Engineering",
        "class10": "Class 10 Students",
        "allstreams": "All Streams"
      };
      matchesStream = (schol.stream.includes(streamMap[filterStream]) || schol.stream === "All Streams");
    }
    
    return matchesSearch && matchesStream;
  });
  
  renderScholarships(results);
  lucide.createIcons();
}

// --- RENDER CAREER DIRECTORY ---
function renderCareers(filteredData = CAREER_TRACKS) {
  const grid = document.getElementById("careers-grid");
  grid.innerHTML = "";
  
  if (filteredData.length === 0) {
    grid.innerHTML = `<div class="glass-card" style="grid-column: 1/-1; padding: 2rem; text-align: center; color: var(--text-muted);">No careers found in directory.</div>`;
    return;
  }
  
  filteredData.forEach(track => {
    const card = document.createElement("div");
    card.className = "resource-card glass-card";
    
    card.innerHTML = `
      <div class="card-top">
        <span class="badge badge-stream">${track.category}</span>
        <h3>${track.title}</h3>
        <p class="description">${track.description}</p>
        <p class="description" style="font-size: 0.85rem; border-left: 3px solid var(--accent-primary); padding-left: 10px; margin-top: 10px;">
          <strong>School Prep:</strong> ${track.subjectsNeeded}
        </p>
      </div>
      <div class="card-meta-info">
        <div class="meta-row" style="flex-direction: column; gap: 4px; margin-bottom: 8px;">
          <span class="label">Typical Professional Route:</span>
          <span class="value" style="color: var(--text-main); line-height: 1.4;">${track.typicalPath}</span>
        </div>
        <div class="meta-row" style="flex-direction: column; gap: 4px;">
          <span class="label">Market Demand Outlook:</span>
          <span class="value" style="color: var(--accent-secondary); line-height: 1.4;">${track.outlook}</span>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function filterCareers() {
  const searchVal = document.getElementById("career-search").value.toLowerCase();
  const filterCat = document.getElementById("career-filter-category").value;
  
  const results = CAREER_TRACKS.filter(track => {
    const matchesSearch = track.title.toLowerCase().includes(searchVal) || 
                          track.description.toLowerCase().includes(searchVal) ||
                          track.keywords.some(k => k.toLowerCase().includes(searchVal));
                          
    let matchesCat = true;
    if (filterCat !== "all") {
      matchesCat = (track.category.includes(filterCat));
    }
    
    return matchesSearch && matchesCat;
  });
  
  renderCareers(results);
  lucide.createIcons();
}

// Tab Switching (Dashboard)
function switchTab(tabId) {
  const tabs = document.querySelectorAll(".sidebar-tab");
  tabs.forEach(tab => {
    tab.classList.remove("active");
  });
  
  const activeTabElement = Array.from(tabs).find(tab => 
    tab.getAttribute("onclick").includes(`'${tabId}'`)
  );
  if (activeTabElement) activeTabElement.classList.add("active");
  
  const tabContents = document.querySelectorAll(".tab-content");
  tabContents.forEach(content => {
    content.classList.remove("active");
  });
  
  const targetContent = document.getElementById(`tab-${tabId}`);
  if (targetContent) targetContent.classList.add("active");
  
  // Re-render grids to verify layouts
  if (tabId === "colleges") filterColleges();
  if (tabId === "scholarships") filterScholarships();
  if (tabId === "careers") filterCareers();
}

// ==============================================
// AI MENTOR CHATROOM ENGINE
// ==============================================

function initializeMentor(fastInit = false) {
  const thread = document.getElementById("chat-thread");
  thread.innerHTML = "";
  
  const savedChat = localStorage.getItem("chat_history");
  if (savedChat) {
    const chatLogs = JSON.parse(savedChat);
    chatLogs.forEach(log => {
      appendMessage(log.sender, log.text, true); // direct render
    });
    renderQuickReplies();
    return;
  }
  
  // Initial Greeting simulation
  showTypingIndicator();
  
  setTimeout(() => {
    hideTypingIndicator();
    
    // Greeting response tailored directly using student quiz answers
    const q1Obj = userProfile.answers[0]; // Interests Category
    const q3Obj = userProfile.answers[2]; // Environment
    
    let welcomeText = `Hello **${userProfile.name}**! I'm Pragya, your career guide. It's a pleasure to support you on your education path. 

Based on your quiz, you have strong interests in **${userProfile.topCategory}** with an analytical approach to solving problems. You'd thrive in a **${userProfile.env}** atmosphere.

To support your career aims, I highly recommend adopting the **${userProfile.recommendedStream}** stream. 

Here are some excellent options to explore:
* **Careers:** Product design, engineering, data analytics or humanities depending on your goals.
* **Colleges:** You should research colleges like IITs, NID, or DU depending on the final domain.
* **Scholarships:** You might be eligible for competitive funding like the Central Sector Scheme or INSPIRE scholarships.

Let me know: what subjects do you enjoy studying the most? Or would you like me to guide you on selecting colleges or matching scholarships?`;
    
    appendMessage("mentor", welcomeText);
    renderQuickReplies();
  }, fastInit ? 100 : 1500);
}

// Message Rendering
function appendMessage(sender, text, immediate = false) {
  const thread = document.getElementById("chat-thread");
  
  const msgWrapper = document.createElement("div");
  msgWrapper.className = `bubble ${sender === "user" ? "bubble-user" : "bubble-mentor"}`;
  
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  if (sender === "user" || immediate) {
    msgWrapper.innerHTML = `
      <div>${formatMarkdown(text)}</div>
      <span class="bubble-time">${time}</span>
    `;
    thread.appendChild(msgWrapper);
    thread.scrollTop = thread.scrollHeight;
  } else {
    // Typewriter effect for Pragya's dynamic responses
    msgWrapper.innerHTML = `
      <div class="typewriter-content"></div>
      <span class="bubble-time">${time}</span>
    `;
    thread.appendChild(msgWrapper);
    thread.scrollTop = thread.scrollHeight;
    
    const container = msgWrapper.querySelector(".typewriter-content");
    typewriteText(container, text, () => {
      thread.scrollTop = thread.scrollHeight;
      // Save history to localstorage
      saveChatHistory();
    });
  }
  
  if (!immediate) {
    saveChatHistory();
  }
}

// Simple Markdown Formatter for Dialogues
function formatMarkdown(text) {
  // Convert Bold
  let formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  // Convert Bullet points
  formatted = formatted.replace(/^\*\s(.*)$/gm, '• $1<br>');
  // Convert newlines to breaks
  formatted = formatted.replace(/\n/g, '<br>');
  return formatted;
}

// Natural typewriter simulator
function typewriteText(element, text, callback) {
  let index = 0;
  isTyping = true;
  
  // We type chunk by chunk or word by word to keep it responsive and natural
  const words = text.split(" ");
  
  function typeWord() {
    if (index < words.length) {
      const space = index > 0 ? " " : "";
      element.innerHTML = formatMarkdown(words.slice(0, index + 1).join(" "));
      index++;
      
      const delay = Math.random() * 50 + 30; // Random speed simulation
      setTimeout(typeWord, delay);
    } else {
      isTyping = false;
      if (callback) callback();
    }
  }
  
  typeWord();
}

function showTypingIndicator() {
  const thread = document.getElementById("chat-thread");
  const indicator = document.createElement("div");
  indicator.id = "typing-indicator";
  indicator.className = "typing-indicator";
  indicator.innerHTML = `
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
  `;
  thread.appendChild(indicator);
  thread.scrollTop = thread.scrollHeight;
}

function hideTypingIndicator() {
  const indicator = document.getElementById("typing-indicator");
  if (indicator) indicator.remove();
}

// Quick Replies Engine
function renderQuickReplies() {
  const container = document.getElementById("quick-replies");
  container.innerHTML = "";
  
  const stream = userProfile.recommendedStream;
  let replies = [];
  
  if (stream.includes("PCM")) {
    replies = [
      "Tell me about AI Career Tracks",
      "Which colleges accept BITSAT?",
      "Suggest Science Scholarships"
    ];
  } else if (stream.includes("PCB")) {
    replies = [
      "Careers in Biotechnology",
      "How to prepare for NEET?",
      "PCB Scholarships available"
    ];
  } else if (stream.includes("Commerce")) {
    replies = [
      "How to become a Chartered Accountant?",
      "Explain Career path of corporate finance",
      "List DU commerce colleges"
    ];
  } else {
    replies = [
      "What are career tracks in UI/UX Design?",
      "Explain DU liberal arts admission",
      "General Scholarships list"
    ];
  }
  
  replies.push("I feel stressed about exams");
  
  replies.forEach(reply => {
    const chip = document.createElement("button");
    chip.className = "quick-reply-btn";
    chip.innerText = reply;
    chip.onclick = () => {
      if (isTyping) return;
      appendMessage("user", reply);
      triggerMentorAI(reply);
    };
    container.appendChild(chip);
  });
}

// Send Chat Message Handling
function handleChatEnter(event) {
  if (event.key === "Enter") {
    sendUserMessage();
  }
}

function sendUserMessage() {
  if (isTyping) return;
  const input = document.getElementById("chat-input");
  const text = input.value.trim();
  
  if (text) {
    appendMessage("user", text);
    input.value = "";
    triggerMentorAI(text);
  }
}

// AI Dialogue Counselor Response Generator (The empathetic core)
function triggerMentorAI(userText) {
  showTypingIndicator();
  
  const lowerText = userText.toLowerCase();
  let selectedResponse = "";
  let matchedKeyword = false;
  
  // 1. Scan for specific keyword matches
  const topics = MENTOR_RESPONSES.keyTopics;
  for (const topicKey in topics) {
    const topic = topics[topicKey];
    if (topic.keywords.some(keyword => lowerText.includes(keyword))) {
      selectedResponse = topic.response;
      matchedKeyword = true;
      break;
    }
  }
  
  // 2. Custom matching exceptions
  if (!matchedKeyword) {
    if (lowerText.includes("hello") || lowerText.includes("hi") || lowerText.includes("hey")) {
      selectedResponse = `Hello there! It is always nice speaking with you. What guidance or subject doubt can we address today?`;
    } else if (lowerText.includes("thank") || lowerText.includes("thanks")) {
      selectedResponse = `You are most welcome! Supporting students like you is exactly why I'm here. Let me know if you want to search other colleges or review scholarships next!`;
    } else if (lowerText.includes("subject") || lowerText.includes("stream") || lowerText.includes("choose")) {
      selectedResponse = `Choosing a stream is a big step! Since your quiz matched with **${userProfile.recommendedStream}**, that's a strong baseline. 

If you prefer practical, analytical problem-solving, PCM/PCB is excellent. If you like design or writing, Arts works best. If managing organization and finance is exciting, go with Commerce.

Which specific subject do you currently find most engaging in school? Let's discuss that!`;
    } else {
      // 3. Fallback supportive responses matching the student profile
      const responseTemplates = [
        `That is a very thoughtful question. Based on your profile showing strength in **${userProfile.topStyle}** thinking, let's explore this. 
        
Typically, students in the **${userProfile.recommendedStream}** stream succeed by selecting courses that focus on core logic and project building. 

Would you like me to recommend colleges that excel in this area or detail a specific career pathway?`,
        
        `I hear you, and it's perfectly fine to explore multiple angles. With your background of preferring **${userProfile.env}** workspaces, fields that combine technology with creative design would be an incredible fit.
        
To help you narrow this down, do you prefer working independently on structured plans, or do you enjoy active teamwork and discussions?`,
        
        `That makes sense! Education pathways aren't always straight lines. Let's look at the resources tab. 
        
We have listed a variety of Tier-1 colleges right in the **College Finder** tab next to us, as well as multiple government funding schemes in the **Scholarships** tab. 
        
What are your thoughts on those options? We can find the eligibility details for you.`
      ];
      
      const randIdx = Math.floor(Math.random() * responseTemplates.length);
      selectedResponse = responseTemplates[randIdx];
    }
  }
  
  // Delay calculation to simulate natural counseling thought
  const responseDelay = Math.max(1200, Math.min(3000, userText.length * 20));
  
  setTimeout(() => {
    hideTypingIndicator();
    appendMessage("mentor", selectedResponse);
  }, responseDelay);
}

function clearChat() {
  if (confirm("Are you sure you want to clear your chat history with Mentor Pragya? This will reset the conversation thread.")) {
    localStorage.removeItem("chat_history");
    initializeMentor(false);
  }
}

function saveChatHistory() {
  const bubbles = document.querySelectorAll(".chat-thread .bubble");
  const history = [];
  
  bubbles.forEach(bubble => {
    const isUser = bubble.classList.contains("bubble-user");
    // Extract text ignoring bubble-time
    const textDiv = bubble.querySelector("div");
    if (textDiv) {
      // Convert HTML formatting back to basic markdown styling for storage
      let text = textDiv.innerHTML
        .replace(/<strong>(.*?)<\/strong>/g, '**$1**')
        .replace(/• (.*?)<br>/g, '* $1\n')
        .replace(/<br>/g, '\n');
      history.push({
        sender: isUser ? "user" : "mentor",
        text: text
      });
    }
  });
  
  localStorage.setItem("chat_history", JSON.stringify(history));
}

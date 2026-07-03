// Student Guidance & AI Career Coach Database

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "How do you prefer to spend your free time or project work?",
    options: [
      { text: "Coding, exploring gadgets, or building spreadsheets", value: "tech", category: "Technology & Engineering" },
      { text: "Reading, writing stories/blogs, or debating issues", value: "humanities", category: "Humanities & Writing" },
      { text: "Conducting science experiments, gardening, or observing nature", value: "science", category: "Pure & Applied Sciences" },
      { text: "Analyzing pocket money, managing budgets, or planning events", value: "commerce", category: "Business & Finance" },
      { text: "Drawing, painting, designing graphics, or creating music", value: "arts", category: "Creative Arts & Design" }
    ]
  },
  {
    id: 2,
    question: "Which style of problem-solving feels most natural to you?",
    options: [
      { text: "Using logic, math, and code to find structured answers", value: "logical", category: "Analytical" },
      { text: "Thinking outside the box, brainstorming visual designs or concepts", value: "creative", category: "Creative" },
      { text: "Listening to people, understanding emotions, and helping them out", value: "social", category: "Empathetic" },
      { text: "Organizing resources, negotiating, and leading a team to a goal", value: "enterprising", category: "Leadership" }
    ]
  },
  {
    id: 3,
    question: "What kind of working environment sounds exciting to you?",
    options: [
      { text: "A modern workspace or tech hub with computer setups", value: "office_tech", category: "Corporate / Tech" },
      { text: "An artistic studio, stage, or collaborative design workshop", value: "studio", category: "Creative / Dynamic" },
      { text: "A laboratory, field research center, or hospital environment", value: "lab_medical", category: "Clinical / Research" },
      { text: "A boardroom, trading floor, or managing a dynamic business", value: "office_biz", category: "Corporate / Business" }
    ]
  },
  {
    id: 4,
    question: "Which of these subjects are you most comfortable with?",
    options: [
      { text: "Mathematics, Computer Science, or Physics", value: "pcm", category: "Math & Physical Sciences" },
      { text: "Biology, Biotechnology, or Chemistry", value: "pcb", category: "Life Sciences & Medicine" },
      { text: "Accountancy, Business Studies, or Economics", value: "commerce_sub", category: "Commerce & Economics" },
      { text: "Literature, History, Political Science, or Sociology", value: "arts_sub", category: "Liberal Arts & Humanities" }
    ]
  },
  {
    id: 5,
    question: "What is your main motivation for your future career?",
    options: [
      { text: "Creating innovative products, software, or systems", value: "innovation", category: "Innovation" },
      { text: "Making a direct positive impact on human health and society", value: "impact", category: "Service & Impact" },
      { text: "Building a high-growth business, wealth, and leading teams", value: "growth", category: "Growth & Leadership" },
      { text: "Expressing ideas through visual art, literature, or media", value: "expression", category: "Self-Expression" }
    ]
  }
];

const CAREER_TRACKS = [
  {
    id: "software_engineer",
    title: "Software Engineer / AI Architect",
    category: "Technology",
    description: "Design, develop, and maintain software systems, artificial intelligence algorithms, and cloud infrastructures to solve complex global problems.",
    subjectsNeeded: "Physics, Chemistry, Mathematics (PCM) + Computer Science in Class 11-12.",
    typicalPath: "Class 12 (PCM) -> B.Tech / B.E. in Computer Science or BCA/B.Sc IT -> Software Developer / AI specialist.",
    outlook: "High Growth. Extremely strong global demand in Artificial Intelligence, Cyber Security, and Cloud Computing.",
    keywords: ["tech", "logical", "office_tech", "pcm", "innovation"]
  },
  {
    id: "medical_practitioner",
    title: "Medical Specialist / Surgeon",
    category: "Medical & Healthcare",
    description: "Diagnose, treat, and counsel patients, perform surgeries, and work towards improving clinical health outcomes in hospitals and clinics.",
    subjectsNeeded: "Physics, Chemistry, Biology (PCB) in Class 11-12.",
    typicalPath: "Class 12 (PCB) -> Clear NEET Exam -> MBBS / BDS -> MD / MS specialization.",
    outlook: "Steady High Demand. Healthcare sector growth is resilient, with increasing opportunities in specialized surgery and digital medicine.",
    keywords: ["science", "social", "lab_medical", "pcb", "impact"]
  },
  {
    id: "data_scientist",
    title: "Data Analyst & Business Intelligence Expert",
    category: "Technology & Business",
    description: "Analyze large-scale structured and unstructured data to identify patterns, build statistical models, and assist businesses in decision-making.",
    subjectsNeeded: "Mathematics is essential. PCM or Commerce with Mathematics.",
    typicalPath: "Class 12 (Mathematics) -> B.Sc in Statistics/Math or B.Tech or B.Com (Analytics) -> Data Scientist / Business Analyst.",
    outlook: "Exponential Growth. Companies rely heavily on data metrics to drive growth, marketing, and operations.",
    keywords: ["tech", "logical", "office_biz", "pcm", "growth"]
  },
  {
    id: "product_designer",
    title: "UI/UX & Product Designer",
    category: "Creative Design",
    description: "Create user-centric interfaces, designs, and experiences for digital products like apps, websites, and interactive environments.",
    subjectsNeeded: "Any stream (Science, Commerce, or Arts) in Class 11-12. Design portfolio matters most.",
    typicalPath: "Class 12 -> Clear UCEED/NID exams -> B.Des (Bachelor of Design) or self-taught portfolio -> UI/UX Designer.",
    outlook: "Very Strong. Product-led growth requires intuitive and beautiful designs; high demand in consumer tech companies.",
    keywords: ["arts", "creative", "studio", "arts_sub", "expression"]
  },
  {
    id: "chartered_accountant",
    title: "Chartered Accountant (CA) & Financial Advisor",
    category: "Finance & Commerce",
    description: "Audit accounts, manage corporate taxation, design financial strategies, and counsel companies on regulatory compliance and mergers.",
    subjectsNeeded: "Commerce stream with Accountancy, Economics, and Business Studies. Mathematics is highly beneficial.",
    typicalPath: "Class 12 -> Register for ICAI CA Foundation -> Pass Intermediate -> Articleship (training) -> Final CA Exam.",
    outlook: "Highly Prestigious & Secure. Constant requirement in compliance, corporate audits, tax consulting, and financial planning.",
    keywords: ["commerce", "logical", "office_biz", "commerce_sub", "growth"]
  },
  {
    id: "biotechnologist",
    title: "Biotechnology & Genetic Research Scientist",
    category: "Pure & Applied Sciences",
    description: "Combine biological processes and technological engineering to create drugs, medical therapies, agriculture enhancers, and green biofuels.",
    subjectsNeeded: "Physics, Chemistry, Biology/Biotechnology (PCB) or PCMB in Class 11-12.",
    typicalPath: "Class 12 (PCB/PCMB) -> B.Tech / B.Sc in Biotechnology -> M.Tech / M.Sc -> Ph.D. / Research Associate.",
    outlook: "Rapidly Emerging. Massive investment in pharmaceuticals, vaccine research, gene therapy, and bio-agriculture.",
    keywords: ["science", "creative", "lab_medical", "pcb", "innovation"]
  },
  {
    id: "corporate_lawyer",
    title: "Corporate Legal Counsel / Advocate",
    category: "Law & Humanities",
    description: "Advise businesses on legal rights, obligations, transactions, mergers, acquisitions, intellectual property, and represent clients in courts.",
    subjectsNeeded: "Any stream in Class 11-12 (Humanities/Arts or Commerce preferred).",
    typicalPath: "Class 12 -> CLAT / LSAT Exam -> Integrated 5-year BA LLB / BBA LLB -> Register with Bar Council -> Legal Associate.",
    outlook: "Steady & Lucrative. Growing complexity of corporate regulations makes legal advisors indispensable to modern businesses.",
    keywords: ["humanities", "enterprising", "office_biz", "arts_sub", "growth"]
  },
  {
    id: "clinical_psychologist",
    title: "Clinical Psychologist & Mental Health Counselor",
    category: "Medical & Humanities",
    description: "Diagnose psychological disorders, conduct therapy sessions, counsel students or employees, and perform behavioral research.",
    subjectsNeeded: "Any stream in Class 11-12 (Psychology/Biology/Humanities is highly beneficial).",
    typicalPath: "Class 12 -> BA/B.Sc in Psychology -> MA/M.Sc in Clinical Psychology -> M.Phil in Clinical Psychology -> Registered Psychologist.",
    outlook: "High Growth. Increasing global awareness around mental health, corporate wellness, and student guidance support.",
    keywords: ["humanities", "social", "lab_medical", "arts_sub", "impact"]
  }
];

const SCHOLARSHIPS = [
  {
    id: 1,
    name: "Central Sector Scheme of Scholarship for College and University Students",
    provider: "Ministry of Education, Government of India",
    eligibility: "Class 12 graduates with >80th percentile in board exams, family income below ₹4.5 Lakhs/annum.",
    reward: "₹12,000 per year for Graduation; ₹20,000 per year for Post-Graduation.",
    category: "Merit-cum-Means",
    stream: "All Streams",
    link: "https://scholarships.gov.in"
  },
  {
    id: 2,
    name: "INSPIRE Scholarship (SHE - Scholarship for Higher Education)",
    provider: "Department of Science and Technology (DST), India",
    eligibility: "Students in top 1% of Class 12 board exams, pursuing Basic/Natural Sciences (B.Sc, Integrated M.Sc).",
    reward: "₹80,000 per annum (includes ₹20,000 mentorship grant).",
    category: "Merit Science",
    stream: "Science (PCM/PCB)",
    link: "https://online-inspire.gov.in"
  },
  {
    id: 3,
    name: "L'Oréal India For Young Women In Science Scholarship",
    provider: "L'Oréal India",
    eligibility: "Female students who passed Class 12 with minimum 85% in PCB/PCM, family income below ₹6 Lakhs/annum.",
    reward: "Up to ₹2,50,000 for undergraduate science studies.",
    category: "Women in Science",
    stream: "Science (PCM/PCB)",
    link: "https://www.foryoungwomeninscience.co.in"
  },
  {
    id: 4,
    name: "National Talent Search Examination (NTSE) Scholarship",
    provider: "NCERT, Government of India",
    eligibility: "Students studying in Class 10, passing the two-stage NTSE competitive exam.",
    reward: "₹1,250/month for Class 11-12; ₹2,000/month for Undergrad & Postgrad.",
    category: "Competitive Merit",
    stream: "Class 10 Students",
    link: "https://ncert.nic.in"
  },
  {
    id: 5,
    name: "Adobe India Women-in-Technology Scholarship",
    provider: "Adobe India",
    eligibility: "Female students enrolled in B.Tech/Dual-degree B.Tech-M.Tech (Computer Science/Design related).",
    reward: "Full tuition fees, internship opportunities, and mentoring support.",
    category: "Women in Tech",
    stream: "Technology / Engineering",
    link: "https://www.adobe.com"
  },
  {
    id: 6,
    name: "Aditya Birla Capital Scholarship Scheme",
    provider: "Aditya Birla Capital Foundation",
    eligibility: "Students from Class 9 to 12 and undergraduates, family income below ₹6 Lakhs, scoring >60% in previous class.",
    reward: "One-time grant up to ₹60,000 depending on course level.",
    category: "Need-based",
    stream: "All Streams",
    link: "https://www.adityabirlacapital.com"
  }
];

const COLLEGES = [
  {
    id: 1,
    name: "Indian Institutes of Technology (IITs)",
    stream: "Engineering & Technology",
    location: "Multiple Locations (Bombay, Delhi, Madras, Kharagpur, Kanpur, etc.)",
    exams: "JEE Main & JEE Advanced",
    fee: "₹2.2 Lakhs/annum (exemptions for lower incomes/sc-st)",
    rating: "⭐⭐⭐⭐⭐ (Tier 1)",
    programs: "B.Tech in Computer Science, Electrical, Mechanical, Aerospace, AI."
  },
  {
    id: 2,
    name: "All India Institute of Medical Sciences (AIIMS)",
    stream: "Medicine & Healthcare",
    location: "New Delhi and other major regional centers",
    exams: "NEET UG",
    fee: "₹1,628 total course fee (Highly subsidized)",
    rating: "⭐⭐⭐⭐⭐ (Tier 1)",
    programs: "MBBS, B.Sc Nursing, Bachelor of Optometry."
  },
  {
    id: 3,
    name: "National Institute of Design (NID)",
    stream: "Creative Design",
    location: "Ahmedabad, Bengaluru, Kurukshetra, Vijayawada",
    exams: "NID DAT (Design Aptitude Test)",
    fee: "₹3.5 Lakhs/annum",
    rating: "⭐⭐⭐⭐⭐ (Tier 1 Design)",
    programs: "B.Des in Graphic Design, Product Design, Interaction Design."
  },
  {
    id: 4,
    name: "Shri Ram College of Commerce (SRCC)",
    stream: "Commerce & Economics",
    location: "Delhi University, New Delhi",
    exams: "CUET (Common University Entrance Test)",
    fee: "₹30,000/annum",
    rating: "⭐⭐⭐⭐⭐ (Tier 1 Commerce)",
    programs: "B.Com (Hons), BA (Hons) Economics."
  },
  {
    id: 5,
    name: "National Law School of India University (NLSIU)",
    stream: "Law & Legal Studies",
    location: "Bengaluru, Karnataka",
    exams: "CLAT (Common Law Admission Test)",
    fee: "₹2.8 Lakhs/annum",
    rating: "⭐⭐⭐⭐⭐ (Tier 1 Law)",
    programs: "Integrated BA LLB (Hons), LLM."
  },
  {
    id: 6,
    name: "Birla Institute of Technology and Science (BITS)",
    stream: "Engineering & Sciences",
    location: "Pilani, Goa, Hyderabad",
    exams: "BITSAT",
    fee: "₹4.5 Lakhs/annum",
    rating: "⭐⭐⭐⭐⭐ (Tier 1 Private)",
    programs: "B.E. in Computer Science, Chemical, Electronics, M.Sc Economics."
  },
  {
    id: 7,
    name: "Lady Shri Ram College for Women (LSR)",
    stream: "Humanities & Liberal Arts",
    location: "Delhi University, New Delhi",
    exams: "CUET",
    fee: "₹25,000/annum",
    rating: "⭐⭐⭐⭐⭐ (Tier 1 Arts)",
    programs: "BA (Hons) Psychology, Sociology, Journalism, English."
  }
];

// Conversational rule engine databases for Pragya
const MENTOR_RESPONSES = {
  greetings: [
    "Hello! I am Pragya, your career mentor and guide. Let's make this journey easy and inspiring for you.",
    "Welcome! I am so happy to connect with you. I'm here to support you in figuring out what subjects, careers, or colleges align with your natural strengths."
  ],
  defaultAdvice: "I'm always here to listen. You can tell me about the subjects you love, your doubts about future exams, or ask me for college lists and scholarship matches.",
  keyTopics: {
    "pcm": {
      keywords: ["pcm", "engineering", "physics", "math", "iit", "computer science"],
      response: "Taking Physics, Chemistry, and Mathematics (PCM) opens doors to amazing technical and analytical careers. Apart from classic engineering (like CS or Electrical), you should look into fields like **Data Science, Cybersecurity, Robotics, and Aviation**. Top colleges include IITs, BITS, and NITs. How do you feel about coding or engineering projects? Let me know!"
    },
    "pcb": {
      keywords: ["pcb", "medical", "biology", "doctor", "neet", "chemistry", "biotech"],
      response: "Taking Physics, Chemistry, and Biology (PCB) is a noble and highly rewarding path. Beyond MBBS/Dentistry, there is an explosion of fields in **Biotechnology, Bioinformatics, Clinical Psychology, Genetics, and Veterinary Science**. You will need to prepare for NEET if clinical medicine is your dream, or look into B.Sc/B.Tech Biotech courses. What specific area of biology excites you most?"
    },
    "commerce": {
      keywords: ["commerce", "ca", "business", "accounts", "economics", "finance"],
      response: "Commerce is the backbone of the global economy! Selecting Commerce in 11th/12th prepares you for careers in **Finance, Investment Banking, Chartered Accountancy (CA), Corporate Law, and Product Management**. Scoring well and appearing for CUET opens options like SRCC, Shaheed Sukhdev, or top BBA degrees. Do you enjoy statistics, management, or economics?"
    },
    "arts": {
      keywords: ["arts", "humanities", "history", "design", "creative", "writing", "psychology", "law"],
      response: "Humanities & Arts are fields of deep insight, creativity, and human understanding. You can build careers in **UI/UX Design, Psychology, Corporate Law, Journalism, Civil Services (IAS/IPS), and Public Policy**. You can target exams like CLAT (for Law), UCEED (for Design), or CUET for premium liberal arts colleges like LSR or St. Stephen's. What is your favourite creative medium or topic?"
    },
    "scholarship": {
      keywords: ["scholarship", "schemes", "money", "fund", "free", "fees", "cost"],
      response: "I completely understand that financial support is crucial for higher studies! In India, schemes like the **Central Sector Scheme, INSPIRE (for basic science), and L'Oréal Young Women in Science** provide substantial support. Corporations like Adobe and Aditya Birla also run need-and-merit-based programs. You can review the 'Scholarships' tab right next to our chat to see the eligibility criteria for these! Which class or board are you in so I can recommend the exact one?"
    },
    "college": {
      keywords: ["college", "colleges", "admission", "rank", "iit", "srcc", "nid", "exam"],
      response: "Finding the right college is about matching your scores, budget, and learning style. For tech, target **IITs, BITS, and NITs**. For design, **NID and NIFT** are stellar. For commerce, **Delhi University (SRCC, LSR)** leads. For law, the **National Law Universities (NLUs)** are tier-1. You can search colleges in the 'Colleges' tab on your dashboard. Are you looking for Government or Private institutions?"
    },
    "stress": {
      keywords: ["stressed", "confused", "scared", "worried", "anxious", "marks", "fail", "exams", "pressure"],
      response: "Please take a deep breath. It is completely natural to feel anxious or overwhelmed about your future at this stage. Remember, your career is a marathon, not a sprint, and your grades in a single test do not define your worth or your potential. Let's break things down step-by-step. What is the main thing worrying you right now? We can solve it together."
    }
  }
};

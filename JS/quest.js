// BRAINQUEST - INTERACTIVE QUIZ SYSTEM

const app = document.getElementById("app");

let state = {
    page: "home",
    level: "",
    klass: "6",
    board: "State Board",
    group: "General/CS",
    subject: "",
    topic: "",
    questions: [],
    answers: [],
    index: 0,
    result: null
};

// SCHOOL SUBJECTS
const schoolSubjects = {
    "General/CS": [
        "English", "Tamil", "Maths", "Physics",
        "Chemistry", "Computer Science"
    ],
    "Bio-Maths": [
        "English", "Tamil", "Maths", "Physics",
        "Chemistry", "Biology"
    ],
    "Pure Science": [
        "English", "Tamil", "Physics", "Chemistry",
        "Botany", "Zoology"
    ],
    "Arts/Commerce": [
        "English", "Tamil", "Economics",
        "Accountancy", "Computer Applications"
    ]
};

// COLLEGE SUBJECTS AND TOPICS
const collegeSubjects = {
    "C++": [
        "Basics", "Variables", "Operators", "Conditions",
        "Loops", "Arrays", "Functions", "Pointers",
        "Iterators", "OOP", "Classes", "Objects",
        "Constructors", "Destructors", "Inheritance",
        "Polymorphism"
    ],

    "Frontend": [
        "HTML", "CSS", "JavaScript", "React", "Node.js",
        "DOM", "Events", "Flexbox", "Grid", "Hooks"
    ],

    "English": [
        "Grammar", "Tenses", "Vocabulary",
        "Business English", "Communication",
        "Email Writing", "Presentation Skills",
        "Public Speaking"
    ],

    "Physics": [
        "Basic Physics", "Electricity", "Semiconductors",
        "Digital Systems", "Logic Gates", "Boolean Algebra"
    ],

    "Maths": [
        "Algebra", "Matrices", "Determinants",
        "Vector Spaces", "Basis and Dimension",
        "Calculus", "Probability"
    ]
};

// SCHOOL TOPICS
const schoolTopics = {
    "English": [
        "Grammar and Parts of Speech",
        "Reading Comprehension",
        "Vocabulary",
        "Writing Skills"
    ],
    "Tamil": [
        "இலக்கணம்",
        "சொல்லகராதி",
        "உரைநடை",
        "செய்யுள்"
    ],
    "Maths": [
        "Numbers and Algebra",
        "Geometry",
        "Mensuration",
        "Statistics"
    ],
    "Physics": [
        "Motion and Force",
        "Light and Optics",
        "Heat",
        "Electricity"
    ],
    "Chemistry": [
        "Matter and Atoms",
        "Elements and Compounds",
        "Chemical Reactions",
        "Acids and Bases"
    ],
    "Computer Science": [
        "Computer Fundamentals",
        "Algorithms",
        "Programming Basics",
        "Internet and Networks"
    ],
    "Biology": [
        "Cell Biology",
        "Human Body Systems",
        "Genetics",
        "Ecology"
    ],
    "Botany": [
        "Plant Tissues",
        "Photosynthesis",
        "Plant Reproduction",
        "Plant Classification"
    ],
    "Zoology": [
        "Animal Diversity",
        "Human Physiology",
        "Evolution",
        "Ecology"
    ],
    "Economics": [
        "Basic Economic Concepts",
        "Demand and Supply",
        "National Income",
        "Markets"
    ],
    "Accountancy": [
        "Accounting Principles",
        "Journal and Ledger",
        "Trial Balance",
        "Financial Statements"
    ],
    "Computer Applications": [
        "Computer Fundamentals",
        "Office Applications",
        "Internet",
        "Programming Concepts"
    ]
};

// QUESTION BANK
// Format: question, four options, correct answer index

const collegeQuestions = {
    "C++": {
        "Basics": [
            "Which function is the entry point of a C++ program?",
            ["start()", "main()", "run()", "begin()"], 1
        ],
        "Variables": [
            "Which is a valid integer declaration?",
            ["int count;", "count int;", "integer count;", "var count;"], 0
        ],
        "Operators": [
            "Which operator gives the remainder?",
            ["/", "%", "*", "//"], 1
        ],
        "Conditions": [
            "Which statement is used for decision making?",
            ["if", "include", "namespace", "return"], 0
        ],
        "Loops": [
            "Which loop checks its condition before execution?",
            ["do-while", "while", "Neither", "Both"], 1
        ],
        "Arrays": [
            "What is the first array index in C++?",
            ["1", "-1", "0", "Depends"], 2
        ],
        "Functions": [
            "What is a function parameter?",
            [
                "A value passed into a function",
                "A header file",
                "A loop condition",
                "An object file"
            ], 0
        ],
        "Pointers": [
            "What does a pointer store?",
            [
                "A character",
                "A memory address",
                "A class name",
                "A loop count"
            ], 1
        ],
        "Iterators": [
            "What do STL iterators help us do?",
            [
                "Traverse container elements",
                "Encrypt files",
                "Format memory",
                "Display images"
            ], 0
        ],
        "OOP": [
            "Which is an OOP concept?",
            ["Encapsulation", "Compilation", "Linking", "Tokenizing"], 0
        ],
        "Classes": [
            "A class is best described as:",
            [
                "A blueprint for objects",
                "A loop",
                "A primitive value",
                "A compiler"
            ], 0
        ],
        "Objects": [
            "An object is:",
            [
                "An instance of a class",
                "A header file",
                "A keyword",
                "A compiler"
            ], 0
        ],
        "Constructors": [
            "When is a constructor called?",
            [
                "When an object is created",
                "When a loop ends",
                "When a file closes",
                "At program exit only"
            ], 0
        ],
        "Destructors": [
            "Which symbol begins a destructor name?",
            ["!", "~", "#", "&"], 1
        ],
        "Inheritance": [
            "Inheritance allows a class to:",
            [
                "Derive features from another class",
                "Run without main",
                "Avoid all constructors",
                "Store only integers"
            ], 0
        ],
        "Polymorphism": [
            "Runtime polymorphism is commonly achieved using:",
            [
                "Virtual functions",
                "Macros",
                "typedef",
                "Comments"
            ], 0
        ]
    },

    "Frontend": {
        "HTML": [
            "Which element creates a hyperlink?",
            ["<link>", "<a>", "<href>", "<url>"], 1
        ],
        "CSS": [
            "Which property changes text color?",
            ["font-style", "color", "background-image", "text-align"], 1
        ],
        "JavaScript": [
            "Which keyword declares a reassignable block-scoped variable?",
            ["const", "let", "static", "fixed"], 1
        ],
        "React": [
            "What is a React component?",
            [
                "A reusable UI building block",
                "A database table",
                "A CSS selector",
                "A browser extension"
            ], 0
        ],
        "Node.js": [
            "Node.js is primarily:",
            [
                "A server-side JavaScript runtime",
                "A CSS framework",
                "A database",
                "An HTML tag"
            ], 0
        ],
        "DOM": [
            "DOM stands for:",
            [
                "Document Object Model",
                "Data Output Mode",
                "Digital Ordinance Method",
                "Document Oriented Memory"
            ], 0
        ],
        "Events": [
            "Which event fires when an element is clicked?",
            ["submit", "click", "loadcss", "hovered"], 1
        ],
        "Flexbox": [
            "Which CSS declaration enables Flexbox?",
            [
                "display: flex",
                "position: flex",
                "flex: display",
                "layout: row"
            ], 0
        ],
        "Grid": [
            "Which property defines grid columns?",
            [
                "grid-template-columns",
                "column-count",
                "grid-column-name",
                "template-rows"
            ], 0
        ],
        "Hooks": [
            "Which React hook stores component state?",
            ["useEffect", "useState", "useRef", "useMemo"], 1
        ]
    },

    "English": {
        "Grammar": [
            "Which part of speech names a person, place or thing?",
            ["Verb", "Noun", "Adverb", "Preposition"], 1
        ],
        "Tenses": [
            "She ___ finished her homework.",
            ["has", "have", "had", "is"], 0
        ],
        "Vocabulary": [
            "A synonym for 'brief' is:",
            ["Lengthy", "Concise", "Unclear", "Distant"], 1
        ],
        "Business English": [
            "Which is a professional email opening?",
            [
                "Hey dude",
                "Dear Ms. Rao",
                "Yo!",
                "What's up?"
            ], 1
        ],
        "Communication": [
            "Active listening means:",
            [
                "Interrupting often",
                "Listening carefully and responding",
                "Ignoring feedback",
                "Speaking louder"
            ], 1
        ],
        "Email Writing": [
            "A good email subject should be:",
            [
                "Blank",
                "Clear and specific",
                "Very long",
                "Only emojis"
            ], 1
        ],
        "Presentation Skills": [
            "A good presentation slide should:",
            [
                "Contain a whole essay",
                "Focus on key points",
                "Use tiny text",
                "Avoid headings"
            ], 1
        ],
        "Public Speaking": [
            "Eye contact helps improve:",
            [
                "Audience engagement",
                "Confusion",
                "Distraction",
                "Noise"
            ], 0
        ]
    },

    "Physics": {
        "Basic Physics": [
            "The SI unit of energy is:",
            ["Newton", "Joule", "Ampere", "Tesla"], 1
        ],
        "Electricity": [
            "Ohm's law is:",
            ["V = IR", "P = mV", "F = ma", "E = mc"], 0
        ],
        "Semiconductors": [
            "A common semiconductor material is:",
            ["Copper", "Silicon", "Rubber", "Wood"], 1
        ],
        "Digital Systems": [
            "Digital systems commonly use:",
            [
                "Continuous values only",
                "Binary values",
                "Roman numerals",
                "Sound waves only"
            ], 1
        ],
        "Logic Gates": [
            "Which gate outputs 1 only when all inputs are 1?",
            ["OR", "AND", "NOT", "XOR"], 1
        ],
        "Boolean Algebra": [
            "In Boolean algebra, A AND 1 equals:",
            ["0", "1", "A", "NOT A"], 2
        ]
    },

    "Maths": {
        "Algebra": [
            "Solve 2x = 10.",
            ["2", "5", "8", "10"], 1
        ],
        "Matrices": [
            "A matrix with equal rows and columns is:",
            ["Rectangular", "Square", "Zero only", "Diagonal only"], 1
        ],
        "Determinants": [
            "Determinants are defined for:",
            [
                "Square matrices",
                "Every vector",
                "Only row matrices",
                "All rectangular matrices"
            ], 0
        ],
        "Vector Spaces": [
            "A vector space must be closed under:",
            [
                "Vector addition and scalar multiplication",
                "Division by zero",
                "Sorting",
                "String concatenation"
            ], 0
        ],
        "Basis and Dimension": [
            "A basis is:",
            [
                "A linearly independent spanning set",
                "A dependent list only",
                "A single matrix entry",
                "A random set"
            ], 0
        ],
        "Calculus": [
            "The derivative of x² is:",
            ["x", "2x", "x³", "2"], 1
        ],
        "Probability": [
            "The probability of a certain event is:",
            ["0", "0.5", "1", "-1"], 2
        ]
    }
};

// SCHOOL QUESTION BANK
const schoolQuestions = {
    "English": [
        ["Which word is a noun?",
            ["quickly", "teacher", "beautiful", "run"], 1],
        ["Choose the correct plural of child.",
            ["childs", "childes", "children", "childrens"], 2],
        ["Reading a passage to understand its meaning is called:",
            ["dictation", "comprehension", "punctuation", "translation"], 1]
    ],

    "Tamil": [
        ["தமிழில் உயிரெழுத்துகள் எத்தனை?",
            ["10", "12", "18", "20"], 1],
        ["'மரம்' என்பது எந்தச் சொல் வகை?",
            ["பெயர்ச்சொல்", "வினைச்சொல்", "இடைச்சொல்", "உரிச்சொல்"], 0]
    ],

    "Maths": [
        ["What is 12 × 8?",
            ["86", "92", "96", "108"], 2],
        ["The sum of angles in a triangle is:",
            ["90°", "180°", "270°", "360°"], 1],
        ["If x + 5 = 12, find x.",
            ["5", "6", "7", "8"], 2]
    ],

    "Physics": [
        ["The SI unit of force is:",
            ["Joule", "Watt", "Newton", "Pascal"], 2],
        ["Which instrument measures electric current?",
            ["Voltmeter", "Ammeter", "Barometer", "Thermometer"], 1],
        ["Light travels fastest in:",
            ["Water", "Glass", "Vacuum", "Oil"], 2]
    ],

    "Chemistry": [
        ["The chemical symbol for oxygen is:",
            ["Ox", "O", "Og", "Oy"], 1],
        ["A solution with pH 3 is:",
            ["Acidic", "Neutral", "Basic", "Metallic"], 0],
        ["The formula of water is:",
            ["CO2", "H2O", "O2", "NaCl"], 1]
    ],

    "Computer Science": [
        ["Which part is called the brain of a computer?",
            ["Monitor", "CPU", "Keyboard", "Mouse"], 1],
        ["Which is an input device?",
            ["Printer", "Speaker", "Keyboard", "Monitor"], 2],
        ["HTML is used to:",
            ["Style pages", "Structure web pages",
             "Store databases", "Compile C++"], 1]
    ],

    "Biology": [
        ["The basic unit of life is:",
            ["Tissue", "Organ", "Cell", "Organism"], 2],
        ["Which organ pumps blood?",
            ["Lungs", "Heart", "Kidney", "Liver"], 1],
        ["Plants prepare food by:",
            ["Respiration", "Digestion",
             "Photosynthesis", "Fermentation"], 2]
    ],

    "Botany": [
        ["Photosynthesis mainly occurs in:",
            ["Root", "Chloroplast", "Flower", "Stem bark"], 1],
        ["Water is mainly absorbed by:",
            ["Leaves", "Root hairs", "Flowers", "Fruits"], 1]
    ],

    "Zoology": [
        ["Which organ is responsible for breathing?",
            ["Heart", "Lungs", "Kidney", "Stomach"], 1],
        ["Animals with a backbone are called:",
            ["Invertebrates", "Vertebrates", "Molluscs", "Insects"], 1]
    ],

    "Economics": [
        ["When price rises, demand usually:",
            ["Rises", "Falls", "Stays infinite", "Always becomes zero"], 1],
        ["The study of the economy as a whole is:",
            ["Microeconomics", "Macroeconomics",
             "Accounting", "Marketing"], 1]
    ],

    "Accountancy": [
        ["The accounting equation is:",
            [
                "Assets = Liabilities + Capital",
                "Assets = Sales - Costs",
                "Capital = Assets + Liabilities",
                "Profit = Assets + Cash"
            ], 0],
        ["A book of original entry is:",
            ["Ledger", "Journal", "Balance Sheet", "Invoice"], 1]
    ],

    "Computer Applications": [
        ["Which application is used for spreadsheets?",
            [
                "Word processor",
                "Spreadsheet software",
                "Media player",
                "Paint"
            ], 1],
        ["A web browser is used to:",
            [
                "Browse websites",
                "Print money",
                "Compile hardware",
                "Charge a battery"
            ], 0]
    ]
};

// SUBJECT ICONS
const icons = {
    "C++": "💻",
    "Frontend": "🌐",
    "English": "📚",
    "Physics": "⚡",
    "Maths": "📐",
    "Tamil": "🪷",
    "Chemistry": "🧪",
    "Biology": "🧬",
    "Botany": "🌱",
    "Zoology": "🦋",
    "Economics": "📈",
    "Accountancy": "🧾",
    "Computer Science": "⌨️",
    "Computer Applications": "🖥️"
};

// LOCAL STORAGE
function getHistory() {
    return JSON.parse(localStorage.getItem("brainquestHistory") || "[]");
}

function saveHistory(result) {
    let history = getHistory();
    history.unshift(result);
    localStorage.setItem(
        "brainquestHistory",
        JSON.stringify(history.slice(0, 100))
    );
}

// NAVIGATION
function navigate(page) {
    state.page = page;
    render();
}

function render() {
    document.querySelectorAll("nav button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === state.page
        );
    });

    if (state.page === "home") homePage();
    else if (state.page === "setup") setupPage();
    else if (state.page === "subjects") subjectsPage();
    else if (state.page === "progress") progressPage();
    else if (state.page === "about") aboutPage();
    else if (state.page === "quiz") quizPage();
    else if (state.page === "result") resultPage();
}

// HOME PAGE
function homePage() {
    app.innerHTML = `
        <section class="hero">
            <div class="eyebrow">Interactive Learning Platform</div>

            <h1>
                Challenge Your Mind.
                <br>Grow Your Knowledge.
            </h1>

            <p>
                Choose your learning path, practise topic-wise MCQs
                and track your progress with BrainQuest.
            </p>

            <button class="btn" data-action="choose">
                Start Learning →
            </button>
        </section>

        <div class="section-head">
            <div>
                <h2>Choose Your Student Journey</h2>
                <p>Personalised practice for students.</p>
            </div>
        </div>

        <div class="grid">
            <article class="card clickable" data-action="school">
                <div class="emoji">🎒</div>
                <h3>School Student</h3>
                <p>
                    Classes 6–12, board and group-based subjects.
                </p>
                <span class="pill">Classes 6th–12th</span>
            </article>

            <article class="card clickable" data-action="college">
                <div class="emoji">🎓</div>
                <h3>College Student</h3>
                <p>
                    Practise C++, frontend, English, Physics and Maths.
                </p>
                <span class="pill">Topic-wise quizzes</span>
            </article>
        </div>
    `;
}

// SCHOOL SETUP
function setupPage() {
    app.innerHTML = `
        <button class="btn ghost back" data-action="home">
            ← Home
        </button>

        <h1>School Student Setup</h1>
        <p class="muted">
            Select your class, board and group.
        </p>

        <div class="card">
            <div class="form-row">

                <div class="field">
                    <label>Class</label>
                    <select id="classSelect">
                        ${Array.from({length: 7}, (_, i) =>
                            `<option value="${i + 6}">
                                ${i + 6}th
                            </option>`
                        ).join("")}
                    </select>
                </div>

                <div class="field">
                    <label>Board</label>
                    <select id="boardSelect">
                        <option>State Board</option>
                        <option>CBSE</option>
                        <option>ICSE</option>
                        <option>Other</option>
                    </select>
                </div>

                <div class="field">
                    <label>Group</label>
                    <select id="groupSelect">
                        ${Object.keys(schoolSubjects).map(group =>
                            `<option>${group}</option>`
                        ).join("")}
                    </select>
                </div>

            </div>

            <button class="btn" data-action="saveSetup">
                View My Subjects
            </button>
        </div>

        <div class="notice">
            School chapter names can differ between boards and
            academic years. Check your current textbook for exact
            syllabus coverage.
        </div>
    `;

    document.getElementById("classSelect").value = state.klass;
    document.getElementById("boardSelect").value = state.board;
    document.getElementById("groupSelect").value = state.group;
}

// SUBJECTS PAGE
function subjectsPage() {
    let subjects = state.level === "school"
        ? schoolSubjects[state.group]
        : Object.keys(collegeSubjects);

    app.innerHTML = `
        <button class="btn ghost back" data-action="back">
            ← Back
        </button>

        <h1>${state.level === "school"
            ? "School Subjects"
            : "College Subjects"}</h1>

        <p class="muted">
            Choose a subject to explore its topics.
        </p>

        <div class="grid">
            ${subjects.map(subject => `
                <article class="card clickable"
                    data-subject="${subject}">

                    <div class="emoji">
                        ${icons[subject] || "📘"}
                    </div>

                    <h3>${subject}</h3>

                    <p>
                        Explore topics and practise MCQ questions.
                    </p>

                    <span class="pill">Choose Subject →</span>
                </article>
            `).join("")}
        </div>
    `;
}

// TOPICS PAGE
function topicsPage(subject) {
    state.subject = subject;

    let topics = state.level === "school"
        ? schoolTopics[subject]
        : collegeSubjects[subject];

    app.innerHTML = `
        <button class="btn ghost back" data-action="subjects">
            ← Subjects
        </button>

        <h1>${subject}</h1>

        <p class="muted">
            Select a topic to begin your quiz.
        </p>

        <div class="grid">
            ${topics.map(topic => `
                <article class="card clickable"
                    data-topic="${topic}">

                    <span class="pill">Practice Topic</span>

                    <h3>${topic}</h3>

                    <p>
                        Attempt MCQs and track your score.
                    </p>

                    <button class="btn" type="button">
                        Start Quiz →
                    </button>

                </article>
            `).join("")}
        </div>
    `;
}

// GET QUESTIONS
function getQuestions(subject, topic) {
    if (state.level === "college") {
        const item = collegeQuestions[subject]?.[topic];

        if (item) {
            return [{
                question: item[0],
                options: item[1],
                answer: item[2]
            }];
        }
    }

    const bank = schoolQuestions[subject] || schoolQuestions.English;

    const seed = (
        Number(state.klass) + topic.length + subject.length
    ) % bank.length;

    const item = bank[seed];

    return [{
        question: item[0],
        options: item[1],
        answer: item[2]
    }];
}

// START QUIZ
function startQuiz(topic) {
    state.topic = topic;
    state.questions = getQuestions(state.subject, topic);
    state.answers = Array(state.questions.length).fill(null);
    state.index = 0;
    state.page = "quiz";

    quizPage();
}

// QUIZ PAGE
function quizPage() {
    const question = state.questions[state.index];
    const total = state.questions.length;

    app.innerHTML = `
        <div class="quiz-shell">

            <button class="btn ghost back" data-action="topics">
                ← Topics
            </button>

            <div class="quiz-top">
                <span>${state.subject} · ${state.topic}</span>
                <span>
                    Question ${state.index + 1} of ${total}
                </span>
            </div>

            <div class="progress-track">
                <div class="progress-fill"
                    style="width:${(state.index + 1) / total * 100}%">
                </div>
            </div>

            <div class="card">

                <span class="pill">Multiple Choice</span>

                <div class="question">
                    ${question.question}
                </div>

                <div>
                    ${question.options.map((option, index) => `
                        <button class="option ${
                            state.answers[state.index] === index
                                ? "selected" : ""
                        }" data-option="${index}">

                            <strong>
                                ${String.fromCharCode(65 + index)}.
                            </strong>

                            ${option}
                        </button>
                    `).join("")}
                </div>

                <div class="quiz-actions">

                    <button class="btn ghost"
                        data-action="previous"
                        ${state.index === 0 ? "disabled" : ""}>
                        ← Previous
                    </button>

                    <button class="btn" data-action="next">
                        ${state.index === total - 1
                            ? "Submit Quiz"
                            : "Next →"}
                    </button>

                </div>

            </div>
        </div>
    `;
}

// FINISH QUIZ
function finishQuiz() {
    let correct = 0;

    state.questions.forEach((question, index) => {
        if (state.answers[index] === question.answer) {
            correct++;
        }
    });

    const total = state.questions.length;

    state.result = {
        subject: state.subject,
        topic: state.topic,
        total,
        correct,
        incorrect: total - correct,
        percentage: Math.round((correct / total) * 100),
        answers: [...state.answers],
        questions: state.questions,
        date: new Date().toLocaleString(),
        level: state.level
    };

    saveHistory(state.result);

    state.page = "result";
    resultPage();
}

// RESULT PAGE
function resultPage() {
    const result = state.result;

    app.innerHTML = `
        <div class="quiz-shell">

            <div class="card" style="text-align:center">

                <span class="pill">Quiz Completed</span>

                <h1>Your Result</h1>

                <p class="muted">
                    ${result.subject} · ${result.topic}
                </p>

                <div class="stat-grid">

                    <div class="stat">
                        <strong>${result.total}</strong>
                        <span>Total Questions</span>
                    </div>

                    <div class="stat">
                        <strong class="correct">
                            ${result.correct}
                        </strong>
                        <span>Correct</span>
                    </div>

                    <div class="stat">
                        <strong class="incorrect">
                            ${result.incorrect}
                        </strong>
                        <span>Incorrect / Unanswered</span>
                    </div>

                    <div class="stat">
                        <strong>${result.percentage}%</strong>
                        <span>Percentage</span>
                    </div>

                </div>

                <h2>
                    ${result.percentage >= 80
                        ? "Excellent Work!"
                        : result.percentage >= 50
                        ? "Good Effort!"
                        : "Keep Practising!"}
                </h2>

                <p class="muted">
                    Your result has been saved.
                </p>

                <button class="btn" data-action="retake">
                    Retake Test
                </button>

                <button class="btn secondary"
                    data-action="topics">
                    Choose Another Topic
                </button>

                <button class="btn ghost"
                    data-action="progress">
                    View Progress
                </button>

            </div>

            <div class="card" style="margin-top:18px">

                <h2>Answer Review</h2>

                ${result.questions.map((q, i) => `
                    <div class="review-item">

                        <strong>
                            ${i + 1}. ${q.question}
                        </strong>

                        <p class="${
                            result.answers[i] === q.answer
                                ? "correct"
                                : "incorrect"
                        }">

                            ${
                                result.answers[i] === null
                                    ? "Not Answered"
                                    : "Your Answer: " +
                                      q.options[result.answers[i]]
                            }

                        </p>

                        <p class="correct">
                            Correct Answer:
                            ${q.options[q.answer]}
                        </p>

                    </div>
                `).join("")}

            </div>

        </div>
    `;
}

// PROGRESS DASHBOARD
function progressPage() {
    const history = getHistory();

    const attempts = history.reduce(
        (sum, item) => sum + item.total, 0
    );

    const correct = history.reduce(
        (sum, item) => sum + item.correct, 0
    );

    const accuracy = attempts
        ? Math.round(correct / attempts * 100)
        : 0;

    app.innerHTML = `
        <h1>Your Progress</h1>

        <p class="muted">
            Your quiz history is saved in this browser.
        </p>

        <div class="stat-grid">

            <div class="stat">
                <strong>${history.length}</strong>
                <span>Quiz Attempts</span>
            </div>

            <div class="stat">
                <strong>${attempts}</strong>
                <span>Total Questions</span>
            </div>

            <div class="stat">
                <strong>${correct}</strong>
                <span>Correct Answers</span>
            </div>

            <div class="stat">
                <strong>${accuracy}%</strong>
                <span>Overall Accuracy</span>
            </div>

        </div>

        <div class="section-head">
            <div>
                <h2>Quiz History</h2>
                <p>Most recent attempts first.</p>
            </div>

            ${history.length
                ? `<button class="btn ghost"
                    data-action="clearHistory">
                    Clear History
                   </button>`
                : ""}
        </div>

        ${
            history.length
            ? `<div class="grid">
                ${history.map(item => `
                    <article class="card">

                        <span class="pill">
                            ${item.level}
                        </span>

                        <h3>
                            ${item.subject} · ${item.topic}
                        </h3>

                        <p>
                            <strong>
                                ${item.correct}/${item.total}
                            </strong>
                            correct · ${item.percentage}%
                        </p>

                        <p class="small">
                            ${item.date}
                        </p>

                    </article>
                `).join("")}
            </div>`
            : `<div class="empty">
                No quizzes yet. Complete a quiz to see your progress.
               </div>`
        }
    `;
}

// ABOUT PAGE
function aboutPage() {
    app.innerHTML = `
        <section class="hero">

            <div class="eyebrow">About BrainQuest</div>

            <h1>Learning Made Interactive.</h1>

            <p>
                BrainQuest is an interactive quiz platform
                for school and college students.
                Practise MCQs, check your answers and
                track your learning progress.
            </p>

        </section>

        <div class="card" style="margin-top:20px">

            <h2>Our Technology</h2>

            <p>
                HTML, CSS and JavaScript are used to build
                this application. Quiz questions are stored
                using JavaScript arrays and objects.
            </p>

            <p>
                LocalStorage is used to save quiz history
                and progress directly in your browser.
            </p>

        </div>
    `;
}

// ALL BUTTON AND CARD EVENTS
app.addEventListener("click", function(event) {

    const subjectCard = event.target.closest("[data-subject]");

    if (subjectCard) {
        topicsPage(subjectCard.dataset.subject);
        return;
    }

    const topicCard = event.target.closest("[data-topic]");

    if (topicCard) {
        startQuiz(topicCard.dataset.topic);
        return;
    }

    const option = event.target.closest("[data-option]");

    if (option) {
        state.answers[state.index] = Number(option.dataset.option);
        quizPage();
        return;
    }

    const actionElement = event.target.closest("[data-action]");

    if (!actionElement) return;

    const action = actionElement.dataset.action;

    switch (action) {

        case "choose":
            document.querySelector(".section-head")
                ?.scrollIntoView({ behavior: "smooth" });
            break;

        case "school":
            state.level = "school";
            state.page = "setup";
            setupPage();
            break;

        case "college":
            state.level = "college";
            state.page = "subjects";
            subjectsPage();
            break;

        case "home":
            navigate("home");
            break;

        case "subjects":
            navigate("subjects");
            break;

        case "back":
            if (state.level === "school") {
                setupPage();
            } else {
                homePage();
            }
            break;

        case "saveSetup":
            state.klass = document.getElementById("classSelect").value;
            state.board = document.getElementById("boardSelect").value;
            state.group = document.getElementById("groupSelect").value;

            state.page = "subjects";
            subjectsPage();
            break;

        case "previous":
            state.index = Math.max(0, state.index - 1);
            quizPage();
            break;

        case "next":
            if (state.answers[state.index] === null) {
                alert("Please select an answer before continuing.");
                return;
            }

            if (state.index === state.questions.length - 1) {
                finishQuiz();
            } else {
                state.index++;
                quizPage();
            }
            break;

        case "topics":
            topicsPage(state.subject);
            break;

        case "retake":
            startQuiz(state.topic);
            break;

        case "progress":
            navigate("progress");
            break;

        case "clearHistory":
            if (confirm("Clear all saved quiz history?")) {
                localStorage.removeItem("brainquestHistory");
                progressPage();
            }
            break;
    }
});

// NAVIGATION MENU EVENTS
document.querySelectorAll("nav button").forEach(button => {
    button.addEventListener("click", () => {
        navigate(button.dataset.page);
    });
});

// INITIALIZE APPLICATION
render();
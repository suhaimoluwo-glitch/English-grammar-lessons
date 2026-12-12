const lessons = [
  {
    title: "Nouns",
    icon: "📘",
    description: "Learn words that name people, places, things, and ideas.",
    explanation: "A noun names a person, place, thing, or idea.",
    example: "The teacher put the book on the desk.",
    tips: ["People: teacher, friend", "Places: school, park", "Things: pencil, phone", "Ideas: courage, happiness"]
  },
  {
    title: "Verbs",
    icon: "⚡",
    description: "Learn action words and linking verbs.",
    explanation: "A verb tells what someone or something does or is.",
    example: "Maya runs every morning.",
    tips: ["Action verbs: run, jump, write", "Linking verbs: is, are, was, were"]
  },
  {
    title: "Adjectives",
    icon: "🎨",
    description: "Learn describing words.",
    explanation: "An adjective describes a noun or pronoun.",
    example: "The bright stars filled the sky.",
    tips: ["What kind? soft blanket", "Which one? that book", "How many? three apples"]
  },
  {
    title: "Adverbs",
    icon: "💨",
    description: "Describe how, when, or where actions happen.",
    explanation: "An adverb modifies a verb, adjective, or another adverb.",
    example: "He spoke quietly.",
    tips: ["How? quietly", "When? yesterday", "Where? outside", "How often? always"]
  },
  {
    title: "Pronouns",
    icon: "👥",
    description: "Replace nouns with words like he, she, and they.",
    explanation: "A pronoun takes the place of a noun.",
    example: "Mia has a dog. She walks it every day.",
    tips: ["Subject: I, you, he, she, we, they", "Object: me, him, her, us, them"]
  },
  {
    title: "Sentence Structure",
    icon: "🧩",
    description: "Build complete sentences.",
    explanation: "A complete sentence expresses a complete thought and usually has a subject and predicate.",
    example: "The student asked a question.",
    tips: ["A subject tells who or what.", "A predicate tells what the subject does or is.", "Avoid sentence fragments."]
  },
  {
    title: "Punctuation",
    icon: "✏️",
    description: "Learn periods, commas, and question marks.",
    explanation: "Punctuation helps readers understand sentences.",
    example: "I bought apples, oranges, and pears.",
    tips: ["Period (.) ends a statement.", "Question mark (?) ends a question.", "Comma (,) separates items.", "Apostrophe (') shows possession or contractions."]
  },
  {
    title: "Subject-Verb Agreement",
    icon: "🤝",
    description: "Make subjects and verbs agree.",
    explanation: "A singular subject usually takes a singular verb. A plural subject takes a plural verb.",
    example: "The dog barks. The dogs bark.",
    tips: ["She walks. They walk.", "The box of pencils is here.", "Use has with singular subjects and have with plural subjects."]
  }
];

const questions = [
  {
    question: "Which word is a noun in: The puppy chased the ball?",
    answers: ["Chased", "Puppy", "The", "Quickly"],
    correct: 1,
    explanation: "Puppy names an animal, so it is a noun."
  },
  {
    question: "Choose the verb: Lena paints beautiful pictures.",
    answers: ["Lena", "Beautiful", "Paints", "Pictures"],
    correct: 2,
    explanation: "Paints tells what Lena does."
  },
  {
    question: "Which sentence is correct?",
    answers: [
      "the cat is sleeping",
      "The cat is sleeping.",
      "The cat is sleeping?",
      "the Cat is sleeping."
    ],
    correct: 1,
    explanation: "A statement begins with a capital letter and ends with a period."
  },
  {
    question: "The students ___ ready.",
    answers: ["Is", "Am", "Are", "Be"],
    correct: 2,
    explanation: "Students is plural, so use are."
  },
  {
    question: "Which word is an adjective in: We saw a tiny bird?",
    answers: ["Saw", "We", "Tiny", "Bird"],
    correct: 2,
    explanation: "Tiny describes the noun bird."
  },
  {
    question: "Which pronoun replaces Mia and I?",
    answers: ["They", "We", "She", "Us"],
    correct: 1,
    explanation: "We is the subject pronoun for Mia and I."
  },
  {
    question: "What punctuation belongs at the end: Where is my pencil?",
    answers: [".", "?", "!", ","],
    correct: 1,
    explanation: "A direct question ends with a question mark."
  },
  {
    question: "Which word is an adverb: He spoke softly?",
    answers: ["He", "Spoke", "Softly", "None"],
    correct: 2,
    explanation: "Softly tells how he spoke."
  }
];

let completed = JSON.parse(localStorage.getItem("egl_completed") || "[]");
let quiz = [];
let currentQuestion = 0;
let score = 0;
let answered = false;

const lessonGrid = document.getElementById("lessonGrid");

function renderLessons() {
  lessonGrid.innerHTML = "";

  lessons.forEach((lesson, index) => {
    const card = document.createElement("div");
    card.className = "lesson";

    card.innerHTML = `
      <div style="font-size:30px">${lesson.icon}</div>
      <h3>${lesson.title}</h3>
      <p>${lesson.description}</p>
      <button onclick="openLesson(${index})">Open Lesson →</button>
    `;

    lessonGrid.appendChild(card);
  });
}

function openLesson(index) {
  const lesson = lessons[index];
  const detail = document.getElementById("lessonDetail");

  detail.classList.remove("hidden");

  detail.innerHTML = `
    <h2>${lesson.icon} ${lesson.title}</h2>
    <p>${lesson.explanation}</p>

    <h3>Example</h3>
    <p><b>${lesson.example}</b></p>

    <h3>Remember</h3>
    <ul>
      ${lesson.tips.map(tip => `<li>${tip}</li>`).join("")}
    </ul>

    <button class="button" onclick="completeLesson(${index})">
      ${completed.includes(index) ? "Completed ✓" : "Mark as Complete"}
    </button>

    <button class="secondary-button" onclick="closeLesson()">Close</button>
  `;

  detail.scrollIntoView({ behavior: "smooth" });
}

function closeLesson() {
  document.getElementById("lessonDetail").classList.add("hidden");
}

function completeLesson(index) {
  if (!completed.includes(index)) {
    completed.push(index);
    localStorage.setItem("egl_completed", JSON.stringify(completed));
  }

  updateProgress();
  openLesson(index);
}

function updateProgress() {
  const count = completed.length;
  const percent = Math.round(count / lessons.length * 100);

  document.getElementById("completed").textContent = count;
  document.getElementById("progressCount").textContent =
    `${count} of ${lessons.length} lessons completed`;

  document.getElementById("progressFill").style.width =
    percent + "%";

  document.getElementById("progressMessage").textContent =
    percent === 100
      ? "Amazing! You completed every lesson!"
      : count > 0
      ? "Great progress! Keep learning."
      : "Start a lesson to track your progress!";
}

function startQuiz() {
  quiz = [...questions]
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);

  currentQuestion = 0;
  score = 0;

  showQuestion();
}

function showQuestion() {
  answered = false;

  const q = quiz[currentQuestion];
  const box = document.getElementById("quizBox");

  box.innerHTML = `
    <p>Question ${currentQuestion + 1} of ${quiz.length}</p>
    <h3>${q.question}</h3>

    <div id="answers">
      ${q.answers.map((answer, index) => `
        <button class="answer" onclick="checkAnswer(${index})">
          ${String.fromCharCode(65 + index)}. ${answer}
        </button>
      `).join("")}
    </div>

    <p id="feedback"></p>

    <button id="nextButton" class="button" hidden onclick="nextQuestion()">
      ${currentQuestion === quiz.length - 1 ? "See Results" : "Next Question"}
    </button>
  `;
}

function checkAnswer(index) {
  if (answered) return;

  answered = true;

  const q = quiz[currentQuestion];
  const buttons = document.querySelectorAll(".answer");

  if (index === q.correct) {
    score++;
  }

  buttons.forEach((button, i) => {
    button.disabled = true;

    if (i === q.correct) {
      button.classList.add("correct");
    } else if (i === index) {
      button.classList.add("wrong");
    }
  });

  document.getElementById("feedback").textContent =
    (index === q.correct ? "Correct! " : "Not quite. ") + q.explanation;

  document.getElementById("nextButton").hidden = false;
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < quiz.length) {
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  const percentage = Math.round(score / quiz.length * 100);

  document.getElementById("quizBox").innerHTML = `
    <h2>Quiz Complete!</h2>
    <h3>You scored ${score} out of ${quiz.length}.</h3>
    <p>${percentage}% correct</p>
    <p>
      ${percentage >= 80
        ? "Excellent work!"
        : percentage >= 60
        ? "Good effort! Keep practicing."
        : "Keep studying. You can improve!"}
    </p>
    <button class="button" onclick="startQuiz()">Try Again</button>
  `;
}

function resetProgress() {
  if (confirm("Are you sure you want to reset your progress?")) {
    completed = [];
    localStorage.removeItem("egl_completed");
    updateProgress();
  }
}

renderLessons();
updateProgress();

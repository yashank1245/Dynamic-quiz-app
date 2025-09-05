let quizData = [];
let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");
const quizEl = document.getElementById("quiz");

// Fetch questions from API
async function fetchQuestions() {
  try {
    const response = await fetch("https://opentdb.com/api.php?amount=10&type=multiple");
    const data = await response.json();
    quizData = data.results.map(q => {
      // Combine correct and incorrect answers and shuffle
      const options = [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5);
      return {
        question: decodeHTML(q.question),
        options: options.map(decodeHTML),
        answer: decodeHTML(q.correct_answer)
      };
    });
    loadQuestion();
  } catch (err) {
    console.error("Error fetching questions:", err);
    questionEl.textContent = "Failed to load questions. Try again later.";
  }
}

// Decode HTML entities from API
function decodeHTML(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

function loadQuestion() {
  if (currentQuestion >= quizData.length) {
    showResult();
    return;
  }

  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  nextBtn.disabled = true;

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option");
    btn.onclick = () => checkAnswer(btn, option);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selectedBtn, answer) {
  const correct = quizData[currentQuestion].answer;
  const allOptions = document.querySelectorAll(".option");
  allOptions.forEach(btn => (btn.disabled = true));

  if (answer === correct) {
    selectedBtn.classList.add("correct");
    selectedBtn.innerHTML += " ✅";
    score++;
  } else {
    selectedBtn.classList.add("wrong");
    selectedBtn.innerHTML += " ❌";

    allOptions.forEach(btn => {
      if (btn.textContent === correct) {
        btn.classList.add("correct");
        btn.innerHTML += " ✅";
      }
    });
  }

  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  loadQuestion();
});

function showResult() {
  quizEl.classList.add("hidden");
  resultEl.classList.remove("hidden");
  resultEl.innerHTML = `<h2>Your Score: ${score} / ${quizData.length}</h2>`;
}

// Start quiz
fetchQuestions();

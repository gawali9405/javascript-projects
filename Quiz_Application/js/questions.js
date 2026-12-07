let questions = [];
let currentIndex = 0;
let userAnswers = [];
let time = 599;


let studentName = localStorage.getItem("studentName");

document.getElementById("user").innerText = studentName || "Student";

setInterval(() => {
  let hours = Math.floor(time / 3600);
  let minutes = Math.floor((time % 3600) / 60);
  let seconds = time % 60;

  document.getElementById("timer").innerText =
    `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  time--;
}, 1000);

// Fetch questions from API
async function fetchData() {
  let response = await fetch(
    "https://opentdb.com/api.php?amount=10&type=multiple",
  );

  response = await response.json();

  return response.results;
}

// Start quiz
async function startQuiz() {
  questions = await fetchData();
  showQuestion();
}

// Decode HTML special characters
function decodeHTML(value) {
  let textarea = document.createElement("textarea");
  textarea.innerHTML = value;
  return textarea.value;
}

// Display question and options
function showQuestion() {
  let question = questions[currentIndex];

  // Display question
  document.getElementById("question").innerText =
    `${currentIndex + 1}. ${decodeHTML(question.question)}`;

  // Combine four options
  let options = [...question.incorrect_answers, question.correct_answer];

  // Shuffle options
  options.sort(() => Math.random() - 0.5);

  // Display options
  document.getElementById("options").innerHTML = options
    .map((option) => {
      return `
        <label>
          <input
            type="radio"
            name="answer"
            value="${encodeURIComponent(option)}"
          >
          ${decodeHTML(option)}
        </label>
      `;
    })
    .join("");

  // Restore previously selected answer
  let selectedAnswer = userAnswers[currentIndex];

  if (selectedAnswer !== undefined) {
    document.querySelector(
      `input[value="${encodeURIComponent(selectedAnswer)}"]`,
    ).checked = true;
  }

  // Save selected answer
  document.querySelectorAll('input[name="answer"]').forEach((input) => {
    input.addEventListener("change", () => {
      userAnswers[currentIndex] = decodeURIComponent(input.value);
    });
  });

  // Previous button
  document.getElementById("prevBtn").disabled = currentIndex === 0;

  // Next / Submit button
  document.getElementById("nextBtn").innerText =
    currentIndex === questions.length - 1 ? "Submit" : "Next";

  updateProgress();
}

// Previous button event
document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    showQuestion();
  }
});

// Next / Submit button event
document.getElementById("nextBtn").addEventListener("click", () => {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    showQuestion();
  } else {
    let result = confirm("Are you sure you want to submit the quiz?");

    if (result) {
      let correctAnswers = 0;

      questions.forEach((question, index) => {
        if (userAnswers[index] === question.correct_answer) {
          correctAnswers++;
        }
      });

      let totalQuestions = questions.length;
      let wrongAnswers = totalQuestions - correctAnswers;
      let percentage = Math.round((correctAnswers / totalQuestions) * 100);

      let quizResult = {
        totalQuestions,
        correctAnswers,
        wrongAnswers,
        percentage,
        questions: questions.map((question, index) => ({
          question: question.question,
          selectedAnswer: userAnswers[index] || "",
          correctAnswer: question.correct_answer,
        })),
      };

      sessionStorage.setItem("quizResult", JSON.stringify(quizResult));
      window.location.href = "../pages/result.html";
    }
  }
});

function updateProgress() {
  let currentQuestion = currentIndex + 1;
  let totalQuestions = questions.length;

  let percentage = (currentQuestion / totalQuestions) * 100;

  document.getElementById("currentQuestion").innerText = currentQuestion;

  document.getElementById("totalQuestions").innerText = totalQuestions;
  document.getElementById("progressRange").value = percentage;
  document.getElementById("progressPercentage").innerText =
    `${Math.round(percentage)}% Complete`;
}



// Initialize quiz
startQuiz();

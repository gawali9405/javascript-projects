
function decodeHTML(value) {
  let textarea = document.createElement("textarea");
  textarea.innerHTML = value;
  return textarea.value;
}

function showMissingResult() {
  alert("No quiz result found!");
  window.location.href = "../index.html";
}

let result;

try {
  result = JSON.parse(sessionStorage.getItem("quizResult"));
} catch (error) {
  console.error("Unable to read quiz result from sessionStorage.", error);
}

if (!result || !Array.isArray(result.questions) || result.questions.length === 0) {
  showMissingResult();
} else {
  document.getElementById("user").textContent =
    localStorage.getItem("studentName") || "Student";

  let totalQuestions = result.questions.length;
  let correctAnswers = 0;
  let wrongAnswers = 0;
  let unansweredAnswers = 0;

  result.questions.forEach((item) => {
    if (!item.selectedAnswer) {
      unansweredAnswers++;
    } else if (item.selectedAnswer === item.correctAnswer) {
      correctAnswers++;
    } else {
      wrongAnswers++;
    }
  });

  let percentage = Math.round((correctAnswers / totalQuestions) * 100);

  document.getElementById("totalQuestions").textContent = totalQuestions;
  document.getElementById("correctAnswers").textContent = correctAnswers;
  document.getElementById("wrongAnswers").textContent = wrongAnswers;
  document.getElementById("score").textContent = `${percentage}%`;
  document.getElementById("scoreDetails").textContent =
    `(${correctAnswers} / ${totalQuestions})`;
  document.getElementById("unansweredAnswers").textContent =
    `${unansweredAnswers} unanswered`;

  let feedbackTitle = document.getElementById("feedbackTitle");
  let feedbackMessage = document.getElementById("feedbackMessage");

  if (percentage >= 80) {
    feedbackTitle.textContent = "⭐ Excellent Job!";
    feedbackMessage.textContent = "Outstanding performance! Keep it up.";
  } else if (percentage >= 50) {
    feedbackTitle.textContent = "⭐ Good Job!";
    feedbackMessage.textContent = "Good effort! Keep learning and improving.";
  } else {
    feedbackTitle.textContent = "⭐ Keep Practicing!";
    feedbackMessage.textContent = "Don't give up. Practice more and try again.";
  }

  let reviewQuestions = document.getElementById("reviewQuestions");
  reviewQuestions.innerHTML = "";

  result.questions.forEach((item, index) => {
    let isUnanswered = !item.selectedAnswer;
    let isCorrect = !isUnanswered && item.selectedAnswer === item.correctAnswer;

    let reviewItem = document.createElement("div");
    reviewItem.className = "review-item";

    let icon = document.createElement("i");
    icon.className = isCorrect
      ? "fa-solid fa-circle-check correct-icon"
      : isUnanswered
        ? "fa-solid fa-circle-minus unanswered-icon"
        : "fa-solid fa-circle-xmark wrong-icon";

    let question = document.createElement("p");
    question.textContent = `Q${index + 1}. ${decodeHTML(item.question)}`;

    let status = document.createElement("span");
    status.className = isCorrect
      ? "status correct-status"
      : isUnanswered
        ? "status unanswered-status"
        : "status wrong-status";
    status.textContent = isCorrect
      ? "Correct"
      : isUnanswered
        ? "Not Answered"
        : "Wrong";

    reviewItem.append(icon, question, status);

    let answerDetails = document.createElement("div");
    answerDetails.className = "answer-details";

    let selected = document.createElement("p");
    selected.textContent =
      `Your Answer: ${item.selectedAnswer
        ? decodeHTML(item.selectedAnswer)
        : "Not Answered"}`;

    let correct = document.createElement("p");
    correct.textContent = `Correct Answer: ${decodeHTML(item.correctAnswer)}`;

    answerDetails.append(selected, correct);

    let reviewContainer = document.createElement("div");
    reviewContainer.className = "review-container";
    reviewContainer.append(reviewItem, answerDetails);
    reviewQuestions.appendChild(reviewContainer);
  });

  document.getElementById("homeBtn").addEventListener("click", () => {
    sessionStorage.removeItem("quizResult");
    window.location.href = "../index.html";
  });

  document.getElementById("retryBtn").addEventListener("click", () => {
    sessionStorage.removeItem("quizResult");
    window.location.href = "./quiz.html";
  });
}

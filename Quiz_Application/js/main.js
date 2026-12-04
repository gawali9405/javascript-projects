const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // Get student details
  const studentId = document.getElementById("studentId").value;
  const studentName = document.getElementById("studentName").value;

  // Store student details
  localStorage.setItem("studentId", studentId);
  localStorage.setItem("studentName", studentName);

  studentForm.reset();

  window.location.href = "./pages/quiz.html";
});

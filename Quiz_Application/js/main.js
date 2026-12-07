document.querySelector("#studentForm").addEventListener("submit", (e) => {
    e.preventDefault();

    let studentId = document.querySelector("#studentId").value;
    let studentName = document.querySelector("#studentName").value;

    localStorage.setItem("studentId", studentId);
    localStorage.setItem("studentName", studentName);

    e.target.reset()

    window.location.href = "../quiz.html";
});
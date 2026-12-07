let questions = [];

async function fetchData() {
  let response = await fetch(
    "https://opentdb.com/api.php?amount=10&type=multiple",
  );
  response = await response.json();
  console.log(response);
  return response;
}

fetchData();

let time = 599;

setInterval(() => {
  let hours = Math.floor(time / 3600);
  let minutes = Math.floor((time % 3600) / 60);
  let seconds = time % 60;

  document.getElementById("timer").innerText =
    `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  time--;
}, 1000);

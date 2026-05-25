const buttons = document.querySelectorAll("button");
const result = document.getElementById("explanation");
const questionEl = document.getElementById("question");

const questions = [
  {
    question: "What is the full form of HTML?",
    options: [
      "Hyper Text Markup Language",
      "High Text Markup Language",
      "Hyper Tabular Markup Language",
      "None of these"
    ],
    correct: 0
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Netscape", "Bell Labs", "Sun Microsystems", "IBM"],
    correct: 0
  },
  {
  question: "Full Meaning of Css?",
  options: ["Cascading stylesheet", "Cascading sheet", "Cracking soft style", "Creaming stylesheet"],
  correct: 0
  },
];

let index = 0;

function loadQuestion() {
  const q = questions[index];

  questionEl.textContent = q.question;
  result.classList.add("hidden");

  buttons.forEach((btn, i) => {
    btn.textContent = q.options[i];
    btn.className = "options bg-blue-500";
  });
}

buttons.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    const correct = questions[index].correct;

    if (i === correct) {
      btn.classList.add("bg-green-600");
    } else {
      btn.classList.add("bg-red-600");
      result.classList.remove("hidden");
    }

    setTimeout(() => {
      index++;
      if (index < questions.length) {
        loadQuestion();
      } else {
        questionEl.textContent = "Quiz Completed!";
        document.querySelector("#score").style.display = "block";
      }
    }, 1200);
  });
});

loadQuestion();
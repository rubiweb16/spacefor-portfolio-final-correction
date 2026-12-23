const questions = [
  {
    question: "Which keyword creates a constant in JavaScript?",
    options: ["var", "let", "const", "fixed"],
    answer: "const"
  },
  {
    question: "Which method selects an element by ID?",
    options: ["getElementById()", "getById()", "selectId()", "findId()"],
    answer: "getElementById()"
  },
  {
    question: "Which method adds a click event?",
    options: ["addEvent()", "addEventListener()", "clickEvent()", "onClickAdd()"],
    answer: "addEventListener()"
  }
];

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const resultElement = document.getElementById("result");
const nextButton = document.getElementById("next");

let currentIndex = 0;
let score = 0;

function showQuestion() {
  const current = questions[currentIndex];

  questionElement.textContent = current.question;
  optionsElement.innerHTML = "";
  resultElement.textContent = "";
  nextButton.hidden = true;

  current.options.forEach(function (option) {
    const button = document.createElement("button");
    button.textContent = option;
    button.className = "option";

    button.addEventListener("click", function () {
      if (option === current.answer) {
        score++;
        resultElement.textContent = "Correct!";
      } else {
        resultElement.textContent = "Wrong!";
      }

      optionsElement.querySelectorAll("button").forEach(function (btn) {
        btn.disabled = true;
      });

      nextButton.hidden = false;
    });

    optionsElement.appendChild(button);
  });
}

nextButton.addEventListener("click", function () {
  currentIndex++;

  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    questionElement.textContent = "Quiz finished!";
    optionsElement.innerHTML = "";
    resultElement.textContent = `Your score: ${score}/${questions.length}`;
    nextButton.hidden = true;
  }
});

showQuestion();

const questions = [
  {
    question: "Which is largest animal in the world?",
    answer: [
      { text: "Blue Whale", Correct: true },
      { text: "African Elephant", Correct: false },
      { text: "Giraffe", Correct: false },
      { text: "Great White Shark", Correct: false }
    ]
  },
  {
    question: "What is the capital of Australia?",
    answer: [
      { text: "Sydney", Correct: false },
      { text: "Melbourne", Correct: false },
      { text: "Canberra", Correct: true },
      { text: "Brisbane", Correct: false }
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: [
      { text: "Earth", Correct: false },
      { text: "Mars", Correct: true },
      { text: "Jupiter", Correct: false },
      { text: "Venus", Correct: false }
    ]
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    answer: [
      { text: "Charles Dickens", Correct: false },
      { text: "William Shakespeare", Correct: true },
      { text: "Mark Twain", Correct: false },
      { text: "Jane Austen", Correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("ans-button");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answer.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if (answer.Correct) {
      button.dataset.correct = answer.Correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }

  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  resetState();
  questionElement.innerHTML = `🎉 Quiz Over! <br> You scored <b>${score}</b> out of <b>${questions.length}</b>!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
  nextButton.addEventListener("click", startQuiz, { once: true });
}

startQuiz();

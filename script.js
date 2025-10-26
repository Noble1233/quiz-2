const questions = [
  {
    question: "What is the capital of France?",
    options: ["Rome", "Madrid", "Paris", "Berlin"],
    answer: "Paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    answer: "Mars"
  },
  {
    question: "What is 5 + 7?",
    options: ["10", "12", "14", "11"],
    answer: "12"
  },
  {
    question: "Who wrote 'Macbeth'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "George Orwell"],
    answer: "William Shakespeare"
  },
  {
    question: "What gas do plants absorb?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    answer: "Carbon Dioxide"
  },
  {
    question: "Which continent is Egypt in?",
    options: ["Asia", "Europe", "Africa", "South America"],
    answer: "Africa"
  },
  {
    question: "What is H2O commonly known as?",
    options: ["Hydrogen", "Oxygen", "Water", "Salt"],
    answer: "Water"
  },
  {
    question: "What is the largest organ in the human body?",
    options: ["Liver", "Heart", "Skin", "Brain"],
    answer: "Skin"
  },
  {
    question: "How many sides does a hexagon have?",
    options: ["6", "5", "8", "7"],
    answer: "6"
  },
  {
    question: "Which subject studies past events?",
    options: ["Math", "History", "Biology", "Geography"],
    answer: "History"
  }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswers = [];

const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultContainer = document.getElementById("result");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionContainer.textContent = `${currentQuestion + 1}. ${q.question}`;
  optionsContainer.innerHTML = "";
  q.options.forEach(opt => {
    const label = document.createElement("label");
    label.innerHTML = `<input type="radio" name="option" value="${opt}"> ${opt}`;
    optionsContainer.appendChild(label);
  });
}

nextBtn.addEventListener("click", () => {
  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected) {
    alert("Please select an answer!");
    return;
  }
  selectedAnswers.push(selected.value);
  if (selected.value === questions[currentQuestion].answer) score++;
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  resultContainer.classList.remove("hidden");
  let resultHTML = `<h2>Your Score: ${score} / ${questions.length}</h2><h3>Correct Answers:</h3>`;
  questions.forEach((q, i) => {
    resultHTML += `<p><strong>${i + 1}. ${q.question}</strong><br>Correct Answer: ${q.answer}<br>Your Answer: ${selectedAnswers[i] || 'Not answered'}</p>`;
  });
  resultContainer.innerHTML = resultHTML;
}

loadQuestion();
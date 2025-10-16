const questions = [
  { question: 'What is the capital of France?', answers: ['Berlin', 'Madrid', 'Paris', 'Rome'], correct: 2 },
  { question: 'Which planet is known as the Red Planet?', answers: ['Earth', 'Mars', 'Jupiter', 'Saturn'], correct: 1 },
  { question: 'What is the largest ocean on Earth?', answers: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], correct: 3 },
  { question: "Who wrote 'Romeo and Juliet'?", answers: ['Shakespeare', 'Dickens', 'Hemingway', 'Austen'], correct: 0 },
  { question: 'Which language is used for styling web pages?', answers: ['HTML', 'JQuery', 'CSS', 'XML'], correct: 2 },
  { question: 'What does HTML stand for?', answers: ['Hyper Text Markup Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language', 'Hyper Tech Modern Language'], correct: 0 },
  { question: 'Which language runs in a web browser?', answers: ['Java', 'C', 'Python', 'JavaScript'], correct: 3 },
  { question: 'Which of these is a JavaScript framework?', answers: ['Django', 'Laravel', 'React', 'Flask'], correct: 2 },
  { question: 'What year was JavaScript created?', answers: ['1995', '2000', '1992', '1998'], correct: 0 },
  { question: 'What symbol is used for comments in JavaScript?', answers: ['//', '<!-- -->', '#', '/* */'], correct: 0 },
];

let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById('question');
const answerButtons = document.querySelectorAll('.answer-btn');
const nextButton = document.getElementById('next-btn');
const resultContainer = document.getElementById('result-container');
const restartButton = document.getElementById('restart-btn');
const scoreElement = document.getElementById('score');

function loadQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;
  
  answerButtons.forEach((button, index) => {
    button.textContent = currentQuestion.answers[index];
    button.disabled = false;
    button.style.backgroundColor = '#4caf50';
  });
  
  nextButton.disabled = true;
}

function handleAnswerClick(index) {
  const currentQuestion = questions[currentQuestionIndex];
  if (index === currentQuestion.correct) {
    score++;
  }

  answerButtons.forEach((button, i) => {
    button.disabled = true;
    button.style.backgroundColor = (i === currentQuestion.correct) ? '#4CAF50' : '#f44336';
  });

  nextButton.disabled = false;
}

function showResult() {
  document.getElementById('quiz-box').classList.add('hidden');
  resultContainer.classList.remove('hidden');
  scoreElement.textContent = `You scored ${score} out of ${questions.length}`;
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultContainer.classList.add('hidden');
  document.getElementById('quiz-box').classList.remove('hidden');
  loadQuestion();
}

answerButtons.forEach((button, index) => {
  button.addEventListener('click', () => handleAnswerClick(index));
});
nextButton.addEventListener('click', nextQuestion);
restartButton.addEventListener('click', restartQuiz);

loadQuestion();

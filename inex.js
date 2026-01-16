const questions = [
  {
    q: "HTML ka full form kya hai?",
    a: "Hyper Text Markup Language",
    b: "High Text Machine Language",
    c: "Hyper Tool Markup Language",
    d: "None",
    correct: "a"
  },
  {
    q: "CSS ka use kis liye hota hai?",
    a: "Logic ke liye",
    b: "Design ke liye",
    c: "Database ke liye",
    d: "Server ke liye",
    correct: "b"
  },
  {
    q: "JavaScript kis liye use hoti hai?",
    a: "Styling",
    b: "Structure",
    c: "Interactivity",
    d: "Database",
    correct: "c"
  }
];

let index = 0;

function loadQuestion() {
  document.getElementById("question").innerText = questions[index].q;

  const options = document.getElementsByClassName("option");
  options[0].innerText = questions[index].a;
  options[1].innerText = questions[index].b;
  options[2].innerText = questions[index].c;
  options[3].innerText = questions[index].d;

  document.getElementById("result").innerText = "";
}

function checkAnswer(answer) {
  if (answer === questions[index].correct) {
    document.getElementById("result").innerText = "✅ Correct Answer!";
  } else {
    document.getElementById("result").innerText = "❌ Wrong Answer!";
  }
}

function nextQuestion() {
  index++;
  if (index < questions.length) {
    loadQuestion();
  } else {
    document.getElementById("question").innerText = "🎉 Quiz Complete!";
    document.getElementById("result").innerText = "";
  }
}

loadQuestion();

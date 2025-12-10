const SurveyQuestions =[
   {
    question:"How often do you drink water?",
    options:["More than 6 glasses/day","3-5 glasses/day","less than 3 glasses/day","less than 2 glasses/day"],
    answer:"More than 6 glasses/day"
  },
   {
    question:"How often do you exercise?",
    options:["Everyday","2-3 times a week","4-5 times a week","Never"],
    answer:"Everyday"
  },
  {
    question:"How much sleep do you get per night?",
    options:["7-9 hours","5-6 hours","3-4 hours","less than 3 hours"],
    answer:"7-9 hours"
  },
  {
    question:"How much screen time do you have per day?",
    options:["7-9 hours","5-6 hours","3-4 hours","less than 3 hours"],
    answer:"less than 3 hours"
  },
  {
    question:"How often do you eat fruits or vegetables?",
    options:["Everyday","4-5 times a week","2-3 times a week","Never"],
    answer:"Everyday"
  }
];

let index = 0;
let score = 0;

function loadQuestionAndOptions() {
  let item = SurveyQuestions[index];

  document.getElementById('question').innerText = item.question;

  let optionsElement = document.getElementById('options');
  let optionsHTML = "";

  item.options.forEach((opt) => {
    optionsHTML += `
      <label class="option">
        <input type="radio" name="option" value="${opt}">
        <span>${opt}</span>
      </label>
      <br>
    `;
  });

  optionsElement.innerHTML = optionsHTML;

  // Add click event for checking answer
  document.querySelectorAll('input[name="option"]').forEach((input) => {
    input.addEventListener("change", checkAnswer);
  });
}

function checkAnswer(e) {
  let selectedValue = e.target.value;
  let correctAnswer = SurveyQuestions[index].answer;

  let labels = document.querySelectorAll(".option");

  labels.forEach((label) => {
    let input = label.querySelector("input");

    // Disable all options
    input.disabled = true;

    // Highlight correct answer
    if (input.value === correctAnswer) {
      label.style.backgroundColor = "lightgreen";
    }

    // Highlight wrong selection
    if (input.value === selectedValue && selectedValue !== correctAnswer) {
      label.style.backgroundColor = "lightcoral";
    }
  });

  // Add score
  if (selectedValue === correctAnswer) {
    score++;
  }
}

// ---------- NEXT BUTTON ----------
document.getElementById("nextBtn").addEventListener("click", () => {
  index++;

  if (index < SurveyQuestions.length) {
    loadQuestionAndOptions();
  } else {
    showResult();
  }
});

// ---------- RESULT ----------
function showResult() {
  document.getElementById("question").innerText = "Your Final Score";
  document.getElementById("options").innerHTML = `
    <h2>${score} / ${SurveyQuestions.length}</h2>
  `;
  document.getElementById("nextBtn").style.display = "none";
}

// Load first question
loadQuestionAndOptions();


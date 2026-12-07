
const rasmlar = document.querySelectorAll(".gallery-grid img");
const oyna = document.getElementById("oyna");
const kattaRasm = oyna.querySelector("img");

// Galereya rasmlarini kattalashtirish

rasmlar.forEach(function(rasm) {
  rasm.addEventListener("click", function() {
    kattaRasm.src = rasm.src;
    kattaRasm.alt = rasm.alt;
    oyna.classList.add("ochiq");
  });
});

// Katta rasmni yopish

oyna.addEventListener("click", function() {
  oyna.classList.remove("ochiq");
});

// Ro'yxatdan o'tish

const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const ism = form.querySelector('input[type="text"]').value.trim();
  const telefon = form.querySelector('input[type="tel"]').value.trim();
  const toifa = form.querySelector("select").value;

  if (ism === "" || telefon === "" || toifa === "") {
    message.textContent = "Barcha maydonlarni to'ldiring!";
    message.style.color = "red";
    return;
  }

  message.textContent = ism + ", ro'yxatdan muvaffaqiyatli o'tdingiz!";
  message.style.color = "green";

  form.reset();
});

const quizQuestions = [
  {
    question: "Svetoforning qizil chirog‘i nimani bildiradi?",
    answers: ["Harakatlanish mumkin", "To‘xtash kerak", "Tezlikni oshirish", "Burilish mumkin"],
    correct: 1
  },
  {
    question: "Piyodalar yo‘lakchasi nima uchun xizmat qiladi?",
    answers: ["Avtomobillar uchun", "Velosipedlar uchun", "Piyodalar uchun", "Avtobuslar uchun"],
    correct: 2
  },
  {
    question: "Haydovchi xavfsizlik kamarini taqishi kerakmi?",
    answers: ["Ha", "Yo‘q", "Faqat kechasi", "Faqat shaharda"],
    correct: 0
  },
  {
    question: "Yo‘l belgilariga nima uchun amal qilish kerak?",
    answers: ["Vaqtni tejash uchun", "Xavfsizlik uchun", "Tez yurish uchun", "Mashina to‘xtatish uchun"],
    correct: 1
  },
  {
    question: "Sariq svetofor chirog‘i nimani bildiradi?",
    answers: ["Harakatga tayyorlanish yoki to‘xtashga tayyorlanish", "Tezlikni oshirish", "To‘xtash shart emas", "Yo‘l bo‘sh"],
    correct: 0
  },
  {
    question: "Piyodalar o‘tish joyiga yaqinlashganda nima qilish kerak?",
    answers: ["Tezlikni oshirish", "Signal berish", "Tezlikni kamaytirib, piyodalarga yo‘l berishga tayyor turish", "To‘xtamasdan o‘tish"],
    correct: 2
  },
  {
    question: "Haydash vaqtida telefondan foydalanish mumkinmi?",
    answers: ["Ha, bemalol", "Yo‘q, qo‘lda ushlab foydalanish mumkin emas", "Faqat tez yurganda", "Faqat shaharda"],
    correct: 1
  },
  {
    question: "Tez yordam avtomobili maxsus chiroq va ovozli signal bilan kelayotgan bo‘lsa, nima qilish kerak?",
    answers: ["Yo‘l berish", "Tezlikni oshirish", "Orqasidan yurish", "Yo‘lni to‘sish"],
    correct: 0
  },
  {
    question: "Avtomobilni boshqarishdan oldin nima tekshiriladi?",
    answers: ["Faqat musiqa", "Faqat oynalar", "Avtomobilning texnik holati va xavfsizligi", "Faqat radio"],
    correct: 2
  },
  {
    question: "Haydovchi charchagan bo‘lsa nima qilishi kerak?",
    answers: ["Tezroq haydash", "Dam olish", "Musiqani baland qilish", "Tezlikni oshirish"],
    correct: 1
  }
];

const quizQuestion = document.getElementById("question");
const quizNumber = document.getElementById("question-number");
const quizAnswers = document.getElementById("answers");
const quizNext = document.getElementById("next-btn");
const quizResult = document.getElementById("result");

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

function showQuestion() {
  selectedAnswer = null;

  const q = quizQuestions[currentQuestion];

  quizNumber.textContent =
    "Savol " + (currentQuestion + 1) + " / " + quizQuestions.length;

  quizQuestion.textContent = q.question;
  quizAnswers.innerHTML = "";
  quizResult.textContent = "";

  quizNext.disabled = true;
  quizNext.textContent = "Keyingi savol";

  q.answers.forEach(function(answer, index) {
    const button = document.createElement("button");

    button.textContent = answer;
    button.className = "answer-btn";
    button.type = "button";

    button.onclick = function() {
      if (selectedAnswer !== null) return;

      selectedAnswer = index;

      document.querySelectorAll(".answer-btn").forEach(function(btn) {
        btn.disabled = true;
      });

      button.classList.add("selected");

      if (index === q.correct) {
        score++;
      }

      quizNext.disabled = false;
    };

    quizAnswers.appendChild(button);
  });
}

quizNext.onclick = function() {
  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else if (currentQuestion === quizQuestions.length - 1) {
    quizQuestion.textContent = "Test yakunlandi!";
    quizNumber.textContent = "Natijangiz";

    quizAnswers.innerHTML = "";
    quizResult.textContent =
      "Siz " + quizQuestions.length + " ta savoldan " +
      score + " tasiga to‘g‘ri javob berdingiz!";

    quizNext.textContent = "Qayta boshlash";
    currentQuestion++;
  } else {
    currentQuestion = 0;
    score = 0;
    showQuestion();
  }
};

showQuestion();

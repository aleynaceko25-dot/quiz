const questions = [
  {
    q: "Termodinamiğin 2. yasası neyi açıklar?",
    options: [
      "Enerji korunumu",
      "Entropi artışı",
      "Isı dengesi",
      "Basınç"
    ],
    answer: 1
  },
  {
    q: "Heisenberg belirsizlik ilkesi neyi ifade eder?",
    options: [
      "Enerji kaybı",
      "Konum ve momentumun aynı anda kesin bilinememesi",
      "Zaman genleşmesi",
      "Işık hızı"
    ],
    answer: 1
  }
  // 🔴 BURAYA 18 SORU DAHA EKLENECEK
];

let index = 0;
let correct = 0;
let wrong = 0;

function loadQuestion() {
  const q = questions[index];

  document.getElementById("options").innerHTML = q.options.map((opt, i) => `
    <label>
      <input type="radio" name="opt" value="${i}">
      ${opt}
    </label>
  `).join("");

  document.getElementById("question").innerText =
    (index + 1) + ". " + q.q;
}

function nextQuestion() {
  const selected = document.querySelector('input[name="opt"]:checked');

  if (!selected) {
    alert("Lütfen bir seçenek seç!");
    return;
  }

  if (Number(selected.value) === questions[index].answer) {
    correct++;
  } else {
    wrong++;
  }

  index++;

  if (index < questions.length) {
    loadQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  const score = correct * 5;

  document.querySelector(".box").innerHTML = `
    <h2>📊 Quiz Tamamlandı</h2>

    <table border="1" width="100%" style="text-align:center">
      <tr>
        <th>Doğru</th>
        <th>Yanlış</th>
        <th>Puan</th>
      </tr>
      <tr>
        <td>${correct}</td>
        <td>${wrong}</td>
        <td>${score}</td>
      </tr>
    </table>

    <br>
    <button onclick="location.reload()">🔁 Yeniden Başla</button>
  `;
}

loadQuestion();

q.options.forEach((opt,i)=>{
  div.innerHTML += `
    <label>
      <input type="radio" name="opt" value="${i}">
      <span>${opt}</span>
    </label>`;
});

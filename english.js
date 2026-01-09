let questions = [
 { q:"Had been done hangi tense?", options:["Past Perfect Passive","Present Perfect","Future","Simple Past"], answer:0 },
 { q:"Despite nasıl kullanılır?", options:["Clause","Noun/Gerund","Verb","Adverb"], answer:1 },
 { q:"Passive voice nedir?", options:["Etken","Edilgen","Zaman","Fiil"], answer:1 },
 { q:"If I had known hangi type?", options:["0","1","2","3"], answer:3 },
 { q:"Barely anlamı?", options:["Tamamen","Zorla","Neredeyse hiç","Hızlı"], answer:2 },
 { q:"Reported speech nedir?", options:["Doğrudan","Dolaylı","Soru","Olumsuz"], answer:1 },
 { q:"Would rather ne alır?", options:["to","bare infinitive","-ing","noun"], answer:1 },
 { q:"Modal verb değildir?", options:["Can","Must","Have","Should"], answer:2 },
 { q:"So that amacı?", options:["Zıtlık","Sebep","Amaç","Koşul"], answer:2 },
 { q:"No sooner...than yapısı?", options:["Zaman","Amaç","Koşul","Zıtlık"], answer:0 },
 { q:"Adjective clause ne belirtir?", options:["Fiil","Sıfat","Zarf","İsim"], answer:1 },
 { q:"Hardly ever anlamı?", options:["Sık","Bazen","Neredeyse hiç","Her zaman"], answer:2 },
 { q:"Used to ne ifade eder?", options:["Şimdi","Gelecek","Geçmiş alışkanlık","Şart"], answer:2 },
 { q:"Conjunction değildir?", options:["And","But","Because","Very"], answer:3 },
 { q:"Unless anlamı?", options:["Eğer","-medikçe","Rağmen","Çünkü"], answer:1 },
 { q:"Such a yapısı neyle?", options:["Noun","Verb","Adverb","Clause"], answer:0 },
 { q:"Either...or anlamı?", options:["Zıtlık","Seçenek","Amaç","Sebep"], answer:1 },
 { q:"Gerund nedir?", options:["İsim fiil","Zarf","Sıfat","Zaman"], answer:0 },
 { q:"Little did I know ne sağlar?", options:["Vurgu","Zaman","Koşul","Amaç"], answer:0 },
 { q:"By the time hangi zamanı tetikler?", options:["Present","Past Perfect","Future","Continuous"], answer:1 }
];

let index = 0;
let correct = 0;
let wrong = 0;

function loadQuestion(){
  const q = questions[index];
  document.getElementById("question").innerText = (index+1)+". "+q.q;

  const div = document.getElementById("options");
  div.innerHTML = "";

  q.options.forEach((opt,i)=>{
    div.innerHTML += `
      <label>
        <input type="radio" name="opt" value="${i}">
        <span>${opt}</span>
      </label>`;
  });
}

function nextQuestion(){
  const selected = document.querySelector('input[name="opt"]:checked');
  if(!selected){ alert("Lütfen bir seçenek seç!"); return; }

  if(Number(selected.value) === questions[index].answer){
    correct++;
  } else{
    wrong++;
  }

  index++;

  if(index < questions.length){
    loadQuestion();
  } else{
    showScore();
  }
}

function showScore(){
  const totalScore = correct * 5; // 1 soru = 5 puan

  document.querySelector(".box").innerHTML = `
    <h2>📊 Quiz Tamamlandı</h2>
    <p><strong>Doğru sayısı:</strong> ${correct}</p>
    <p><strong>Yanlış sayısı:</strong> ${wrong}</p>
    <p><strong>Puan:</strong> ${totalScore}</p>
    <br>
    <button onclick="location.reload()">🔁 Yeniden Başla</button>
  `;
}

loadQuestion();
let questions = [
 { q:"Rönesans nerede başlamıştır?", options:["Fransa","İtalya","İspanya","Almanya"], answer:1 },
 { q:"Mona Lisa'nın ressamı?", options:["Michelangelo","Da Vinci","Raphael","Donatello"], answer:1 },
 { q:"Guernica hangi akım?", options:["Sürrealizm","Kübizm","Realizm","Barok"], answer:1 },
 { q:"Barok sanatının özelliği?", options:["Durağanlık","Hareket","Sadelik","Minimal"], answer:1 },
 { q:"Gotik mimaride yaygın yapı?", options:["Kubbe","Uçan payanda","Düz çatı","Kolon"], answer:1 },
 { q:"Empresyonizm neyi esas alır?", options:["Işık","Figür","Geometri","Denge"], answer:0 },
 { q:"Sanatta perspektifi kim geliştirdi?", options:["Brunelleschi","Picasso","Rodin","Monet"], answer:0 },
 { q:"Heykelde kontrapost nedir?", options:["Denge","Ağırlık aktarımı","Simetri","Hareket"], answer:1 },
 { q:"Modern sanat hangi yüzyıl?", options:["18","19","20","21"], answer:1 },
 { q:"Soyut sanat neyi reddeder?", options:["Renk","Gerçekçi figür","Hareket","Işık"], answer:1 },
 { q:"Michelangelo'nun eseri?", options:["Davud","Çığlık","Guernica","Gece"], answer:0 },
 { q:"Dadaizm hangi tepkiyle doğdu?", options:["Din","Savaş","Bilim","Sanayi"], answer:1 },
 { q:"Fresk tekniği nerede yapılır?", options:["Tuval","Duvar","Ahşap","Cam"], answer:1 },
 { q:"Minimalizmin amacı?", options:["Detay","Sadelik","Gösteriş","Hareket"], answer:1 },
 { q:"Van Gogh'un akımı?", options:["Realizm","Empresyonizm","Post-Empresyonizm","Kübizm"], answer:2 },
 { q:"Rölyef nedir?", options:["Oyma","Kabartma","Döküm","Heykel"], answer:1 },
 { q:"İkonografi ne inceler?", options:["Renk","Sembol","Biçim","Teknik"], answer:1 },
 { q:"Kübizm neyi parçalar?", options:["Işık","Form","Renk","Zaman"], answer:1 },
 { q:"Çığlık tablosu kime ait?", options:["Munch","Monet","Picasso","Cezanne"], answer:0 },
 { q:"Klasik sanatın özelliği?", options:["Denge","Kaos","Soyut","Abartı"], answer:0 }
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
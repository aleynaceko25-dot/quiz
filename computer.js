let questions = [
 { q:"RAM geçici bellek midir?", options:["Evet","Hayır","Kısmen","Bilinmez"], answer:0 },
 { q:"CPU'nun temel görevi?", options:["Depolama","İşleme","Görüntü","Ağ"], answer:1 },
 { q:"Binary sistem kaç tabanlıdır?", options:["2","8","10","16"], answer:0 },
 { q:"HTML ne işe yarar?", options:["Tasarım","İskelet","Programlama","Veritabanı"], answer:1 },
 { q:"CSS'in görevi?", options:["Mantık","Tasarım","Veri","Derleme"], answer:1 },
 { q:"JavaScript türü?", options:["Derlenen","Yorumlanan","Makine","Assembly"], answer:1 },
 { q:"Algoritma nedir?", options:["Kod","Adım dizisi","Donanım","Dil"], answer:1 },
 { q:"OOP prensibi değildir?", options:["Kalıtım","Kapsülleme","Soyutlama","Derleme"], answer:3 },
 { q:"HTTP açılımı?", options:["HyperText Transfer Protocol","Host Transfer","Hybrid Tool","High Text"], answer:0 },
 { q:"Veritabanı örneği?", options:["HTML","MySQL","CSS","JS"], answer:1 },
 { q:"SSD avantajı?", options:["Yavaş","Sessiz","Hızlı","Isınır"], answer:2 },
 { q:"IP adresi ne sağlar?", options:["Kimlik","Hız","Alan","Güç"], answer:0 },
 { q:"Firewall ne yapar?", options:["Korur","Sil","Yazar","Derler"], answer:0 },
 { q:"Linux nedir?", options:["Dil","Tarayıcı","İşletim sistemi","Donanım"], answer:2 },
 { q:"Big-O neyi ölçer?", options:["Alan","Zaman karmaşıklığı","Hız","Güç"], answer:1 },
 { q:"API ne sağlar?", options:["Bağlantı","Depolama","Grafik","Derleme"], answer:0 },
 { q:"SQL türü?", options:["Sorgu","Tasarım","Donanım","Oyun"], answer:0 },
 { q:"Cache ne sağlar?", options:["Yavaşlık","Hız","Alan","Güvenlik"], answer:1 },
 { q:"Compiler ne yapar?", options:["Yorumlar","Derler","Sil","Yazar"], answer:1 },
 { q:"Boolean kaç değer alır?", options:["1","2","3","4"], answer:1 }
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
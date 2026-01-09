let questions = [
 { q: "Newton'un ikinci yasası hangisidir?", options:["F=ma","E=mc²","V=IR","pV=nRT"], answer:0 },
 { q: "Termodinamiğin 2. yasası neyi ifade eder?", options:["Enerji korunumu","Entropi artışı","Isı dengesi","Kütle korunumu"], answer:1 },
 { q: "DNA'nın çift sarmal yapısını kim bulmuştur?", options:["Darwin","Watson-Crick","Mendel","Franklin"], answer:1 },
 { q: "Planck sabiti hangi alanda kullanılır?", options:["Klasik fizik","Kuantum mekaniği","Termodinamik","Optik"], answer:1 },
 { q: "Mitokondrinin temel görevi nedir?", options:["Protein sentezi","Enerji üretimi","Hücre bölünmesi","Fotosentez"], answer:1 },
 { q: "SI birim sisteminde kuvvet birimi nedir?", options:["Joule","Newton","Watt","Pascal"], answer:1 },
 { q: "Elektromanyetik dalgaların boşluktaki hızı nedir?", options:["3x10⁶","3x10⁸","1.5x10⁸","9.8"], answer:1 },
 { q: "pH değeri 7 olan çözelti nedir?", options:["Asidik","Bazik","Nötr","Tuzlu"], answer:2 },
 { q: "Fotosentezin karanlık evresi nerede gerçekleşir?", options:["Tilakoit","Stroma","Mitokondri","Sitoplazma"], answer:1 },
 { q: "Avogadro sayısı kaçtır?", options:["6.02x10²³","3.14","9.8","1.6x10⁻¹⁹"], answer:0 },
 { q: "Hangi bağ en güçlüdür?", options:["Hidrojen","İyonik","Kovalent","Van der Waals"], answer:2 },
 { q: "Isı ile sıcaklık arasındaki fark nedir?", options:["Aynıdır","Enerji-madde","Enerji-ölçüm","Hız-zaman"], answer:2 },
 { q: "Evrende en bol bulunan element?", options:["Oksijen","Karbon","Hidrojen","Helyum"], answer:2 },
 { q: "Dalga boyu artarsa enerji ne olur?", options:["Artar","Azalır","Değişmez","Sıfırlanır"], answer:1 },
 { q: "Bir maddenin özkütlesi neye bağlıdır?", options:["Kütle","Hacim","Madde türü","Şekil"], answer:2 },
 { q: "Nükleer füzyon hangi yılda olur?", options:["Dünya","Mars","Güneş","Ay"], answer:2 },
 { q: "Elektronun yükü nedir?", options:["Pozitif","Negatif","Nötr","Değişken"], answer:1 },
 { q: "Biyolojide homeostazi nedir?", options:["Üreme","Denge","Büyüme","Evrim"], answer:1 },
 { q: "Katalizör ne yapar?", options:["Tepkimeleri durdurur","Hızı artırır","Enerji üretir","Madde tüketir"], answer:1 },
 { q: "Işığın hem dalga hem tanecik olması hangi teori?", options:["Klasik","Relativite","Kuantum","Newton"], answer:2 }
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
/* =========================================================
   DÜZENLEMEK İÇİN SADECE BU KISMA DOKUN
   ========================================================= */

// Galeri: fotoğrafları index.html ile aynı klasöre koy, adlarını buraya yaz.
const GALERI = [
  { foto: "resimler/selimdedem.jpg", etiket: "Son Dakika", baslik: "Selim Dede ilk kez kamera karşısında: 'Ben burada ne arıyorum'", alt: "Uzmanlar fotoğrafın neden çekildiğini hâlâ araştırıyor." },
  { foto: "resimler/derinselimdede.jpg", etiket: "Flaş",       baslik: "Takla King'den tarihi açıklama: Eşik bugün kazandı", alt: "Sol ayak olay yerinden açıklama yapmadı." },
  { foto: "resimler/selimdedeacil.jpg", etiket: "Özel Haber", baslik: "Tunç kıtaları birleştirdi, Selim Dede yine ortada kaldı", alt: "Jeologlar şaşkın." },
  { foto: "resimler/selimdedebizdeortam.jpg", etiket: "Son Dakika", baslik: "Cem Saraç sunucuyu yeniden başlattı, Selim Dede yeniden başlamadı", alt: "Teknik ekip olayı 'beklenen' olarak nitelendirdi." },
  { foto: "resimler/cembildiriyo.jpg", etiket: "Kulis",      baslik: "Cem Saraç kulisten bildirdi: Ortam gergin, çay soğuk", alt: "Yayın çay demlenene kadar askıya alındı." },
  { foto: "resimler/anlamsızsinirlirodinya.jpg", etiket: "Flaş",       baslik: "Tunç durumun kritik olduğunu bildirdi.", alt: "Cem Saraç'tan bir açıklama gelmedi." },
  { foto: "resimler/dayyumcem.jpg", etiket: "Son Dakika",       baslik: "Cem Tuncu yine GeoGuess'da yendi.", alt: "Tunç intikam yemini etti." },
];

// Oyunlar: 8 slot. link'e oyunun adresini yaz (ör. "oyunlar/oyun1/index.html").
const OYUNLAR = [
  { ad: "Oyun 1", ikon: "🕹️", aciklama: "Yakında eklenecek.", link: "" },
  { ad: "Oyun 2", ikon: "🤸", aciklama: "Yakında eklenecek.", link: "" },
  { ad: "Oyun 3", ikon: "🌍", aciklama: "Yakında eklenecek.", link: "" },
  { ad: "Oyun 4", ikon: "🎸", aciklama: "Yakında eklenecek.", link: "" },
  { ad: "Oyun 5", ikon: "🤖", aciklama: "Yakında eklenecek.", link: "" },
  { ad: "Oyun 6", ikon: "🫖", aciklama: "Yakında eklenecek.", link: "" },
  { ad: "Oyun 7", ikon: "🚪", aciklama: "Yakında eklenecek.", link: "" },
  { ad: "Oyun 8", ikon: "💧", aciklama: "Yakında eklenecek.", link: "" },
];

// Alttaki kayan şerit
const SON_DAKIKA = [
  "Takla King az önce koridorda sol ayağını eşiğe taktı",
  "FLAŞ: Sunucu çay koymaya gitti, yayın askıda",
  "Cem'in W tuşu bozuldu, karakter olduğu yerde duruyor",
  "Tunç yeniden bir araya gelme sinyali verdi",
  "Cem Saraç kulisten bildiriyor: Su bitti",
  "Platformumuzda bugün de oyun haberi yok",
  "Selim Dede takla rekorunu kırdı, rekor sahibi yine Selim Dede",
  "Oda biraz ısındı, sistem gereksinimleri karşılanmıyor",
];

/* ========================================================= */

const $ = (id) => document.getElementById(id);

// Toast bildirimi
let toastTimer;
function toast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

// Galeri
GALERI.forEach((g) => {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <div class="img">
      <span class="tag">${g.etiket}</span>
      <img src="${g.foto}" alt="">
    </div>
    <div class="body"><h3>${g.baslik}</h3><p>${g.alt}</p></div>`;
  const img = card.querySelector("img");
  img.alt = g.baslik;
  img.addEventListener("error", () => {
    const ph = document.createElement("span");
    ph.textContent = `📷 ${g.foto} buraya`;
    img.replaceWith(ph);
  });
  $("gallery").appendChild(card);
});

// Oyunlar
OYUNLAR.forEach((o, i) => {
  const card = document.createElement("article");
  card.className = "card game";
  card.innerHTML = `
    <div class="img"><span class="tag">Slot ${i + 1}</span>${o.ikon}</div>
    <div class="body"><h3>${o.ad}</h3><p>${o.aciklama}</p></div>
    ${o.link
      ? `<a class="btn red" href="${o.link}">Oyna</a>`
      : `<button class="btn">Yakında</button>`}`;
  if (!o.link) {
    card.querySelector("button").addEventListener("click", () =>
      toast("Bu oyun henüz yok. Tıpkı oyun haberlerimiz gibi.")
    );
  }
  $("games").appendChild(card);
});

// Şerit (iki kez yazılıyor ki kesintisiz dönsün)
const serit = SON_DAKIKA.map((s) => `<span>${s}</span>`).join("");
$("ticker").innerHTML = serit + serit;

// İzleyici sayısı
setInterval(() => {
  $("viewers").textContent = Math.floor(Math.random() * 4) + 1;
}, 3000);

// Ayar butonları
$("ciddiyet").addEventListener("click", function () {
  this.classList.add("on");
  setTimeout(() => this.classList.remove("on"), 600);
  toast("Çalışmıyor demiştik.");
});

$("kalite").addEventListener("click", () => {
  document.body.classList.add("hq");
  toast("Kalite %4000'e çıkarıldı. Göz sağlığınız için 3 saniye sonra iptal ediliyor.");
  setTimeout(() => document.body.classList.remove("hq"), 3000);
});

$("haber").addEventListener("click", () => toast("Hata 404: Oyun haberi bulunamadı."));

$("takla").addEventListener("click", () => {
  document.body.classList.add("takla");
  toast("Takla atıldı. Eşiğe takılmadan. Selim Dede kıskandı.");
  setTimeout(() => document.body.classList.remove("takla"), 850);
});
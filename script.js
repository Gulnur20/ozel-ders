/* ============================================================
   ÖĞRETMEN BİLGİLERİ — Sadece burayı düzenlemeniz yeterli.
   ============================================================ */
const OGRETMEN = {
  siteAdi: "Okul Arkadaşım",      // Logoda ve sekmede görünen site adı
  ad: "İbrahim",                  // Sadece ad (ör. "Elif")
  adSoyad: "İbrahim Karatağ",     // Ad Soyad (ör. "Elif Yılmaz")
  eposta: "karatagibrahim890890@gmail.com",// Sitede iletişim adresi olarak görünür
  formAnahtari: "7770632e-3857-470d-afb0-8e9d573045ca", // Web3Forms Access Key (form mesajları bu hesaba gelir)
  bolge: "İstanbul",
};
/* ============================================================ */

// Bilgileri sayfaya yerleştir
document.querySelectorAll("[data-field]").forEach((el) => {
  const f = el.dataset.field;
  if (f === "epostaLink") {
    el.href = "mailto:" + OGRETMEN.eposta;
    el.textContent = OGRETMEN.eposta;
  } else if (OGRETMEN[f]) {
    el.textContent = OGRETMEN[f];
  }
});
document.title = `${OGRETMEN.siteAdi} | ${OGRETMEN.adSoyad} – İlkokul Özel Ders`;
document.getElementById("year").textContent = new Date().getFullYear();

// Mobil menü
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Kaydırınca görünme animasyonu
const revealEls = document.querySelectorAll(".card, .step, .format, .about-card, .about-text, .faq details, .contact-form, .contact-info");
revealEls.forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
revealEls.forEach((el) => io.observe(el));

// KVKK Aydınlatma Metni penceresi
const kvkkDialog = document.getElementById("kvkkDialog");
document.querySelectorAll("[data-open-kvkk]").forEach((b) =>
  b.addEventListener("click", (e) => {
    e.preventDefault(); // onay kutusunun etiketine tıklayınca kutuyu işaretlemesin
    kvkkDialog.showModal();
  })
);
document.getElementById("kvkkClose").addEventListener("click", () => kvkkDialog.close());
kvkkDialog.addEventListener("click", (e) => {
  if (e.target === kvkkDialog) kvkkDialog.close(); // dışına tıklayınca kapat
});

// İletişim formu → E-posta (Web3Forms üzerinden)
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
const btn = document.getElementById("formBtn");
const setNote = (text, cls) => {
  note.textContent = text;
  note.className = "form-note" + (cls ? " " + cls : "");
};
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll("[required]").forEach((input) => {
    if (input.type === "checkbox") return;
    const empty = !input.value.trim();
    input.classList.toggle("invalid", empty);
    if (empty) ok = false;
  });
  if (!ok) {
    setNote("Lütfen zorunlu alanları doldurun.", "error");
    return;
  }
  const onay = form.elements.kvkk;
  onay.classList.toggle("invalid", !onay.checked);
  if (!onay.checked) {
    setNote("Devam etmek için Aydınlatma Metni'ni onaylamanız gerekiyor.", "error");
    return;
  }

  const d = new FormData(form);
  // Gizli alan doluysa gönderen bir bottur: göndermeden başarılı gibi davran
  if (d.get("_honey")) {
    form.reset();
    setNote("Teşekkürler! Mesajınız iletildi, en kısa sürede size dönüş yapılacak.", "success");
    return;
  }
  const veri = {
    access_key: OGRETMEN.formAnahtari,
    subject: `Yeni özel ders talebi – ${d.get("veli")} (${d.get("sinif")})`,
    from_name: OGRETMEN.siteAdi,
    "Veli Adı Soyadı": d.get("veli"),
    "Telefon": d.get("telefon"),
    "E-posta": d.get("email") || "-",
    "Öğrencinin Sınıfı": d.get("sinif"),
    "Ders Şekli": d.get("sekil"),
    "Mesaj": d.get("mesaj") || "-",
    "KVKK Onayı": `Aydınlatma Metni onaylandı (${new Date().toLocaleString("tr-TR")})`,
  };
  if (d.get("email")) veri.replyto = d.get("email");

  btn.disabled = true;
  btn.textContent = "Gönderiliyor...";
  setNote("");
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(veri),
    });
    const sonuc = await res.json().catch(() => ({}));
    if (!res.ok || !sonuc.success) throw new Error(sonuc.message);
    form.reset();
    setNote("Teşekkürler! Mesajınız iletildi, en kısa sürede size dönüş yapılacak.", "success");
  } catch {
    setNote(`Mesaj gönderilemedi. Lütfen ${OGRETMEN.eposta} adresine e-posta gönderin.`, "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Gönder";
  }
});

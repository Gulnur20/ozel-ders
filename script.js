/* ============================================================
   ÖĞRETMEN BİLGİLERİ — Sadece burayı düzenlemeniz yeterli.
   ============================================================ */
const OGRETMEN = {
  siteAdi: "Okul Arkadaşım",      // Logoda ve sekmede görünen site adı
  ad: "İbrahim",                  // Sadece ad (ör. "Elif")
  adSoyad: "İbrahim Karatağ",     // Ad Soyad (ör. "Elif Yılmaz")
  telefon: "0500 000 00 00",      // Görünen telefon
  whatsapp: "905000000000",       // Ülke koduyla, boşluksuz (ör. 905321234567)
  eposta: "ornek@eposta.com",
  bolge: "İstanbul",
};
/* ============================================================ */

// Bilgileri sayfaya yerleştir
document.querySelectorAll("[data-field]").forEach((el) => {
  const f = el.dataset.field;
  if (f === "telefonLink") {
    el.href = "tel:+" + OGRETMEN.whatsapp;
    el.textContent = OGRETMEN.telefon;
  } else if (f === "epostaLink") {
    el.href = "mailto:" + OGRETMEN.eposta;
    el.textContent = OGRETMEN.eposta;
  } else if (f === "whatsappLink") {
    el.href = "https://wa.me/" + OGRETMEN.whatsapp;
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

// İletişim formu → WhatsApp mesajı
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll("[required]").forEach((input) => {
    const empty = !input.value.trim();
    input.classList.toggle("invalid", empty);
    if (empty) ok = false;
  });
  if (!ok) {
    note.textContent = "Lütfen zorunlu alanları doldurun.";
    note.classList.add("error");
    return;
  }
  note.textContent = "Form, bilgilerinizi WhatsApp mesajı olarak hazırlar.";
  note.classList.remove("error");

  const d = new FormData(form);
  const msg =
    `Merhaba, özel ders hakkında bilgi almak istiyorum.\n\n` +
    `Ad Soyad: ${d.get("veli")}\n` +
    `Telefon: ${d.get("telefon")}\n` +
    `Öğrencinin sınıfı: ${d.get("sinif")}\n` +
    `Ders şekli: ${d.get("sekil")}\n` +
    (d.get("mesaj") ? `Mesaj: ${d.get("mesaj")}` : "");
  window.open(`https://wa.me/${OGRETMEN.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
});

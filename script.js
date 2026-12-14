const translations = {
  uk: {
    navHome:"Головна", navServices:"Послуги", navMasters:"Майстри", navBooking:"Онлайн-запис", navContacts:"Контакти",
    book:"Записатися", announcement:"ПРОСТІР КРАСИ, ДЕ ПОЧИНАЄТЬСЯ ВАША ІСТОРІЯ",
    footerText:"Простір краси, турботи та натхнення. Дозвольте собі трохи більше любові до себе.",
    footerExplore:"НАВІГАЦІЯ", footerContact:"ЗВ'ЯЗАТИСЯ З НАМИ", footerRights:"Усі права захищені.",
    bookingTitle:"Дякуємо за запис 💗 Невдовзі наш менеджер зв'яжеться з вами для уточнення деталей 🥰",
    contactTitle:"Дякуємо за повідомлення 💗 Ми зв'яжемося з вами найближчим часом."
  },
  en: {
    navHome:"Home", navServices:"Services", navMasters:"Our team", navBooking:"Book online", navContacts:"Contact",
    book:"Book now", announcement:"A BEAUTY SPACE WHERE YOUR STORY BEGINS",
    footerText:"A space for beauty, care and inspiration. Give yourself a little more self-love.",
    footerExplore:"EXPLORE", footerContact:"GET IN TOUCH", footerRights:"All rights reserved.",
    bookingTitle:"Thank you for booking 💗 Our manager will contact you soon to confirm the details 🥰",
    contactTitle:"Thank you for your message 💗 We will get back to you shortly."
  }
};

let currentLang = localStorage.getItem("elora-language") || "uk";
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("elora-language", lang);
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang] && translations[lang][key]) el.textContent = translations[lang][key];
  });
  document.querySelectorAll(".lang-switch").forEach(btn => btn.textContent = lang === "uk" ? "EN" : "UA");
  document.querySelectorAll("[data-lang-uk]").forEach(el => {
    el.hidden = lang !== "uk";
  });
  document.querySelectorAll("[data-lang-en]").forEach(el => {
    el.hidden = lang !== "en";
  });
  document.querySelectorAll("[data-placeholder-uk]").forEach(el => {
    el.placeholder = lang === "uk" ? el.dataset.placeholderUk : el.dataset.placeholderEn;
  });
}
document.querySelectorAll(".lang-switch").forEach(btn => btn.addEventListener("click", () => applyLanguage(currentLang === "uk" ? "en" : "uk")));
applyLanguage(currentLang);

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));
}

const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  dateInput.min = localToday;
}

document.querySelectorAll("form[data-demo-form]").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const box = form.querySelector(".form-message");
    if (box) {
      const type = form.dataset.demoForm;
      box.textContent = translations[currentLang][type === "booking" ? "bookingTitle" : "contactTitle"];
      box.classList.add("show");
      box.scrollIntoView({behavior:"smooth", block:"nearest"});
    }
    form.reset();
    if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];
  });
});

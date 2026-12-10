const languageToggle = document.getElementById("languageToggle");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const currentYear = document.getElementById("currentYear");

let currentLanguage = "fr";

currentYear.textContent = new Date().getFullYear();

function setLanguage(language) {
  currentLanguage = language;

  const isArabic = language === "ar";
  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.body.dir = isArabic ? "rtl" : "ltr";
  languageToggle.textContent = isArabic ? "Français" : "العربية";

  document.querySelectorAll("[data-fr][data-ar]").forEach((element) => {
    element.innerHTML = element.dataset[language];
  });

  document.querySelectorAll("[data-fr-placeholder][data-ar-placeholder]").forEach((element) => {
    element.placeholder = isArabic
      ? element.dataset.arPlaceholder
      : element.dataset.frPlaceholder;
  });

  formMessage.textContent = "";
}

languageToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "fr" ? "ar" : "fr");
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  formMessage.textContent = currentLanguage === "ar"
    ? "شكرًا لك! هذا نموذج تجريبي، ولم تُرسل رسالتك."
    : "Merci ! Ceci est une démo : votre message n’a pas été envoyé.";

  contactForm.reset();
});
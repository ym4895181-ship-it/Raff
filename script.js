let currentLanguage = localStorage.getItem("raff_language") || "ar";

const languageBtn = document.getElementById("languageBtn");
const toast = document.getElementById("toast");

let toastTimer;

function applyLanguage() {
  document.documentElement.lang = currentLanguage;

  document.documentElement.dir =
    currentLanguage === "ar" ? "rtl" : "ltr";

  languageBtn.textContent =
    currentLanguage === "ar" ? "EN" : "العربية";

  document.querySelectorAll("[data-ar]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  document.title =
    currentLanguage === "ar" ? "رف" : "Raff";

  localStorage.setItem("raff_language", currentLanguage);
}

languageBtn.addEventListener("click", () => {
  currentLanguage =
    currentLanguage === "ar" ? "en" : "ar";

  applyLanguage();
});

function showToast(message) {
  clearTimeout(toastTimer);

  toast.textContent = message;
  toast.classList.add("show");

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function openLibrary(event, url) {
  if (!url) {
    event.preventDefault();

    showToast(
      currentLanguage === "ar"
        ? "سيتم ربط المكتبة قريبًا"
        : "This library will be connected soon"
    );

    return;
  }

  event.preventDefault();

  window.open(url, "_blank", "noopener,noreferrer");
}

// روابط المكتبات
const sadaURL = "https://sada-phi-three.vercel.app/";
const wasfaURL = "https://wasfha-xbe3.vercel.app/";

document.getElementById("sadaLink").addEventListener("click", event => {
  openLibrary(event, sadaURL);
});

document.getElementById("wasfaLink").addEventListener("click", event => {
  openLibrary(event, wasfaURL);
});

// تشغيل اللغة المحفوظة
applyLanguage();

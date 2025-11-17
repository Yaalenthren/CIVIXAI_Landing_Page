/* LANGUAGE SYSTEM */
const translations = {
  en: {
    title: "Welcome to CivixAI",
    subtitle: "Your gateway to smarter Sri Lankan digital governance",
  }
};

function applyTranslations(lang) {
  const t = translations[lang];
  document.getElementById("title").textContent = t.title;
  document.getElementById("subtitle").textContent = t.subtitle;
}

/* PAGE LOADING */
window.onload = () => {
  setTimeout(() => {
    document.getElementById("loader").style.opacity = 0;
    setTimeout(() => {
      document.getElementById("loader").style.display = "none";
    }, 300);
  }, 1600);
};

document.addEventListener("DOMContentLoaded", () => {

  /* -------------------------
     DARK / LIGHT MODE
  -------------------------- */

  const modeBtn = document.getElementById("modeToggle");

  modeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    modeBtn.textContent =
      document.body.classList.contains("dark") ? "☀️" : "🌙";
  });


  /* LANGUAGE */
  const langSelect = document.getElementById("languageSwitcher");

  langSelect.addEventListener("change", () => {
    applyTranslations(langSelect.value);
  });


  /* SMOOTH SCROLL */
  document.getElementById("getStartedBtn").addEventListener("click", () => {
    document.querySelector(".vision-section").scrollIntoView({ behavior: "smooth" });
  });

  /* -------------------------------------------
      VERTICAL ACCORDION TILES
  ------------------------------------------- */

  const tiles = document.querySelectorAll("[data-tile]");

  tiles.forEach(tile => {
    tile.addEventListener("click", () => {

      tiles.forEach(t => {
        if (t !== tile) t.classList.remove("active");
      });

      tile.classList.toggle("active");
    });
  });

});
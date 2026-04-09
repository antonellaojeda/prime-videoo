
  const translations = {
    en: {
      navHome: "Home", navMovies: "Movies", navTV: "TV Shows", subscribeBtn: "Join Prime", title: "Watch movies and TV shows", description: "Enjoy exclusive Amazon Originals as well as popular movies and TV shows for ARS 6,499/month plus any applicable taxes. Watch now, cancel anytime.",
       btnLogin: "Prime Video Member? Sign in",
       btnTrial: "Start your free trial*", note: "*Cancel your trial at any time"
    },
    es: { navHome: "Inicio",navMovies: "Películas", navTV: "Series de TV", subscribeBtn: "Suscribirse a Prime",
      title: "Disfruta de películas y series", description: "Disfruta de títulos Amazon Originals exclusivos, además de películas y series populares por ARS 6,499/mes, más impuestos aplicables. Disfruta ahora, cancela cuando quieras.", btnLogin: "¿Eres miembro de Prime Video? Inicia sesión",
      btnTrial: "Comienza tu prueba gratis*", note: "*Cancela tu prueba cuando quieras"
    } };
  let currentLang = "es"; 
  const langSelector = document.getElementById("lang-selector");
  langSelector.addEventListener("click", () => {
    currentLang = currentLang === "es" ? "en" : "es";
    langSelector.textContent = currentLang.toUpperCase() + " ▾";
    const navLinks = document.querySelectorAll(".nav a");
    if (navLinks.length >= 3) {
      navLinks[0].textContent = translations[currentLang].navHome;
      navLinks[1].textContent = translations[currentLang].navMovies;
      navLinks[2].textContent = translations[currentLang].navTV;
    }
    const headerBtn = document.querySelector(".header-btn");
    if (headerBtn) headerBtn.textContent = translations[currentLang].subscribeBtn;
    document.getElementById("title").textContent = translations[currentLang].title;
    document.getElementById("description").textContent = translations[currentLang].description;
    document.getElementById("btn-login").textContent = translations[currentLang].btnLogin;
    document.getElementById("btn-trial").textContent = translations[currentLang].btnTrial;
    document.getElementById("note").textContent = translations[currentLang].note;
  });
// Menú móvil
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const abierto = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(abierto));
    menuToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    menuToggle.textContent = abierto ? "×" : "☰";
  });

  mainNav.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
      menuToggle.textContent = "☰";
    });
  });
}

// Aparición suave de tarjetas al desplazarse
const tarjetas = document.querySelectorAll(
  ".info-card, .equipment, .challenge, .security-card, .floor-card, .conclusion-list article"
);

if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas, obs) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        obs.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });

  tarjetas.forEach((tarjeta) => {
    tarjeta.classList.add("reveal");
    observador.observe(tarjeta);
  });
} else {
  tarjetas.forEach((tarjeta) => tarjeta.classList.add("visible"));
}

// Año actual en el pie de página
const anioActual = document.getElementById("year");
if (anioActual) anioActual.textContent = new Date().getFullYear();
/* ============================================
   CONFIGURAÇÃO DE LINKS
   Edite apenas os valores abaixo para atualizar
   os links em todo o site.
============================================ */
const instagram = "https://www.instagram.com/elit.ciadalimpeza?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
const whatsapp = "https://wa.me/556784540679?text=Ol%C3%A1!%20Gostaria%20de%20fazer%20um%20or%C3%A7amento.";
const maps = "https://maps.app.goo.gl/8KgpWNf5ozMMVRTJ9";

/* ============================================
   APLICAÇÃO DOS LINKS NOS BOTÕES
============================================ */
function setupLinks() {
  const whatsappButtons = [
    "btn-whatsapp-hero",
    "btn-whatsapp-social",
    "btn-whatsapp-cta",
    "footer-whatsapp"
  ];

  const mapsButtons = [
    "btn-maps-hero",
    "btn-maps-card",
    "btn-maps-social"
  ];

  const instagramButtons = [
    "btn-instagram",
    "footer-instagram"
  ];

  whatsappButtons.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("href", whatsapp);
  });

  mapsButtons.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("href", maps);
  });

  instagramButtons.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("href", instagram);
  });

  // Header CTA também aponta para o WhatsApp
  const headerCta = document.querySelector(".header__cta");
  if (headerCta) headerCta.setAttribute("href", whatsapp);
}

/* ============================================
   SCROLL REVEAL (Intersection Observer)
============================================ */
function setupScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((el, index) => {
    // Pequeno atraso escalonado para cards em grade
    el.style.transitionDelay = `${(index % 4) * 0.08}s`;
    observer.observe(el);
  });
}

/* ============================================
   ANO AUTOMÁTICO NO RODAPÉ
============================================ */
function setupCurrentYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ============================================
   INICIALIZAÇÃO
============================================ */
document.addEventListener("DOMContentLoaded", () => {
  setupLinks();
  setupScrollReveal();
  setupCurrentYear();
});

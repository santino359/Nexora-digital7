
document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP = "526145124186";
  const EMAIL = "m.santinoalvarado@gmail.com";

  // Año automático
  const year = document.getElementById("anio");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Menú móvil
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const active = nav.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(active));
      menuToggle.setAttribute(
        "aria-label",
        active ? "Cerrar menú" : "Abrir menú"
      );
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
      });
    });
  }

  // Animaciones al desplazarse
  const elements = document.querySelectorAll(
    ".service-card, .stat-card, .project-card, .price-card, .contact-card"
  );

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  }

  // Selección automática del servicio
  const serviceSelect = document.getElementById("clientService");

  document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", () => {
      if (serviceSelect) {
        serviceSelect.value = link.dataset.service;
      }
    });
  });

  // Formulario de cotización
  const form = document.getElementById("quoteForm");
  const result = document.getElementById("quoteResult");
  const whatsappButton = document.getElementById("sendWhatsApp");
  const emailButton = document.getElementById("sendEmail");

  if (form && result) {
    form.addEventListener("submit", event => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const data = new FormData(form);

      const name = data.get("name").trim();
      const business = data.get("business").trim();
      const email = data.get("email").trim();
      const phone = data.get("phone").trim();
      const service = data.get("service");
      const budget = data.get("budget");
      const details = data.get("details").trim();

      const message = [
        "SOLICITUD DE COTIZACIÓN - NEXORA DIGITAL",
        "",
        "Nombre: " + name,
        "Negocio: " + business,
        "Correo: " + email,
        "Teléfono: " + (phone || "No proporcionado"),
        "Servicio: " + service,
        "Presupuesto: " + budget,
        "",
        "Descripción del proyecto:",
        details
      ].join("\n");

      const whatsappURL =
        "https://wa.me/" + WHATSAPP +
        "?text=" + encodeURIComponent(message);

      const emailSubject = encodeURIComponent(
        "Nueva solicitud de cotización - " + business
      );

      const emailURL =
        "mailto:" + EMAIL +
        "?subject=" + emailSubject +
        "&body=" + encodeURIComponent(message);

      whatsappButton.href = whatsappURL;
      emailButton.href = emailURL;

      result.hidden = false;

      result.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    });
  }

  // Registrar PWA
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js")
        .then(registration => {
          console.log("PWA registrada:", registration.scope);
        })
        .catch(error => {
          console.error("Error al registrar PWA:", error);
        });
    });
  }

  console.log("Nexora Digital 2.0 cargado correctamente.");
});

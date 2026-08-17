/* ==========================================================================
   TENS SALUD — Lógica del sitio
   Usa los valores definidos en config.js. No necesitas editar este archivo.
   ========================================================================== */

(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const setText = (sel, value) => {
    const el = $(sel);
    if (el && value) el.textContent = value;
  };

  function limpiarNumero(num) {
    return (num || "").replace(/[^0-9]/g, "");
  }

  function linkWhatsapp(mensaje) {
    const numero = limpiarNumero(CONFIG.whatsappNumero);
    return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje || "")}`;
  }

  function iniciales(nombre) {
    if (!nombre) return "TS";
    const limpio = nombre.replace(/\[|\]/g, "").trim();
    const partes = limpio.split(/\s+/).filter(Boolean);
    if (!partes.length) return "TS";
    const first = partes[0][0] || "";
    const last = partes.length > 1 ? partes[partes.length - 1][0] : "";
    return (first + last).toUpperCase();
  }

  /* ---------- Pintar datos de CONFIG en el DOM ---------- */
  function renderConfig() {
    document.title = `${CONFIG.nombreNegocio} — Atención de enfermería a domicilio`;

    setText("#nombreNegocio", CONFIG.nombreNegocio);
    setText("#nombreNegocioFooter", CONFIG.nombreNegocio);
    setText("#nombreNegocioCopy", CONFIG.nombreNegocio);
    setText("#nombreProfesional", CONFIG.nombreProfesional);
    setText("#tituloProfesional", CONFIG.tituloProfesional);
    setText("#footerRole", CONFIG.tituloProfesional);
    setText("#bioProfesional", CONFIG.bioProfesional);

    setText("#horario", CONFIG.horario);
    setText("#zonaAtencion", CONFIG.zonaAtencion);
    setText("#faqZona", `Actualmente atiendo en ${(CONFIG.ciudad || "[Comuna]")} y sectores aledaños. Escríbeme por WhatsApp para confirmar cobertura en tu dirección.`);
    setText("#footerCiudad", CONFIG.ciudad);

    setText("#whatsappDisplay", CONFIG.whatsappDisplay);
    setText("#correo", CONFIG.correo);

    // Credenciales
    const credList = $("#credenciales");
    if (credList && Array.isArray(CONFIG.credenciales)) {
      credList.innerHTML = "";
      CONFIG.credenciales.forEach((c) => {
        const li = document.createElement("li");
        li.textContent = c;
        credList.appendChild(li);
      });
    }

    // Avatar / foto
    const img = $("#fotoProfesional");
    const span = $("#avatarIniciales");
    if (CONFIG.fotoProfesional) {
      img.src = `assets/${CONFIG.fotoProfesional}`;
      img.alt = CONFIG.nombreProfesional;
      img.style.display = "block";
      span.style.display = "none";
    } else {
      span.textContent = iniciales(CONFIG.nombreProfesional);
    }

    // Testimonios
    const testWrap = $("#testimonials");
    if (testWrap && Array.isArray(CONFIG.testimonios)) {
      testWrap.innerHTML = "";
      CONFIG.testimonios.forEach((t) => {
        const card = document.createElement("div");
        card.className = "testimonial";
        card.innerHTML = `<p class="quote">&ldquo;${t.texto}&rdquo;</p><p class="author">${t.autor}</p>`;
        testWrap.appendChild(card);
      });
    }

    // Enlaces de WhatsApp
    const mensajeGeneral = CONFIG.mensajeWhatsappGeneral || "Hola, quisiera más información.";
    ["#headerWhatsapp", "#heroWhatsapp", "#floatingWhatsapp", "#footerWhatsappLink"].forEach((sel) => {
      const el = $(sel);
      if (el) el.href = linkWhatsapp(mensajeGeneral);
    });

    // Correo
    const emailLink = $("#footerEmailLink");
    if (emailLink && CONFIG.correo) emailLink.href = `mailto:${CONFIG.correo}`;

    // Redes sociales
    if (CONFIG.instagram) {
      const ig = $("#footerInstagram");
      ig.href = CONFIG.instagram;
      ig.style.display = "block";
    }
    if (CONFIG.facebook) {
      const fb = $("#footerFacebook");
      fb.href = CONFIG.facebook;
      fb.style.display = "block";
    }

    // Año actual
    setText("#year", String(new Date().getFullYear()));
  }

  /* ---------- Menú móvil ---------- */
  function setupNav() {
    const toggle = $("#navToggle");
    const nav = $("#nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Formulario de agendamiento ---------- */
  function setupBookingForm() {
    const form = $("#bookingForm");
    const errorEl = $("#formError");
    const dateInput = $("#fDate");
    if (!form) return;

    if (dateInput) {
      const today = new Date().toISOString().split("T")[0];
      dateInput.setAttribute("min", today);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      errorEl.textContent = "";

      const nombre = $("#fName").value.trim();
      const telefono = $("#fPhone").value.trim();
      const servicio = $("#fService").value;
      const fecha = $("#fDate").value;
      const hora = $("#fTime").value;
      const direccion = $("#fAddress").value.trim();
      const notas = $("#fNotes").value.trim();

      if (!nombre || !telefono || !servicio || !fecha) {
        errorEl.textContent = "Por favor completa los campos obligatorios (*).";
        return;
      }

      const fechaFormateada = new Date(fecha + "T00:00:00").toLocaleDateString("es-CL", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });

      let mensaje = `Hola, quisiera agendar una hora en ${CONFIG.nombreNegocio}.\n\n`;
      mensaje += `*Nombre:* ${nombre}\n`;
      mensaje += `*Teléfono:* ${telefono}\n`;
      mensaje += `*Servicio:* ${servicio}\n`;
      mensaje += `*Fecha preferida:* ${fechaFormateada}\n`;
      if (hora) mensaje += `*Hora preferida:* ${hora}\n`;
      if (direccion) mensaje += `*Comuna/Dirección:* ${direccion}\n`;
      if (notas) mensaje += `*Comentarios:* ${notas}\n`;

      window.open(linkWhatsapp(mensaje), "_blank", "noopener");
      form.reset();
    });
  }

  /* ---------- Header con sombra al hacer scroll ---------- */
  function setupHeaderScroll() {
    const header = $("#header");
    if (!header) return;
    window.addEventListener("scroll", () => {
      header.style.boxShadow = window.scrollY > 8 ? "var(--shadow)" : "none";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderConfig();
    setupNav();
    setupBookingForm();
    setupHeaderScroll();
  });
})();

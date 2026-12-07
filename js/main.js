/* Portfólio — interações leves (sem bibliotecas) */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector(".header");
  const progress = document.querySelector(".progress span");

  /* ---------- Cabeçalho + barra de progresso ---------- */
  let lastY = window.scrollY;
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";

    header.classList.toggle("is-scrolled", y > 20);
    // esconde ao rolar para baixo, mostra ao rolar para cima
    const menuOpen = document.body.classList.contains("menu-open");
    header.classList.toggle("is-hidden", !menuOpen && y > lastY && y > 400);
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  function setMenu(open) {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }
  burger.addEventListener("click", function () {
    setMenu(burger.getAttribute("aria-expanded") !== "true");
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- Revelar elementos ao rolar ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el, i) {
      // pequeno atraso em cascata para itens irmãos
      const siblings = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.transitionDelay = Math.min(siblings, 4) * 0.08 + "s";
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Link ativo no menu ---------- */
  const links = document.querySelectorAll(".nav__link");
  const sections = Array.prototype.map.call(links, function (l) {
    return document.querySelector(l.getAttribute("href"));
  });
  if ("IntersectionObserver" in window) {
    const navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (l) {
          l.classList.toggle("is-active", l.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { if (s) navIO.observe(s); });
  }

  /* ---------- Contadores ---------- */
  function countUp(el) {
    const target = parseInt(el.dataset.count, 10);
    if (reduceMotion) { el.textContent = target; return; }
    const start = target > 1000 ? target - 30 : 0; // anos começam perto do valor final
    const duration = 1400;
    const t0 = performance.now();
    (function tick(now) {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(start + (target - start) * eased);
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  const counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    const cIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { countUp(entry.target); cIO.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { cIO.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.dataset.count; });
  }

  /* ---------- Glitch no título (uma vez na entrada e depois de vez em quando) ---------- */
  const glitches = document.querySelectorAll(".glitch");
  function glitch() {
    glitches.forEach(function (g) {
      g.classList.remove("is-glitching");
      void g.offsetWidth; // reinicia a animação
      g.classList.add("is-glitching");
    });
  }
  if (!reduceMotion) {
    setTimeout(glitch, 1100);
    setInterval(function () { if (window.scrollY < window.innerHeight) glitch(); }, 7000);
  }

  /* ---------- Filtro de projetos ---------- */
  const filters = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const cat = btn.dataset.filter;
      filters.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      projects.forEach(function (p) { p.classList.add("is-filtering"); });
      setTimeout(function () {
        projects.forEach(function (p) {
          const show = cat === "todos" || p.dataset.cat === cat;
          p.classList.toggle("is-hidden", !show);
          p.classList.add("is-visible");
        });
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            projects.forEach(function (p) { p.classList.remove("is-filtering"); });
          });
        });
      }, 300);
    });
  });

  /* ---------- Cavaleiro do Elementais: escala acompanha o tamanho da cena ---------- */
  const game = document.querySelector(".game");
  const knight = document.querySelector(".knight");
  if (game && knight) {
    const fit = function () {
      // a cena original tem 640 px de largura; o cavaleiro aparece em escala 2x no jogo
      knight.style.setProperty("--s", (game.clientWidth / 640) * 2);
    };
    fit();
    window.addEventListener("resize", fit);
  }

  /* ---------- Ano no rodapé ---------- */
  const ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();

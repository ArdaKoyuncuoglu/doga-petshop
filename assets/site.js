/* Doğa Petshop & Pet Kuaförü — paylaşımlı davranışlar */
(function () {
  "use strict";

  var WHATSAPP = "905357967090"; // +90 535 796 70 90

  /* ---------- Mobil menü ---------- */
  function initMenu() {
    var btn = document.getElementById("menuBtn");
    var panel = document.getElementById("mobileMenu");
    if (!btn || !panel) return;

    function setOpen(open) {
      btn.setAttribute("aria-expanded", String(open));
      panel.classList.toggle("hidden", !open);
      document.body.classList.toggle("no-scroll", open);
      var open_i = document.getElementById("iconOpen");
      var close_i = document.getElementById("iconClose");
      if (open_i && close_i) {
        open_i.classList.toggle("hidden", open);
        close_i.classList.toggle("hidden", !open);
      }
    }

    btn.addEventListener("click", function () {
      setOpen(btn.getAttribute("aria-expanded") !== "true");
    });
    panel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  /* ---------- Navbar scroll efekti ---------- */
  function initNavbarScroll() {
    var nav = document.getElementById("siteNav");
    if (!nav) return;
    function onScroll() {
      if (window.scrollY > 24) {
        nav.classList.add("bg-paper/90", "shadow-lg", "shadow-ink/5");
        nav.classList.remove("bg-paper/40");
      } else {
        nav.classList.remove("bg-paper/90", "shadow-lg", "shadow-ink/5");
        nav.classList.add("bg-paper/40");
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* Görsel fallback'i her <img> üzerinde inline onerror ile yapılır
     (JS yüklenmeden hata tetiklenebileceği için en güvenli yöntem). */

  /* ---------- Yıl ---------- */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------- Randevu formu -> WhatsApp ---------- */
  function initForm() {
    var form = document.getElementById("randevuForm");
    if (!form) return;
    var note = document.getElementById("formNote");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var ad = (data.get("ad") || "").toString().trim();
      var tel = (data.get("tel") || "").toString().trim();
      var hizmet = (data.get("hizmet") || "").toString().trim();
      var pet = (data.get("pet") || "").toString().trim();
      var tarih = (data.get("tarih") || "").toString().trim();
      var saat = (data.get("saat") || "").toString().trim();
      var mesaj = (data.get("mesaj") || "").toString().trim();

      var lines = [
        "Merhaba Doğa Petshop 🐾, randevu talebim var:",
        "",
        "👤 Ad Soyad: " + ad,
        "📞 Telefon: " + tel,
        "✂️ Hizmet: " + hizmet,
      ];
      if (pet) lines.push("🐶 Dostum: " + pet);
      if (tarih) lines.push("📅 Tarih: " + tarih);
      if (saat) lines.push("⏰ Saat: " + saat);
      if (mesaj) lines.push("📝 Not: " + mesaj);

      var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n"));

      if (note) {
        note.classList.remove("hidden");
        note.textContent = "Talebiniz hazırlandı — WhatsApp penceresi açılıyor. Açılmazsa lütfen bize 0535 796 70 90 numarasından ulaşın.";
      }
      window.open(url, "_blank", "noopener");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMenu();
    initNavbarScroll();
    initReveal();
    initYear();
    initForm();
  });
})();

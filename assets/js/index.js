/* Rayenne Home — etkileşimler */
(function () {
     "use strict";

     const CFG = window.SITE_CONFIG || {};
     const ORNEK = new Set(CFG.ornek || []);
     const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
     const $ = (s, r = document) => r.querySelector(s);
     const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

     /* -------------------- İşletme bilgileri -------------------- */
     function applyConfig() {
          const hrefs = {
               tel: () => CFG.telefonLink && "tel:" + CFG.telefonLink,
               mailto: () => CFG.eposta && "mailto:" + CFG.eposta,
               whatsapp: () => CFG.whatsapp && "https://wa.me/" + CFG.whatsapp,
               instagram: () => CFG.instagram && "https://www.instagram.com/" + CFG.instagram + "/"
          };
          // Görünen alan adı -> "ornek" listesindeki anahtar
          const sampleKey = { telefon: "telefon", whatsappGorunen: "whatsapp", eposta: "eposta", instagramGorunen: "instagram", adres: "adres", calismaSaatleri: "calismaSaatleri" };

          $$("[data-site]").forEach(el => {
               const key = el.dataset.site;
               let val = CFG[key];
               if (key === "instagramGorunen" && CFG.instagram) val = "@" + CFG.instagram;
               if (val) el.textContent = val;

               const hrefKey = el.dataset.siteHref;
               if (hrefKey && hrefs[hrefKey]) {
                    const h = hrefs[hrefKey]();
                    if (h) el.setAttribute("href", h);
               }

               if (ORNEK.has(sampleKey[key]) && !el.nextElementSibling?.classList.contains("sample-badge")) {
                    const b = document.createElement("span");
                    b.className = "sample-badge";
                    b.textContent = "Örnek";
                    b.title = "Bu bilgi henüz doğrulanmadı (site-config.js)";
                    el.after(b);
               }
          });

          const map = $("[data-site-map]");
          if (map && CFG.haritaSorgusu) {
               map.src = "https://www.google.com/maps?q=" + encodeURIComponent(CFG.haritaSorgusu) + "&output=embed";
          }

          $$("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));
     }

     /* -------------------- Header & menü -------------------- */
     function initHeader() {
          const header = $(".header");
          const burger = $(".burger");
          const nav = $("#ana-menu");
          const mq = window.matchMedia("(max-width: 960px)");

          const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
          onScroll();
          window.addEventListener("scroll", onScroll, { passive: true });

          function setOpen(open, { focusBurger = false } = {}) {
               burger.setAttribute("aria-expanded", String(open));
               burger.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
               nav.classList.toggle("is-open", open);
               document.body.classList.toggle("menu-open", open);
               if (open) $(".nav__link", nav)?.focus();
               else if (focusBurger) burger.focus();
          }

          burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));

          nav.addEventListener("click", e => {
               if (e.target.closest("a") && mq.matches) setOpen(false);
          });

          document.addEventListener("keydown", e => {
               if (e.key === "Escape" && nav.classList.contains("is-open")) setOpen(false, { focusBurger: true });
          });

          document.addEventListener("click", e => {
               if (nav.classList.contains("is-open") && !e.target.closest(".header")) setOpen(false);
          });

          mq.addEventListener("change", () => setOpen(false));

          // Görünür bölüme göre aktif menü öğesi
          const links = $$(".nav__link");
          const sections = links.map(a => $(a.getAttribute("href"))).filter(Boolean);
          if ("IntersectionObserver" in window) {
               const io = new IntersectionObserver(entries => {
                    entries.forEach(en => {
                         if (!en.isIntersecting) return;
                         links.forEach(a => {
                              if (a.getAttribute("href") === "#" + en.target.id) a.setAttribute("aria-current", "true");
                              else a.removeAttribute("aria-current");
                         });
                    });
               }, { rootMargin: "-45% 0px -50% 0px" });
               sections.forEach(s => io.observe(s));
          }
     }

     /* -------------------- Slider -------------------- */
     function initCarousel() {
          const root = $(".carousel");
          if (!root) return;
          const slides = $$(".slide", root);
          const dots = $$(".dot", root);
          const toggleBtn = $('[data-carousel="toggle"]', root);
          const DELAY = 6500;
          let index = 0;
          let timer = null;
          let userPaused = reduceMotion.matches;
          let hoverPaused = false;

          function show(i) {
               index = (i + slides.length) % slides.length;
               slides.forEach((s, k) => {
                    const active = k === index;
                    s.classList.toggle("is-active", active);
                    s.toggleAttribute("inert", !active);
                    s.setAttribute("aria-hidden", String(!active));
               });
               dots.forEach((d, k) => {
                    d.classList.toggle("is-active", k === index);
                    if (k === index) d.setAttribute("aria-current", "true");
                    else d.removeAttribute("aria-current");
               });
          }

          function stop() {
               clearInterval(timer);
               timer = null;
          }

          function start() {
               stop();
               if (userPaused || hoverPaused || document.hidden) return;
               timer = setInterval(() => show(index + 1), DELAY);
          }

          function renderToggle() {
               toggleBtn.setAttribute("aria-label", userPaused ? "Otomatik geçişi başlat" : "Otomatik geçişi durdur");
               $("use", toggleBtn).setAttribute("href", userPaused ? "#i-play" : "#i-pause");
          }

          $('[data-carousel="prev"]', root).addEventListener("click", () => { show(index - 1); start(); });
          $('[data-carousel="next"]', root).addEventListener("click", () => { show(index + 1); start(); });
          dots.forEach((d, k) => d.addEventListener("click", () => { show(k); start(); }));
          toggleBtn.addEventListener("click", () => { userPaused = !userPaused; renderToggle(); start(); });

          root.addEventListener("keydown", e => {
               if (e.target.closest("input, textarea, select")) return;
               if (e.key === "ArrowLeft") { show(index - 1); start(); }
               if (e.key === "ArrowRight") { show(index + 1); start(); }
          });

          root.addEventListener("mouseenter", () => { hoverPaused = true; stop(); });
          root.addEventListener("mouseleave", () => { hoverPaused = false; start(); });
          root.addEventListener("focusin", () => { hoverPaused = true; stop(); });
          root.addEventListener("focusout", e => {
               if (!root.contains(e.relatedTarget)) { hoverPaused = false; start(); }
          });

          // Dokunmatik kaydırma
          let x0 = null;
          root.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
          root.addEventListener("touchend", e => {
               if (x0 === null) return;
               const dx = e.changedTouches[0].clientX - x0;
               if (Math.abs(dx) > 50) { show(index + (dx < 0 ? 1 : -1)); start(); }
               x0 = null;
          });

          document.addEventListener("visibilitychange", start);
          reduceMotion.addEventListener?.("change", e => { if (e.matches) { userPaused = true; renderToggle(); start(); } });

          show(0);
          renderToggle();
          start();
     }

     /* -------------------- "Bilgi al" -> formda ürün seçimi -------------------- */
     function initProductLinks() {
          const select = $("#f-urun");
          if (!select) return;
          document.addEventListener("click", e => {
               const a = e.target.closest("a[data-urun]");
               if (!a) return;
               const urun = a.dataset.urun;
               if (urun) {
                    const opt = Array.from(select.options).find(o => o.value === urun || o.text === urun);
                    if (opt) {
                         select.value = opt.value;
                         select.closest(".field").classList.remove("has-error");
                         $("#f-urun-hata").textContent = "";
                    }
               }
               // Kaydırma bittikten sonra ilk alana odaklan
               setTimeout(() => $("#f-ad")?.focus({ preventScroll: true }), reduceMotion.matches ? 0 : 600);
          });
     }

     /* -------------------- Form -------------------- */
     function initForm() {
          const form = $("#bilgi-formu");
          if (!form) return;
          const status = $(".form__status", form);
          const msg = $("#f-mesaj");
          const counter = $("#f-mesaj-sayac");

          const rules = {
               ad: v => {
                    if (!v) return "Lütfen adınızı ve soyadınızı yazın.";
                    if (v.length < 2) return "Ad soyad en az 2 karakter olmalı.";
                    return "";
               },
               telefon: v => {
                    if (!v) return "Size dönüş yapabilmemiz için telefon numaranızı yazın.";
                    if (/[^\d\s()+-]/.test(v)) return "Telefon numarası yalnızca rakam, boşluk, +, - ve parantez içerebilir.";
                    const digits = v.replace(/\D/g, "");
                    if (digits.length < 10 || digits.length > 13) return "Geçerli bir telefon numarası girin (ör. 0532 123 45 67).";
                    return "";
               },
               eposta: v => {
                    if (!v) return "";
                    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Geçerli bir e-posta adresi girin (ör. ad@ornek.com).";
               },
               urun: v => (v ? "" : "Lütfen ilgilendiğiniz ürünü seçin.")
          };

          function validateField(name) {
               const input = form.elements[name];
               const err = rules[name](input.value.trim());
               const field = input.closest(".field");
               field.classList.toggle("has-error", !!err);
               input.setAttribute("aria-invalid", err ? "true" : "false");
               $("#" + input.getAttribute("aria-describedby").split(" ")[0], form).textContent = err;
               return !err;
          }

          Object.keys(rules).forEach(name => {
               const input = form.elements[name];
               input.addEventListener("blur", () => { if (input.value.trim() || input.closest(".has-error")) validateField(name); });
               input.addEventListener("input", () => { if (input.closest(".has-error")) validateField(name); });
               input.addEventListener("change", () => { if (input.closest(".has-error")) validateField(name); });
          });

          msg.addEventListener("input", () => { counter.textContent = msg.value.length + " / 1000"; });

          function setStatus(type, html) {
               status.className = "form__status form__status--" + type;
               status.innerHTML = html;
               status.hidden = false;
          }

          function esc(s) {
               return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
          }

          form.addEventListener("submit", e => {
               e.preventDefault();
               const invalid = Object.keys(rules).filter(n => !validateField(n));
               if (invalid.length) {
                    setStatus("error", '<svg class="icon" aria-hidden="true"><use href="#i-info"></use></svg><p>Formu göndermeden önce işaretli alanları düzeltin.</p>');
                    form.elements[invalid[0]].focus();
                    return;
               }

               const d = Object.fromEntries(new FormData(form));
               const lines = [
                    "Merhaba, " + (CFG.firma || "Rayenne Home") + " web sitesinden yazıyorum.",
                    "",
                    "Ad Soyad: " + d.ad.trim(),
                    "Telefon: " + d.telefon.trim(),
                    d.eposta.trim() ? "E-posta: " + d.eposta.trim() : null,
                    "İlgilendiğim ürün: " + d.urun,
                    d.mesaj.trim() ? "" : null,
                    d.mesaj.trim() ? "Mesaj: " + d.mesaj.trim() : null
               ].filter(l => l !== null);
               const text = lines.join("\n");

               if (ORNEK.has("whatsapp") || !CFG.whatsapp) {
                    setStatus("info",
                         '<svg class="icon" aria-hidden="true"><use href="#i-info"></use></svg>' +
                         "<div><p><strong>Mesajınız hazır, ancak gönderilmedi.</strong> Sitedeki WhatsApp numarası henüz örnek olduğu için mesaj iletilemiyor. " +
                         "İşletme gerçek numarasını eklediğinde bu buton mesajı doğrudan WhatsApp'ta açacaktır.</p>" +
                         "<pre>" + esc(text) + "</pre>" +
                         '<button type="button" class="btn btn--ghost btn--sm" data-copy>Mesajı kopyala</button></div>');
                    const copyBtn = $("[data-copy]", status);
                    copyBtn.addEventListener("click", async () => {
                         try {
                              await navigator.clipboard.writeText(text);
                              copyBtn.textContent = "Kopyalandı";
                         } catch {
                              copyBtn.textContent = "Kopyalanamadı — metni seçip kopyalayın";
                         }
                    });
                    return;
               }

               const url = "https://wa.me/" + CFG.whatsapp + "?text=" + encodeURIComponent(text);
               // "noopener" ile window.open her zaman null döndürür; bu yüzden yedek bağlantıyı da her durumda gösteriyoruz.
               window.open(url, "_blank", "noopener");
               setStatus("success",
                    '<svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>' +
                    "<p>Mesajınız WhatsApp'ta yeni sekmede açılıyor; orada <strong>Gönder</strong> tuşuna basarak iletebilirsiniz. " +
                    'Sekme açılmadıysa <a href="' + url + '" target="_blank" rel="noopener">buraya tıklayın</a>.</p>');
          });
     }

     /* -------------------- Görünürken beliren öğeler -------------------- */
     function initReveal() {
          if (reduceMotion.matches || !("IntersectionObserver" in window)) return;
          const els = $$(".section__head, .card, .step, .about__text, .about__media, .contact__info, .contact__form-wrap, .map")
               .filter(el => el.getBoundingClientRect().top > window.innerHeight);
          els.forEach(el => el.classList.add("reveal"));
          const io = new IntersectionObserver(entries => {
               entries.forEach(en => {
                    if (en.isIntersecting) {
                         en.target.classList.add("is-visible");
                         io.unobserve(en.target);
                    }
               });
          }, { rootMargin: "0px 0px -8% 0px" });
          els.forEach(el => io.observe(el));
     }

     applyConfig();
     initHeader();
     initCarousel();
     initProductLinks();
     initForm();
     initReveal();
})();

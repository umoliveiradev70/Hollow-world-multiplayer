/**
 * ============================================================
 * CONFIGURAÇÃO DO DOWNLOAD DO LAUNCHER
 * ============================================================
 * Cole abaixo o link direto do seu instalador .exe
 * (ex: GitHub Releases, Cloudflare R2, MediaFire, Google Drive).
 */
const LAUNCHER_DOWNLOAD_URL = "https://github.com/umoliveiradev70/Hollow-world-multiplayer/releases/download/v1.0.0/BleachOnline-Instalador.exe";

/**
 * Hash SHA-256 oficial do instalador BleachOnline-Instalador.exe
 */
const LAUNCHER_SHA256 = "77C334C704F0D91241312A6F7424970DF13108F2A1CF86ED61B7CBDCFB3DF724";

/**
 * Dados das classes inspirados no Shinigami World
 */
const CLASSES_DATA = {
  ghost: {
    role: "SHINIGAMI • VANGUARD / ASSAULTER",
    atk: 92,
    spd: 86,
    def: 66,
    rei: 54,
    male: {
      name: "Ghost Blade (Masculino)",
      img: "assets/classes/ghost-male.png",
      desc: "Mestre em ataques físicos velozes e golpes críticos devastadores com sua Zanpakuto. Ideal para quem busca alto dano direto e pressão constante na linha de frente."
    },
    female: {
      name: "Ghost Blade (Feminino)",
      img: "assets/classes/ghost-female.png",
      desc: "Combatente ágil focada em precisão cirúrgica e sequências rápidas de corte. Combina alta esquiva com acertos críticos letais."
    }
  },
  spirit: {
    role: "QUINCY • SPIRIT BLADE / ATIRADOR",
    atk: 80,
    spd: 72,
    def: 88,
    rei: 74,
    male: {
      name: "Spirit Blade (Masculino)",
      img: "assets/classes/spirit-male.png",
      desc: "Equilíbrio entre força espiritual e resistência. Manipula partículas espirituais (Reishi) para disparar ataques precisos e proteger a equipe."
    },
    female: {
      name: "Spirit Blade (Feminino)",
      img: "assets/classes/spirit-female.png",
      desc: "Guardiã versátil que canaliza energia espiritual pura, oferecendo sustentação tática para o grupo e alto controle em combate."
    }
  },
  kido: {
    role: "ARRANCAR • KIDŌ / REIATSU",
    atk: 58,
    spd: 78,
    def: 62,
    rei: 96,
    male: {
      name: "Kido (Masculino)",
      img: "assets/classes/kido-male.png",
      desc: "Especialista em artes espirituais avançadas e liberações Hollow. Causa dano em área massivo à distância e controla o ritmo das batalhas com sua Reiatsu."
    },
    female: {
      name: "Kido (Feminino)",
      img: "assets/classes/kido-female.png",
      desc: "Dominadora suprema de feitiços espirituais e poder Hollow, combinando ataques devastadores de longo alcance com suporte estratégico."
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Navbar scroll state
  const navbar = document.getElementById("navbar");
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile Navigation Toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Launcher Hash Display
  const hashEl = document.getElementById("launcherHash");
  if (hashEl && LAUNCHER_SHA256) {
    hashEl.textContent = LAUNCHER_SHA256;
  }

  // 4. Launcher Download Buttons & Modal
  const downloadButtons = document.querySelectorAll(".js-download-launcher");
  const modal = document.getElementById("downloadModal");
  const modalClose = document.getElementById("modalClose");
  const modalOk = document.getElementById("modalOk");

  const closeModal = () => {
    if (modal) modal.hidden = true;
  };

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalOk) modalOk.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  downloadButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (LAUNCHER_DOWNLOAD_URL && LAUNCHER_DOWNLOAD_URL.trim() !== "") {
        const a = document.createElement("a");
        a.href = LAUNCHER_DOWNLOAD_URL;
        a.download = "BleachOnline-Instalador.exe";
        document.body.appendChild(a);
        a.click();
        a.remove();
      } else if (modal) {
        modal.hidden = false;
      }
    });
  });

  // 5. Interactive Classes Showcase
  let currentClass = "ghost";
  let currentGender = "male";

  const classTabs = document.querySelectorAll(".class-tab");
  const genderBtns = document.querySelectorAll(".gender-btn");

  const elRole = document.getElementById("classRole");
  const elName = document.getElementById("className");
  const elDesc = document.getElementById("classDesc");
  const elImage = document.getElementById("classImage");
  const elAtk = document.getElementById("statAtk");
  const elSpd = document.getElementById("statSpd");
  const elDef = document.getElementById("statDef");
  const elRei = document.getElementById("statRei");

  function renderClass() {
    if (!elRole) return;
    const data = CLASSES_DATA[currentClass];
    const variant = data[currentGender];

    elRole.textContent = data.role;
    elName.textContent = variant.name;
    elDesc.textContent = variant.desc;

    if (elImage && variant.img) {
      elImage.src = variant.img;
      elImage.alt = variant.name;
    }

    elAtk.style.width = `${data.atk}%`;
    elSpd.style.width = `${data.spd}%`;
    elDef.style.width = `${data.def}%`;
    elRei.style.width = `${data.rei}%`;
  }

  classTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      classTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      currentClass = tab.dataset.class;
      renderClass();
    });
  });

  genderBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      genderBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentGender = btn.dataset.gender;
      renderClass();
    });
  });

  // 6. LGPD / Cookie Consent Banner
  const cookieBanner = document.getElementById("cookieBanner");
  const acceptCookies = document.getElementById("acceptCookies");
  const CONSENT_KEY = "hollowworld_lgpd_consent";

  if (cookieBanner && !localStorage.getItem(CONSENT_KEY)) {
    cookieBanner.hidden = false;
  }

  if (acceptCookies && cookieBanner) {
    acceptCookies.addEventListener("click", () => {
      localStorage.setItem(CONSENT_KEY, "accepted");
      cookieBanner.hidden = true;
    });
  }
});

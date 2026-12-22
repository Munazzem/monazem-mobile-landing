(function () {
  const cfg = window.MONAZEM_MOBILE_CONFIG || {
    appVersion: "1.0.0",
    packageId: "tech.munazzem.staff",
    minAndroid: "Android 8.0+",
    apkFileName: "munazzem-staff-v1.0.0.apk",
    apkDownloadUrl: "https://munazzem.tech/downloads/munazzem-staff-v1.0.0.apk"
  };

  // 1. Sync download links and metadata from config.js
  document.querySelectorAll(".js-apk-link").forEach((el) => {
    el.setAttribute("href", cfg.apkDownloadUrl);
    if (cfg.apkFileName) {
      el.setAttribute("download", cfg.apkFileName);
    }
  });

  document.querySelectorAll(".js-version").forEach((el) => {
    el.textContent = "v" + cfg.appVersion.replace(/^v/i, "");
  });

  document.querySelectorAll(".js-package").forEach((el) => {
    el.textContent = cfg.packageId;
  });

  document.querySelectorAll(".js-android").forEach((el) => {
    el.textContent = cfg.minAndroid;
  });

  document.querySelectorAll(".js-url-text").forEach((el) => {
    el.textContent = cfg.apkDownloadUrl;
  });

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Smart device detection hint
  const deviceBanner = document.getElementById("deviceBanner");
  if (deviceBanner) {
    const ua = navigator.userAgent || "";
    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua);

    if (isAndroid) {
      deviceBanner.className = "device-banner android";
      deviceBanner.textContent = "تم التعرف على جهازك (Android) — يمكنك تحميل ملف APK وتثبيته مباشرة الآن.";
      deviceBanner.hidden = false;
    } else if (isIOS) {
      deviceBanner.className = "device-banner ios";
      deviceBanner.textContent = "ملف الـ APK مخصص لأجهزة الأندرويد؛ على الآيفون يمكنك الدخول لمنظّم عبر المتصفح.";
      deviceBanner.hidden = false;
    } else {
      deviceBanner.className = "device-banner desktop";
      deviceBanner.textContent = "تتصفح من الكمبيوتر؟ حمّل الملف وانقله لهاتفك أو امسح كود الـ QR بالأسفل.";
      deviceBanner.hidden = false;
    }
  }

  // 3. Navbar scroll state & mobile drawer
  const navbar = document.getElementById("navbar");
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 10);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Copy download URL button + toast
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  const copyBtn = document.getElementById("copyLinkBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(cfg.apkDownloadUrl);
        showToast("تم نسخ رابط تحميل منظّم موبايل بنجاح");
      } catch {
        const input = document.createElement("input");
        input.value = cfg.apkDownloadUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
        showToast("تم نسخ رابط تحميل منظّم موبايل بنجاح");
      }
    });
  }

  // Show helpful toast when user clicks download
  document.querySelectorAll(".js-apk-link").forEach((link) => {
    link.addEventListener("click", () => {
      showToast("جاري بدء تحميل منظّم موبايل (APK)...");
    });
  });

  // 5. FAQ Accordion
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (!btn || !answer) return;

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach((other) => {
        other.classList.remove("open");
        const otherBtn = other.querySelector(".faq-question");
        const otherAns = other.querySelector(".faq-answer");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        if (otherAns) otherAns.hidden = true;
      });

      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });

  // 6. Scroll reveal animation
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
})();

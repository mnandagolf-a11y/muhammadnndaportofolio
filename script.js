const NOMOR_WHATSAPP = "6283124457623";

document.addEventListener("DOMContentLoaded", () => {
  // Mengisi tahun otomatis pada footer
  const currentYearEl = document.getElementById("currentYear");
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  // 1. Mobile Navigation (Hamburger Menu)
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. Menutup menu mobile saat salah satu tautan diklik + Smooth Scrolling
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          event.preventDefault();
          targetSection.scrollIntoView({ behavior: "smooth" });
        }
      }

      // Tutup menu mobile jika sedang terbuka
      if (navMenu && navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        if (navToggle) {
          navToggle.setAttribute("aria-expanded", "false");
        }
      }
    });
  });

  // Menandai menu navbar yang aktif sesuai posisi scroll
  const sections = document.querySelectorAll("main section[id]");
  const updateActiveNav = () => {
    const scrollPosition = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  };

  // 3 & 4. Validasi Formulir Pesan dan Integrasi WhatsApp
  const messageForm = document.getElementById("messageForm");
  const formFeedback = document.getElementById("formFeedback");

  if (messageForm && formFeedback) {
    messageForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const namaInput = document.getElementById("nama");
      const judulInput = document.getElementById("judul");
      const isiInput = document.getElementById("isi");

      const nama = namaInput.value.trim();
      const judul = judulInput.value.trim();
      const isi = isiInput.value.trim();

      // Validasi: pastikan seluruh kolom tidak kosong
      if (!nama || !judul || !isi) {
        formFeedback.textContent =
          "Harap lengkapi semua kolom (Nama, Judul Pesan, dan Isi Pesan) sebelum mengirim.";
        formFeedback.className = "form-feedback error";
        return;
      }

      // Menyusun teks pesan agar aman untuk URL menggunakan encodeURIComponent
      const teksPesan =
        `Halo Muhammad Nanda,\n\n` +
        `Nama: ${nama}\n` +
        `Judul: ${judul}\n` +
        `Pesan:\n${isi}`;

      const urlWhatsApp = `https://wa.me/${NOMOR_WHATSAPP}?text=${encodeURIComponent(teksPesan)}`;

      formFeedback.textContent =
        "Pesan valid! Membuka WhatsApp... Silakan tekan tombol Kirim di aplikasi WhatsApp.";
      formFeedback.className = "form-feedback success";

      // Membuka WhatsApp di tab baru
      window.open(urlWhatsApp, "_blank", "noopener,noreferrer");
      messageForm.reset();
    });
  }

  // 5. Scroll Animation menggunakan IntersectionObserver
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    // Fallback jika browser tidak mendukung IntersectionObserver
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // 6. Tombol Back to Top
  const backToTopBtn = document.getElementById("backToTop");
  const toggleBackToTop = () => {
    if (!backToTopBtn) return;
    if (window.scrollY > 300) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  };

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  window.addEventListener("scroll", () => {
    updateActiveNav();
    toggleBackToTop();
  });

  // Jalankan sekali saat halaman pertama kali dimuat
  updateActiveNav();
  toggleBackToTop();
});
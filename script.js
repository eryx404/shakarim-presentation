// ========================================================
// ШӘКӘРІМ ҚҰДАЙБЕРДІҰЛЫ — 8-СЫНЫП ПРЕЗЕНТАЦИЯСЫ
// Навигация, пернетақта батырмалары, толық экран режимі
// ========================================================

document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  const totalSlides = slides.length;
  let currentSlide = 1;

  // DOM элементтері
  const slideIndicator = document.getElementById("slide-indicator");
  const progressBar = document.getElementById("progress-bar");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const dotsContainer = document.getElementById("dots-container");
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const btnOverview = document.getElementById("btn-overview");
  const overviewModal = document.getElementById("overview-modal");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const modalSlideList = document.getElementById("modal-slide-list");

  // Слайд тақырыптары (шолу терезесі үшін)
  const slideTitles = [
    "1. Титул: Шәкәрім Құдайбердіұлы шығармашылығы",
    "2. Ой қозғау: Заман сыны және интерактивті квиз",
    "3. Шәкәрім өмірі мен даналық баспалдақтары",
    "4. «Жастарға» өлеңінің идеялық-пәлсапалық өзегі",
    "5. Өлең мазмұнына 4 тармақты толық жоспар",
    "6. «Жастарға» өлеңіне құрылымдық талдау (кесте)",
    "7. Сөздікпен жұмыс және көркемдік ерекшеліктер",
    "8. Ой толғау: «Кімнің алдында борыштармыз?»",
    "9. Шәкәрім туралы ғалымдардың ой-пікірлері",
    "10. Бағалау, эссе критерийлері және рефлексия"
  ];

  // Нүктелерді (dots) және шолу тізімін құру
  slides.forEach((_, idx) => {
    const dot = document.createElement("div");
    dot.className = "dot" + (idx === 0 ? " active" : "");
    dot.addEventListener("click", () => goToSlide(idx + 1));
    dotsContainer.appendChild(dot);

    const navItem = document.createElement("div");
    navItem.className = "slide-nav-item" + (idx === 0 ? " active" : "");
    navItem.innerHTML = `<span>${slideTitles[idx]}</span><span style="color:#0284c7; font-weight:700;">#${idx + 1}</span>`;
    navItem.addEventListener("click", () => {
      goToSlide(idx + 1);
      overviewModal.classList.remove("active");
    });
    modalSlideList.appendChild(navItem);
  });

  function updateSlideUI() {
    slides.forEach((s, idx) => {
      s.classList.toggle("active", idx + 1 === currentSlide);
    });

    slideIndicator.textContent = `${currentSlide} / ${totalSlides}`;
    progressBar.style.width = `${(currentSlide / totalSlides) * 100}%`;

    btnPrev.disabled = currentSlide === 1;
    btnNext.textContent = currentSlide === totalSlides ? "Аяқтау ✔" : "Келесі →";

    // Нүктелерді жаңарту
    const dots = dotsContainer.querySelectorAll(".dot");
    dots.forEach((d, idx) => {
      d.classList.toggle("active", idx + 1 === currentSlide);
    });

    // Модальді тізімді жаңарту
    const navItems = modalSlideList.querySelectorAll(".slide-nav-item");
    navItems.forEach((item, idx) => {
      item.classList.toggle("active", idx + 1 === currentSlide);
    });
  }

  function goToSlide(n) {
    if (n >= 1 && n <= totalSlides) {
      currentSlide = n;
      updateSlideUI();
    }
  }

  function nextSlide() {
    if (currentSlide < totalSlides) {
      goToSlide(currentSlide + 1);
    }
  }

  function prevSlide() {
    if (currentSlide > 1) {
      goToSlide(currentSlide - 1);
    }
  }

  // Батырма оқиғалары
  btnNext.addEventListener("click", nextSlide);
  btnPrev.addEventListener("click", prevSlide);

  // Пернетақта арқылы басқару (Электронды тақтаға ыңғайлы)
  document.addEventListener("keydown", (e) => {
    if (overviewModal.classList.contains("active")) {
      if (e.key === "Escape") overviewModal.classList.remove("active");
      return;
    }
    if (["ArrowRight", "Space", "PageDown"].includes(e.code) || e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    } else if (["ArrowLeft", "PageUp"].includes(e.code) || e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    } else if (e.key >= "1" && e.key <= "9") {
      goToSlide(parseInt(e.key));
    } else if (e.key === "0") {
      goToSlide(10);
    }
  });

  // Толық экран
  btnFullscreen.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

  // Шолу модалі
  btnOverview.addEventListener("click", () => {
    overviewModal.classList.add("active");
  });

  btnCloseModal.addEventListener("click", () => {
    overviewModal.classList.remove("active");
  });

  overviewModal.addEventListener("click", (e) => {
    if (e.target === overviewModal) {
      overviewModal.classList.remove("active");
    }
  });

  updateSlideUI();
});

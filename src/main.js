document.querySelectorAll("[data-copyright-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const proof = document.querySelector(".proof");

if (proof && window.Swiper) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const proofSwiper = new window.Swiper(proof, {
    allowTouchMove: false,
    simulateTouch: false,
    autoplay: reduceMotion.matches
      ? false
      : {
          delay: 8000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
    effect: "fade",
    fadeEffect: { crossFade: true },
    loop: true,
    pagination: {
      clickable: true,
      el: proof.querySelector(".swiper-pagination"),
    },
    speed: reduceMotion.matches ? 0 : 800,
    a11y: {
      paginationBulletMessage: "Show quote {{index}}",
    },
  });

  reduceMotion.addEventListener("change", () => {
    if (reduceMotion.matches) {
      proofSwiper.autoplay.stop();
      proofSwiper.params.speed = 0;
      return;
    }

    proofSwiper.params.speed = 800;
    proofSwiper.autoplay.start();
  });
}

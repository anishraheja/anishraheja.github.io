(() => {
  const driftImages = document.querySelectorAll(".drift-image");
  let ticking = false;

  function applyDrift() {
    const viewportHeight = window.innerHeight;

    driftImages.forEach((img) => {
      const rect = img.getBoundingClientRect();
      const elementMiddle = rect.top + rect.height / 2;
      const distanceFromCenter = elementMiddle - viewportHeight / 2;
      const speed = parseFloat(img.dataset.drift) || 0.3;
      const yOffset = -(distanceFromCenter * speed);

      const needsCenterX =
        img.classList.contains("hero-character") ||
        img.classList.contains("about-character");

      img.style.transform = needsCenterX
        ? `translateX(-50%) translateY(${yOffset}px)`
        : `translateY(${yOffset}px)`;
    });

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(applyDrift);
      ticking = true;
    }
  });

  // Confetti on nav link hover
  const confettiColors = ["#2ec4b6", "#ffffff", "#f0dcc8"];
  const navLinks = document.querySelectorAll(".nav-link-custom");

  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", (e) => {
      const rect = link.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      for (let i = 0; i < 12; i++) {
        createConfettiPiece(centerX, centerY);
      }
    });
  });

  function createConfettiPiece(x, y) {
    const piece = document.createElement("span");
    piece.classList.add("confetti-piece");

    const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    const size = Math.random() * 5 + 3;
    const angle = Math.random() * 360;
    const distance = Math.random() * 50 + 20;
    const dx = Math.cos((angle * Math.PI) / 180) * distance;
    const dy = Math.sin((angle * Math.PI) / 180) * distance;
    const rotation = Math.random() * 360;
    const duration = Math.random() * 400 + 400;
    const shape = Math.random() > 0.5 ? "50%" : "2px";

    piece.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border-radius: ${shape};
      pointer-events: none;
      z-index: 9999;
      opacity: 1;
      transform: translate(0, 0) rotate(0deg);
      transition: transform ${duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94),
                  opacity ${duration}ms ease;
    `;

    document.body.appendChild(piece);

    requestAnimationFrame(() => {
      piece.style.transform = `translate(${dx}px, ${dy}px) rotate(${rotation}deg)`;
      piece.style.opacity = "0";
    });

    setTimeout(() => piece.remove(), duration + 50);
  }
})();

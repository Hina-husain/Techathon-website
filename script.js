/**
 * Techathon Master Interactions
 * Ball moves to edges and peeks out (half visible)
 */

const ball = document.getElementById("ball");
const xSign = document.getElementById("xSign");
const xText = document.getElementById("xText");
const xSection = document.querySelector(".x-section");
const scatterItems = document.querySelectorAll(".scatter-item");

function handleInteractions() {
  if (!ball) return;

  const scrollY = window.scrollY;
  const vh = window.innerHeight;

  // ==========================================
  // 1. BALL MOVEMENT LOGIC (EDGES & SCALING)
  // ==========================================
  
  if (scrollY < 700) {
    // Hero: Center
    ball.style.opacity = "1";
    ball.style.left = "50%";
    ball.style.top = "10%";
    ball.style.transform = "translateX(-50%) scale(1)";
  } 
  else if (scrollY < 1500) {
    // Section 2: Half visible on Right edge
    ball.style.opacity = "1";
    ball.style.left = "100%"; // Bilkul right par le gaye
    ball.style.top = "25%";
    ball.style.transform = "translateX(-40%) scale(0.9)"; // 40% bahar, 60% andar
  } 
  else if (scrollY < 2400) {
    // Section 3: Half visible on Left edge
    ball.style.opacity = "1";
    ball.style.left = "0%"; // Bilkul left par le gaye
    ball.style.top = "50%";
    ball.style.transform = "translateX(-60%) scale(0.8)"; // Half bahar nikal di
    
    // Trigger Scatter Images
    scatterItems.forEach((item) => item.classList.add("active"));
  } 
  else if (scrollY < 3100) {
    // Transitioning back to center or fading out
    ball.style.left = "50%";
    ball.style.opacity = "0.3";
    ball.style.transform = "translateX(-50%) scale(0.4)";
  }
  else {
    // Ball disappears for X-Sign expansion
    ball.style.opacity = "0";
    ball.style.transform = "translateX(-50%) scale(0)";
  }

  // ==========================================
  // 2. X-SIGN EXPANSION LOGIC
  // ==========================================

  if (xSection && xSign) {
    const sectionTop = xSection.offsetTop;
    const sectionHeight = xSection.offsetHeight;

    if (scrollY >= sectionTop - vh && scrollY <= sectionTop + sectionHeight) {
      let progress = (scrollY - sectionTop) / (sectionHeight - vh);
      progress = Math.min(Math.max(progress, 0), 1);

      const rotation = progress * 180;
      const scale = 1 + (progress * 80);

      xSign.style.transform = `rotate(${45 + rotation}deg) scale(${scale})`;

      if (xText) {
        if (progress > 0.6) {
          xText.style.opacity = "1";
          xText.style.transform = "translateY(0) scale(1)";
          xText.style.pointerEvents = "all";
        } else {
          xText.style.opacity = "0";
          xText.style.transform = "translateY(50px) scale(0.9)";
          xText.style.pointerEvents = "none";
        }
      }
    }
  }
}

// Optimization: RequestAnimationFrame for ultra-smoothness
window.addEventListener("scroll", () => {
  window.requestAnimationFrame(handleInteractions);
});

// Pop-up animation for showcase images on scroll
const popTargets = document.querySelectorAll("[data-pop='1']");
const popObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("pop-in");
    });
  },
  { threshold: 0.2 }
);

popTargets.forEach((el) => popObserver.observe(el));

window.addEventListener("DOMContentLoaded", handleInteractions);
window.addEventListener("resize", handleInteractions);

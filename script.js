const EMAIL = "contact@fitarcade.app";

// Copy email buttons
document.querySelectorAll("[data-copy-email]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const toast = document.getElementById("copy-toast");
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = EMAIL;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      const orig = btn.textContent;
      btn.textContent = "Copied ✓";
      if (toast) toast.textContent = `${EMAIL} copied to clipboard.`;
      setTimeout(() => {
        btn.textContent = orig;
      }, 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  });
});

// Interactive 5-Game Spotlight Modal
const modal = document.getElementById("game-modal");
const modalImg = document.getElementById("modal-img");
const modalMove = document.getElementById("modal-move");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");

function closeModal() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".game-card").forEach((card) => {
  card.addEventListener("click", () => {
    if (!modal) return;
    modalImg.src = card.dataset.img;
    modalImg.alt = card.dataset.name;
    modalMove.textContent = card.dataset.move;
    modalTitle.textContent = card.dataset.name;
    modalDesc.textContent = card.dataset.detail;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

document.getElementById("modal-close")?.addEventListener("click", closeModal);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Gentle scroll-reveal observer
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("visible"));
}

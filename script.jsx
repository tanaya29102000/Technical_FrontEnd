document.addEventListener("DOMContentLoaded", () => {
  const boxes = document.querySelectorAll(".box");

  boxes.forEach((box) => {
    // Toggle expand on click
    box.addEventListener("click", () => {
      const expanded = box.classList.contains("expanded");
      document.querySelectorAll(".box").forEach((b) => {
        b.classList.remove("expanded", "small", "medium", "large");
        b.setAttribute("aria-expanded", "false");
      });
      if (!expanded) {
        box.classList.add("expanded");
        box.setAttribute("aria-expanded", "true");
      }
    });

    // Color change
    box.querySelectorAll(".swatch").forEach((swatch) => {
      swatch.addEventListener("click", (e) => {
        e.stopPropagation();
        box.style.background = swatch.dataset.color;
      });
    });

    // Size change
    box.querySelectorAll(".sizes button").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        box.classList.remove("small", "medium", "large");
        box.classList.add(btn.dataset.size);
      });
    });
  });

  // Close box on outside click
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".box")) {
      boxes.forEach((b) => {
        b.classList.remove("expanded", "small", "medium", "large");
        b.setAttribute("aria-expanded", "false");
      });
    }
  });

  // Keyboard accessibility
  boxes.forEach((box) => {
    box.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        box.click();
      } else if (e.key === "Escape") {
        box.classList.remove("expanded", "small", "medium", "large");
        box.setAttribute("aria-expanded", "false");
      }
    });
  });
});

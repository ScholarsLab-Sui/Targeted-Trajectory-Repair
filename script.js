document.addEventListener("DOMContentLoaded", () => {
  // Generic tab switcher scoped to each .tab-group container
  document.querySelectorAll(".tab-group").forEach((group) => {
    const buttons = group.querySelectorAll(".tab-btn");
    const panels = group.querySelectorAll(".tab-panel");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        buttons.forEach((b) => b.classList.remove("active"));
        panels.forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        const activePanel = group.querySelector(`[data-panel="${target}"]`);
        if (activePanel) {
          activePanel.classList.add("active");
        }
      });
    });
  });

  // Copy BibTeX button
  const copyBtn = document.getElementById("copy-bibtex-btn");
  const bibEl = document.getElementById("bibtex-code");
  if (copyBtn && bibEl) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(bibEl.textContent.trim());
        const prev = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = prev;
        }, 1600);
      } catch {
        copyBtn.textContent = "Select & Copy";
      }
    });
  }
});

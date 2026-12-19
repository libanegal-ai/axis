const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && dialog?.open) dialog.close();
  });

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
});

const dialog = document.querySelector(".access-dialog");
const openButtons = document.querySelectorAll(".js-open-access");
const closeButton = document.querySelector(".dialog-close");

openButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (dialog) {
      dialog.showModal();
    } else {
      window.location.href = "./index.html#access";
    }
  });
});

closeButton?.addEventListener("click", () => dialog?.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const accessForm = document.querySelector(".access-form");
accessForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = accessForm.querySelector(".form-result");
  const submitButton = accessForm.querySelector("button[type='submit']");
  const formData = new FormData(accessForm);
  const subject = encodeURIComponent(`AXIS access request - ${formData.get("organization")}`);
  const body = encodeURIComponent([
    `Work email: ${formData.get("email")}`,
    `Organization: ${formData.get("organization")}`,
    `Interest: ${formData.get("interest")}`
  ].join("\n"));
  submitButton.disabled = true;
  submitButton.firstChild.textContent = "Open email ";
  result.textContent = "Opening your email client to send the request.";
  window.location.href = `mailto:hello@axis.global?subject=${subject}&body=${body}`;
  window.setTimeout(() => {
    submitButton.disabled = false;
    submitButton.firstChild.textContent = "Submit request ";
  }, 1200);
});

const regionNodes = document.querySelectorAll(".node");
const regionStatus = document.querySelector(".panel-status-a");

regionNodes.forEach((node) => {
  node.addEventListener("click", () => {
    regionNodes.forEach((item) => item.classList.remove("active"));
    node.classList.add("active");
    if (!regionStatus) return;
    regionStatus.querySelector("div small").textContent = "ACTIVE MARKET";
    regionStatus.querySelector("div strong").textContent = node.dataset.region;
    regionStatus.querySelector(":scope > span").textContent = node.dataset.index;
  });
});

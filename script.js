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
  submitButton.disabled = true;
  submitButton.firstChild.textContent = "Request received ";
  result.textContent = "We will contact you with your AXIS access.";
  accessForm.reset();
  window.setTimeout(() => {
    dialog?.close();
    submitButton.disabled = false;
    submitButton.firstChild.textContent = "Submit request ";
  }, 1800);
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

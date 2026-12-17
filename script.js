const ACCESS_PASSWORD = "121725";
const gate = document.getElementById("gate");
const home = document.getElementById("home");
const passwordForm = document.getElementById("password-form");
const passwordInput = document.getElementById("password");
const passwordError = document.getElementById("password-error");
const mailboxButton = document.getElementById("mailbox-button");
const letterDialog = document.getElementById("letter-dialog");
const memoryDialog = document.getElementById("memory-dialog");
const memoryTitle = document.getElementById("memory-title");
const memoryCaption = document.getElementById("memory-caption");
const memoryPlaceholder = document.getElementById("memory-placeholder");
const photoGrid = document.getElementById("photo-grid");
const memoryCards = Array.from(photoGrid.querySelectorAll(".photo-card"));
const memories = memoryCards.map((card) => {
  const imageName = card.dataset.photo.trim();
  return {
    name: card.dataset.memoryTitle,
    art: card.dataset.memoryArt,
    color: card.dataset.memoryColor,
    photo: imageName ? `Images/${imageName}` : ""
  };
});

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (passwordInput.value.trim() !== ACCESS_PASSWORD) {
    passwordError.textContent = "That date doesn’t look quite right. Try again, my love ♡";
    passwordInput.setAttribute("aria-invalid", "true");
    passwordInput.select();
    return;
  }
  passwordError.textContent = "";
  passwordInput.removeAttribute("aria-invalid");
  gate.classList.add("is-hidden");
  home.classList.remove("is-hidden");
  home.classList.remove("has-entered");
  requestAnimationFrame(() => home.classList.add("has-entered"));
  window.scrollTo({ top: 0, behavior: "smooth" });
});

passwordInput.addEventListener("input", () => {
  passwordError.textContent = "";
  passwordInput.removeAttribute("aria-invalid");
});

document.getElementById("lock-button").addEventListener("click", () => {
  home.classList.add("is-hidden");
  gate.classList.remove("is-hidden");
  passwordInput.value = "";
  passwordInput.focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function showLetter() {
  letterDialog.showModal();
}

mailboxButton.addEventListener("click", () => {
  if (mailboxButton.classList.contains("is-opening")) return;
  mailboxButton.classList.add("is-opening");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.setTimeout(() => {
    showLetter();
    mailboxButton.classList.remove("is-opening");
  }, reducedMotion ? 30 : 1050);
});

document.getElementById("close-letter").addEventListener("click", () => letterDialog.close());
letterDialog.addEventListener("click", (event) => {
  if (event.target === letterDialog) letterDialog.close();
});

function openMemory(index) {
  const memory = memories[index];
  memoryDialog.style.setProperty("--tile-bg", memory.color);
  memoryTitle.textContent = memory.name;
  memoryCaption.textContent = memory.name;
  memoryPlaceholder.textContent = memory.art;
  memoryPlaceholder.classList.toggle("has-photo", Boolean(memory.photo));
  memoryPlaceholder.style.backgroundImage = memory.photo ? `url("${memory.photo}")` : "";
  memoryDialog.showModal();
}

document.getElementById("close-memory").addEventListener("click", () => memoryDialog.close());
memoryDialog.addEventListener("click", (event) => {
  if (event.target === memoryDialog) memoryDialog.close();
});

memoryCards.forEach((card, index) => {
  const memory = memories[index];
  const image = card.querySelector(".photo-image");
  image.style.setProperty("--tile-bg", memory.color);
  if (memory.photo) {
    image.style.backgroundImage = `url("${memory.photo}")`;
    card.classList.add("has-photo");
  }
  card.addEventListener("click", () => openMemory(index));
});

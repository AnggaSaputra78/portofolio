// ==========================
// Typing Effect
// ==========================
const typingElement = document.querySelector(".typing");
const textArray = ["Ludfi Dwi Septanto Rinaidi Angga Saputra", "Web Developer", "Mahasiswa Teknik Informatika"];
let textIndex = 0;
let charIndex = 0;

function type() {
  if (charIndex < textArray[textIndex].length) {
    typingElement.textContent += textArray[textIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, 150);
  } else {
    setTimeout(erase, 1500);
  }
}

function erase() {
  if (charIndex > 0) {
    typingElement.textContent = textArray[textIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, 100);
  } else {
    textIndex = (textIndex + 1) % textArray.length;
    setTimeout(type, 200);
  }
}
document.addEventListener("DOMContentLoaded", type);

// ==========================
// Dark Mode Toggle
// ==========================
const toggleMode = document.getElementById("toggle-mode");
toggleMode.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// ==========================
// Scroll Animation
// ==========================
const sections = document.querySelectorAll(".section");
window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const pos = sec.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      sec.classList.add("show");
    }
  });
});

// ==========================
// Form Handling (localStorage)
// ==========================
const form = document.getElementById("contactForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const contactData = { name, email, message };
  localStorage.setItem("contactForm", JSON.stringify(contactData));

  alert("Pesan berhasil disimpan di localStorage!");
  form.reset();
});

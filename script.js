// Contact form validation
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formMsg.textContent = "⚠ Please fill all fields.";
    formMsg.style.color = "red";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    formMsg.textContent = "⚠ Please enter a valid email.";
    formMsg.style.color = "red";
    return;
  }

  formMsg.textContent = "✅ Thank you! Your message has been sent.";
  formMsg.style.color = "green";
  form.reset();
});

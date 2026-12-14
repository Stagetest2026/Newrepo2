const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = form.elements.email;

  if (!email.value || !email.checkValidity()) {
    status.textContent = "Please enter a valid work email.";
    status.classList.add("error");
    email.focus();
    return;
  }

  status.classList.remove("error");
  status.textContent = "Thanks! We will be in touch soon.";
  form.reset();
});

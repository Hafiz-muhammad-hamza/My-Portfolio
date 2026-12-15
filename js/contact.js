/* =============== EMAILJS INITIALIZATION ================ */
emailjs.init({
  publicKey: "KxjyefxpLSopAM69P",
});

/* =============== CONTACT FORM ================ */
const contactForm = document.getElementById("contactForm");
const contactSubmit = document.getElementById("contactSubmit");
const formStatus = document.getElementById("formStatus");

/* =============== FORM SUBMISSION ================ */
contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  /* =============== SPAM CHECK ================ */
  const website = contactForm.elements.website.value;
  if (website.trim() !== "") return;
  /* =============== BUTTON LOADING ================ */
  contactSubmit.disabled = true;
  contactSubmit.innerHTML = `
    <i class="fa-solid fa-spinner fa-spin"></i>
    <span>Sending...</span>
  `;
  formStatus.textContent = "";
  formStatus.className = "hx-form-status";

  try {
    /* =============== SEND EMAIL ================ */
    await emailjs.sendForm("service_jioii3x", "template_w8df22n", contactForm);
    /* =============== SUCCESS MESSAGE ================ */
    formStatus.textContent = "Your message has been sent successfully!";
    formStatus.classList.add("success");
    contactForm.reset();
  } catch (error) {
    /* =============== ERROR MESSAGE ================ */
    console.error("EmailJS Error:", error);
    formStatus.textContent = "Message could not be sent. Please try again.";
    formStatus.classList.add("error");
  } finally {
    /* =============== RESET BUTTON ================ */
    contactSubmit.disabled = false;
    contactSubmit.innerHTML = `
      <i class="fa-solid fa-paper-plane"></i>
      <span>Send Message</span>
    `;
  }
});

// =========== Copy Email ========== //
function copyEmail() {
  navigator.clipboard
    .writeText("hafizhamzaashraf295@gmail.com")
    .then(() => {
      alert("Email Address Copied Successfully!");
    })
    .catch(() => {
      alert("Email Copy Failed!");
    });
}
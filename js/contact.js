/* 
=========================================
  ROYAL CHALLENGERS BENGALURU - CONTACT
  FAQs Accordion & Form Controller
=========================================
*/

document.addEventListener("DOMContentLoaded", () => {
  initFAQs();
  initContactForm();
});

/* --- FAQs Accordion Toggles --- */
function initFAQs() {
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach(q => {
    q.addEventListener("click", () => {
      const parent = q.parentElement;
      const isOpen = parent.classList.contains("active");

      // Close all other items first
      document.querySelectorAll(".faq-item").forEach(item => {
        item.classList.remove("active");
      });

      // Toggle current item
      if (!isOpen) {
        parent.classList.add("active");
      }
    });
  });
}

/* --- Contact Form Validation & Submission --- */
function initContactForm() {
  const form = document.getElementById("rcb-contact-form");
  const successModal = document.getElementById("success-modal");
  const successClose = document.getElementById("success-modal-close");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject = document.getElementById("contact-subject").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    // Basic Validation
    if (name === "" || email === "" || subject === "" || message === "") {
      alert("🔴 Please fill in all fields!");
      return;
    }

    if (!validateEmail(email)) {
      alert("🔴 Please enter a valid email address!");
      return;
    }

    // Trigger Success Modal
    if (successModal) {
      successModal.classList.add("active");
    }

    // Reset Form
    form.reset();
  });

  // Success Modal Close Handler
  if (successClose && successModal) {
    successClose.addEventListener("click", () => {
      successModal.classList.remove("active");
    });

    successModal.addEventListener("click", (e) => {
      if (e.target === successModal) {
        successModal.classList.remove("active");
      }
    });
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
  }
}

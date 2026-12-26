// 1. Mobile Hamburger Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuBtn.classList.toggle("is-open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuBtn.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNav.classList.contains("open")) {
      mainNav.classList.remove("open");
      menuBtn.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.focus();
    }
  });
}

// 2. Automatic Active Page Highlight (Header & Footer)
const currentFile = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("#mainNav a, .footer-links a").forEach((link) => {
  if (link.getAttribute("href") === currentFile) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

// 3. Automatic Footer Copyright Year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// 4. Fake Demo Contact Links (WhatsApp, Call, Email)
const waLink = document.getElementById("whatsappBtn") || document.querySelector(".btn-whatsapp");
const callLink = document.getElementById("callBtn") || document.querySelector(".btn-call");
const mailLink = document.getElementById("emailBtn") || document.querySelector(".btn-email");

if (waLink) {
  const fakePhoneDigits = "2348000000000";
  const demoMessage = "Hello Dave’s Rental, I’d like to check availability for a sedan in Awka.";
  waLink.href = `https://wa.me/${fakePhoneDigits}?text=${encodeURIComponent(demoMessage)}`;
}

if (callLink) {
  callLink.href = "tel:+2348000000000";
}

if (mailLink) {
  const fakeEmail = "davesrental@example.com";
  const subject = "Rental Enquiry — Dave’s Rental";
  const body = "Hello Dave’s Rental,\n\nI would like to check rates and availability.\n\nThank you.";
  mailLink.href = `mailto:${fakeEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// 5. FAQ Accordion & Live Keyword Filter
const faqList = document.getElementById("faqList");
const faqFilter = document.getElementById("faqFilter");
const faqEmpty = document.getElementById("faqEmpty");

if (faqList) {
  const faqButtons = faqList.querySelectorAll(".faq-question");

  faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const isExpanded = button.getAttribute("aria-expanded") === "true";

      faqButtons.forEach((otherBtn) => {
        otherBtn.setAttribute("aria-expanded", "false");
        const otherIcon = otherBtn.querySelector(".faq-icon");
        if (otherIcon) otherIcon.textContent = "+";
        const otherPanel = document.getElementById(otherBtn.getAttribute("aria-controls"));
        if (otherPanel) otherPanel.hidden = true;
      });

      if (!isExpanded) {
        button.setAttribute("aria-expanded", "true");
        const icon = button.querySelector(".faq-icon");
        if (icon) icon.textContent = "−";
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        if (panel) panel.hidden = false;
      }
    });
  });

  if (faqFilter) {
    faqFilter.addEventListener("input", () => {
      const query = faqFilter.value.trim().toLowerCase();
      let visibleCount = 0;

      faqList.querySelectorAll(".faq-item").forEach((item) => {
        const matches = item.textContent.toLowerCase().includes(query);
        item.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      if (faqEmpty) {
        faqEmpty.hidden = visibleCount > 0;
      }
    });
  }
}

// 6. Enquiry Form Validation (Demonstration Only - No Data Stored)
const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {
  const fields = {
    custName: document.getElementById("custName"),
    custEmail: document.getElementById("custEmail"),
    custPhone: document.getElementById("custPhone"),
    serviceType: document.getElementById("serviceType"),
    custMessage: document.getElementById("custMessage"),
  };
  const successBanner = document.getElementById("formSuccess");

  function setError(inputEl, message) {
    const errorEl = document.getElementById(`${inputEl.id}Error`);
    inputEl.classList.add("is-invalid");
    inputEl.setAttribute("aria-invalid", "true");
    if (errorEl) errorEl.textContent = message;
  }

  function clearError(inputEl) {
    const errorEl = document.getElementById(`${inputEl.id}Error`);
    inputEl.classList.remove("is-invalid");
    inputEl.removeAttribute("aria-invalid");
    if (errorEl) errorEl.textContent = "";
  }

  function validateForm() {
    let isValid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneDigits = fields.custPhone.value.replace(/\D/g, "");

    if (fields.custName.value.trim().length < 2) {
      setError(fields.custName, "Please enter your full name (at least 2 characters).");
      isValid = false;
    } else {
      clearError(fields.custName);
    }

    if (!emailPattern.test(fields.custEmail.value.trim())) {
      setError(fields.custEmail, "Please enter a valid email address (e.g. name@example.com).");
      isValid = false;
    } else {
      clearError(fields.custEmail);
    }

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setError(fields.custPhone, "Please enter a valid phone number (10 to 15 digits).");
      isValid = false;
    } else {
      clearError(fields.custPhone);
    }

    if (fields.serviceType.value === "") {
      setError(fields.serviceType, "Please choose a Dave’s Rental service.");
      isValid = false;
    } else {
      clearError(fields.serviceType);
    }

    if (fields.custMessage.value.trim().length < 10) {
      setError(fields.custMessage, "Please enter a brief message (at least 10 characters).");
      isValid = false;
    } else {
      clearError(fields.custMessage);
    }

    return isValid;
  }

  Object.values(fields).forEach((inputEl) => {
    inputEl.addEventListener("input", () => clearError(inputEl));
    inputEl.addEventListener("change", () => clearError(inputEl));
  });

  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    successBanner.hidden = true;

    if (!validateForm()) {
      const firstInvalid = enquiryForm.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const submittedName = fields.custName.value.trim();
    const submittedService = fields.serviceType.value;

    successBanner.textContent = `Demo confirmation: Thank you, ${submittedName}! Your "${submittedService}" enquiry passed validation. (No data was stored.)`;
    successBanner.hidden = false;
    enquiryForm.reset();
        successBanner.textContent = `Demo confirmation: Thank you, ${submittedName}! Your "${submittedService}" enquiry passed validation. (No data was stored.)`;
    successBanner.hidden = false;
    enquiryForm.reset();
  });
}

// 7. Booking Request Form Validation (#contactForm - Demonstration Only)
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const bookFields = {
    fullName: document.getElementById("fullName"),
    phone: document.getElementById("phone"),
    vehicleChoice: document.getElementById("vehicleChoice"),
    pickupDate: document.getElementById("pickupDate"),
  };
  const bookingSuccess = document.getElementById("bookingSuccess");

  function setBookError(inputEl, message) {
    const errorEl = document.getElementById(`${inputEl.id}Error`);
    inputEl.classList.add("is-invalid");
    inputEl.setAttribute("aria-invalid", "true");
    if (errorEl) errorEl.textContent = message;
  }

  function clearBookError(inputEl) {
    const errorEl = document.getElementById(`${inputEl.id}Error`);
    inputEl.classList.remove("is-invalid");
    inputEl.removeAttribute("aria-invalid");
    if (errorEl) errorEl.textContent = "";
  }

  Object.values(bookFields).forEach((el) => {
    el.addEventListener("input", () => clearBookError(el));
    el.addEventListener("change", () => clearBookError(el));
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    bookingSuccess.hidden = true;
    let isValid = true;

    const phoneDigits = bookFields.phone.value.replace(/\D/g, "");

    if (bookFields.fullName.value.trim().length < 2) {
      setBookError(bookFields.fullName, "Please enter your full name (at least 2 characters).");
      isValid = false;
    } else {
      clearBookError(bookFields.fullName);
    }

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setBookError(bookFields.phone, "Please enter a valid phone number (10 to 15 digits).");
      isValid = false;
    } else {
      clearBookError(bookFields.phone);
    }

    if (bookFields.vehicleChoice.value === "") {
      setBookError(bookFields.vehicleChoice, "Please choose a vehicle class.");
      isValid = false;
    } else {
      clearBookError(bookFields.vehicleChoice);
    }

    if (bookFields.pickupDate.value === "") {
      setBookError(bookFields.pickupDate, "Please select a pickup date.");
      isValid = false;
    } else {
      clearBookError(bookFields.pickupDate);
    }

    if (!isValid) {
      const firstInvalid = contactForm.querySelector(".is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const driverName = bookFields.fullName.value.trim();
    const chosenCar = bookFields.vehicleChoice.value;
    const chosenDate = bookFields.pickupDate.value;

    bookingSuccess.textContent = `Demo Booking Confirmed: Thank you, ${driverName}! Request logged for a ${chosenCar} on ${chosenDate}. (No data was stored.)`;
    bookingSuccess.hidden = false;
    contactForm.reset();
  });
}

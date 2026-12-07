const Validate = {

  /* 1. REQUIRED: true when the field has no text (spaces only counts as empty) */
  isEmpty(value) {
    return String(value).trim() === "";
  },

  /* Email must look like name@domain.ext */
  isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim());
  },

  /* 2. NUMBER IN RANGE: whole number between min and max (inclusive) */
  inRange(value, min, max) {
    const num = Number(value);
    return String(value).trim() !== "" && Number.isInteger(num) && num >= min && num <= max;
  },

  /* 3. SPECIFIC VALUE: text must match an exact format (e.g. 16 digit card number) */
  matchesPattern(value, regex) {
    return regex.test(String(value).trim());
  },

  /* 3. SPECIFIC VALUE: two values must be identical (e.g. confirm email) */
  equals(a, b) {
    return String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
  },

  /* Show an error message, highlight the bad field and move focus to it.
     Always returns false so a validator can simply:  return Validate.fail(...) */
  fail(field, feedback, message) {
    this.clearErrors(feedback.closest("form"), null);
    if (field) {
      field.classList.add("invalid");
      field.setAttribute("aria-invalid", "true");
      field.focus();
    }
    feedback.className = "feedback-msg error";
    feedback.textContent = message;
    return false;
  },

  /* Show a success message */
  succeed(feedback, message) {
    feedback.className = "feedback-msg success";
    feedback.textContent = message;
    return true;
  },

  /* Remove error highlighting from every field in a form */
  clearErrors(form, feedback) {
    if (form) {
      form.querySelectorAll(".invalid").forEach(function (el) {
        el.classList.remove("invalid");
        el.removeAttribute("aria-invalid");
      });
    }
    if (feedback) {
      feedback.className = "feedback-msg";
      feedback.textContent = "";
    }
  }
};

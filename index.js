// GIF GALA – app.js
// Handles form validation, submission, and confirmation message

// Grab references to all the elements we need to work with
const form             = document.getElementById('rsvpForm');
const emailInput       = document.getElementById('email');
const attendance       = document.getElementById('attendance');
const emailError       = document.getElementById('emailError');
const attendanceError  = document.getElementById('attendanceError');
const confirmation     = document.getElementById('confirmation');
const confirmText      = document.getElementById('confirm-text');
const confirmEmoji     = document.querySelector('.confirm-emoji');

// ---- EMAIL VALIDATION ----
// Checks that the email contains an "@" and a "." — basic format check
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

// Shows a red error message below a field
function setError(input, errorEl, message) {
  input.classList.add('invalid');   // Adds red border
  errorEl.textContent = message;
}

// Clears the error state from a field
function clearError(input, errorEl) {
  input.classList.remove('invalid');
  errorEl.textContent = '';
}

// ---- LIVE VALIDATION ----
// Check the email field when the user clicks away from it
emailInput.addEventListener('blur', () => {
  if (!emailInput.value.trim()) {
    setError(emailInput, emailError, '📧 An email address is required.');
  } else if (!isValidEmail(emailInput.value)) {
    setError(emailInput, emailError, '🤔 That doesn\'t look like a valid email.');
  } else {
    clearError(emailInput, emailError);
  }
});

// Clear the email error as soon as the user types a valid email
emailInput.addEventListener('input', () => {
  if (emailInput.classList.contains('invalid') && isValidEmail(emailInput.value)) {
    clearError(emailInput, emailError);
  }
});

// Clear the attendance error as soon as the user picks an option
attendance.addEventListener('change', () => {
  if (attendance.value) clearError(attendance, attendanceError);
});

// ---- CONFIRMATION MESSAGES ----
// Each possible attendance answer gets its own emoji and message
const responses = {
  yes: {
    emoji: '🎉',
    message: 'You\'re officially on the list! Dust off your best meme costume and get ready for a night that will break the internet. See you on July 21st! 🔥'
  },
  maybe: {
    emoji: '👀',
    message: 'We\'ve got you down as a maybe! Check your schedule — trust us, you seriously don\'t want to miss this one.'
  },
  no: {
    emoji: '😢',
    message: 'We\'re sad you can\'t make it! We\'ll miss you — catch all the meme highlights on our socials after the event.'
  }
};

// ---- FORM SUBMISSION ----
form.addEventListener('submit', function (e) {
  e.preventDefault(); // Stop the page from refreshing on submit

  let valid = true; // We'll set this to false if anything fails validation

  // Check that the email field isn't empty and is properly formatted
  if (!emailInput.value.trim()) {
    setError(emailInput, emailError, '📧 An email address is required.');
    valid = false;
  } else if (!isValidEmail(emailInput.value)) {
    setError(emailInput, emailError, '🤔 That doesn\'t look like a valid email.');
    valid = false;
  } else {
    clearError(emailInput, emailError);
  }

  // Check that the user actually picked an attendance option
  if (!attendance.value) {
    setError(attendance, attendanceError, '🎭 Please let us know if you\'re coming!');
    valid = false;
  } else {
    clearError(attendance, attendanceError);
  }

  // If either field failed, stop here — don't show the confirmation
  if (!valid) return;

  // ---- SHOW CONFIRMATION ----
  // Look up the right emoji and message based on what the user selected
  const selected = responses[attendance.value];

  // If the user is attending, swap in the party emoji; otherwise use the default
  confirmEmoji.textContent = attendance.value === 'yes' ? '🎊' : selected.emoji;

  // Write the personalised message into the confirmation box
  confirmText.textContent = selected.message;

  // Reveal the confirmation box (it starts hidden in the HTML)
  confirmation.hidden = false;

  // Hide the form since it's no longer needed
  form.closest('.form-card').style.display = 'none';

  // Smoothly scroll down so the confirmation message is centred on screen
  confirmation.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
// Pedro Ramos Portfolio JavaScript
//Module 6 - Adding Interactivity to My Portfolio

// ========================================
// 1. Projects Page Filtering
// ========================================

// Selects the filter buttons, project sections, and live status
// message used to display the requested project category.

const filterButtons = document.querySelectorAll(".filter-controls button");
const pythonProjects = document.getElementById("python-projects");
const cppProjects = document.getElementById("cpp-projects");
const webProjects = document.getElementById("web-projects");
const filterStatus = document.getElementById("filter-status");

// Confirms that every required Projects-page element exists before
// adding event listeners. This prevents errors when the shared script
// loads on portfolio pages that do not contain the project filter.
if (
  filterButtons.length > 0 &&
  pythonProjects &&
  cppProjects &&
  webProjects &&
  filterStatus
) {
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      // Reads the category stored in the clicked button's
      // data-filter attribute and updates each section's visibility.
      const selectedFilter = button.dataset.filter;

      pythonProjects.hidden =
        selectedFilter !== "all" && selectedFilter !== "python";
      cppProjects.hidden = selectedFilter !== "all" && selectedFilter !== "cpp";
      webProjects.hidden = selectedFilter !== "all" && selectedFilter !== "web";

      // Resets all filter buttons before marking the selected
      // button as active for visual and screen-reader feedback.
      filterButtons.forEach(function (currentButton) {
        currentButton.setAttribute("aria-pressed", "false");
      });

      button.setAttribute("aria-pressed", "true");

      // Updates the live status message so assistive technology
      // announces which category is currently displayed.
      if (selectedFilter === "python") {
        filterStatus.textContent = "Showing Python projects.";
      } else if (selectedFilter === "cpp") {
        filterStatus.textContent = "Showing C++ projects.";
      } else if (selectedFilter === "web") {
        filterStatus.textContent = "Showing Web Programming projects.";
      } else {
        filterStatus.textContent = "Showing all projects.";
      }
    });
  });
}

// ========================================
// 2. Contact Form Validation
// ========================================

// Selects the form controls, field-level error messages, and overall
// status area used to validate and explain the visitor's input.

const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const formStatus = document.getElementById("form-status");

// Runs the validation system only on a page containing every required
// Contact-form element, allowing this file to be shared across all pages.
if (
  contactForm &&
  nameInput &&
  emailInput &&
  messageInput &&
  nameError &&
  emailError &&
  messageError &&
  formStatus
) {
  let formSubmitted = false;

  // Each validation function updates aria-invalid, displays a specific
  // message, and returns a Boolean result to the submission handler.
  function validateName() {
    const nameValue = nameInput.value.trim();

    if (nameValue === "") {
      nameInput.setAttribute("aria-invalid", "true");
      nameError.textContent = "Please enter your name.";
      return false;
    }

    nameInput.setAttribute("aria-invalid", "false");
    nameError.textContent = "";
    return true;
  }

  function validateEmail() {
    const emailValue = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === "") {
      emailInput.setAttribute("aria-invalid", "true");
      emailError.textContent = "Please enter your email address.";
      return false;
    }

    if (!emailPattern.test(emailValue)) {
      emailInput.setAttribute("aria-invalid", "true");
      emailError.textContent = "Please enter a valid email address.";
      return false;
    }

    emailInput.setAttribute("aria-invalid", "false");
    emailError.textContent = "";
    return true;
  }

  function validateMessage() {
    const messageValue = messageInput.value.trim();

    if (messageValue === "") {
      messageInput.setAttribute("aria-invalid", "true");
      messageError.textContent = "Please enter a message.";
      return false;
    }

    if (messageValue.length < 10) {
      messageInput.setAttribute("aria-invalid", "true");
      messageError.textContent =
        "Please enter a message containing at least 10 characters.";
      return false;
    }

    messageInput.setAttribute("aria-invalid", "false");
    messageError.textContent = "";
    return true;
  }

  // Prevents the demonstration form from leaving the page, validates
  // all fields, and moves focus to the first field requiring correction.
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formSubmitted = true;
    formStatus.textContent = "";
    formStatus.classList.remove("error", "success");

    const nameIsValid = validateName();
    const emailIsValid = validateEmail();
    const messageIsValid = validateMessage();

    if (nameIsValid && emailIsValid && messageIsValid) {
      formStatus.textContent = "The form was completed successfully.";
      formStatus.classList.add("success");
      return;
    }

    formStatus.textContent =
      "Please correct the identified fields before continuing.";
    formStatus.classList.add("error");

    if (!nameIsValid) {
      nameInput.focus();
    } else if (!emailIsValid) {
      emailInput.focus();
    } else {
      messageInput.focus();
    }
  });

  // After the first submission attempt, fields are revalidated while
  // the visitor types so corrected errors disappear in real time.
  nameInput.addEventListener("input", function () {
    if (formSubmitted || nameInput.getAttribute("aria-invalid") === "true") {
      validateName();
    }
  });

  emailInput.addEventListener("input", function () {
    if (formSubmitted || emailInput.getAttribute("aria-invalid") === "true") {
      validateEmail();
    }
  });

  messageInput.addEventListener("input", function () {
    if (formSubmitted || messageInput.getAttribute("aria-invalid") === "true") {
      validateMessage();
    }
  });
}

// ========================================
// 3. Site-Wide Theme Settings
// ========================================

// Selects the settings controls and defines the localStorage key used
// to preserve the selected theme while navigating between pages.

const settingsButton = document.querySelector(".settings-button");
const settingsDialog = document.getElementById("settings-dialog");
const closeSettingsButton = document.querySelector(".close-settings");
const themeOptions = document.querySelectorAll('input[name="theme"]');
const themeStorageKey = "portfolioTheme";

// Applies Light or Dark through a data-theme attribute. Removing the
// attribute restores the original Standard: Racing Green design.
function applyTheme(theme) {
  if (theme === "light" || theme === "dark") {
    document.documentElement.setAttribute("data-theme", theme);
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
}

// Attempts to save the selected theme. If browser storage is
// unavailable, the selected theme still works for the current page.
function saveTheme(theme) {
  try {
    localStorage.setItem(themeStorageKey, theme);
    return true;
  } catch (error) {
    console.warn("Theme preference could not be saved.");
    return false;
  }
}

// Restores the saved preference when a page loads. If storage is
// unavailable, the website safely uses the Standard theme.
function selectSavedTheme() {
  let savedTheme = "standard";

  try {
    savedTheme = localStorage.getItem(themeStorageKey) || "standard";
  } catch (error) {
    console.warn("Theme preference could not be loaded.");
  }

  applyTheme(savedTheme);

  themeOptions.forEach(function (option) {
    option.checked = option.value === savedTheme;
  });
}

selectSavedTheme();

// Adds modal behavior only when the current page includes the cog,
// dialog, and Close button. The native dialog also supports Escape.
if (settingsButton && settingsDialog && closeSettingsButton) {
  settingsButton.addEventListener("click", function () {
    settingsDialog.showModal();
  });

  closeSettingsButton.addEventListener("click", function () {
    settingsDialog.close();
  });

  // Closes the dialog when the visitor clicks the dimmed backdrop
  // rather than the settings panel itself.
  settingsDialog.addEventListener("click", function (event) {
    if (event.target === settingsDialog) {
      settingsDialog.close();
    }
  });

  // Returns keyboard focus to the cog after the dialog closes.
  settingsDialog.addEventListener("close", function () {
    settingsButton.focus();
  });
}

// Applies the theme immediately and then attempts to save it.
// A storage failure will not prevent the visible theme change.
themeOptions.forEach(function (option) {
  option.addEventListener("change", function () {
    applyTheme(option.value);
    saveTheme(option.value);
  });
});

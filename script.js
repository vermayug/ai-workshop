
// Get the required HTML elements
const openButton = document.getElementById("open-dialog");

const closeButton = document.getElementById("close-dialog");

const dialog = document.getElementById("register-dialog");
const menuRegister = document.getElementById("menu-register");


// Open the registration popup
function openForm() {
    // Clear the old message, unless a form is still being sent
    if (!submitButton.disabled) {
        statusText.textContent = "";
    }
    dialog.showModal();
}

openButton.addEventListener("click", openForm);

menuRegister.addEventListener("click", function(event) {
    event.preventDefault();             // do not jump to the top
    openForm();
});


// Close the registration popup
closeButton.addEventListener("click", function() {
    dialog.close();
});
const form = document.getElementById("register-form");
const statusText = document.getElementById("status");
const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener("submit", async (event) => {
  event.preventDefault();               // stop the page reloading
  submitButton.disabled = true;         // block a second tap
  statusText.textContent = "Sending...";
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: new FormData(form),
    });
    const result = await response.json();
    if (result.success) {
      statusText.textContent = "Registration sent!";
      form.reset();
    } else {
      statusText.textContent = result.message;
    }
  } catch (error) {
    statusText.textContent = "Network error. Please try again.";
  } finally {
    submitButton.disabled = false;      // allow sending again
  }
});
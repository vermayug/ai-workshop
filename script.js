
// Get the required HTML elements
const openButton = document.getElementById("open-dialog");

const closeButton = document.getElementById("close-dialog");

const dialog = document.getElementById("register-dialog");


// Open the registration popup
openButton.addEventListener("click", function() {
    dialog.showModal();
});


// Close the registration popup
closeButton.addEventListener("click", function() {
    dialog.close();
});
const form = document.getElementById("register-form");
const statusText = document.getElementById("status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();               // stop the page reloading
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
  }
});
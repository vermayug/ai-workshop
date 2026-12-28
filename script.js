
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

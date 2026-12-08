// Checks the reservation form and shows a message instead of sending it.
// GitHub Pages hosts static files only, so there is no server to receive the form.
(function () {
  "use strict";

  var form = document.getElementById("reservation-form");
  var message = document.getElementById("form-message");

  if (!form || !message) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var checkin = document.getElementById("checkin").value;
    var checkout = document.getElementById("checkout").value;

    // Dates are in YYYY-MM-DD format, so they compare correctly as text
    if (checkout <= checkin) {
      message.textContent = "Please choose a check-out date after your check-in date.";
      return;
    }

    form.reset();
    message.textContent = "Thank you! Your details passed the form check. This is a class project, so no reservation was actually sent.";
  });

  form.addEventListener("reset", function () {
    message.textContent = "";
  });
})();

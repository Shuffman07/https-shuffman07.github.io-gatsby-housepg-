// Countdown timer for the Events page.
// Event: Summer Solstice Garden Party, June 19, 2027 at 8:00 PM (local time).
(function () {
  "use strict";

  var eventDate = new Date(2027, 5, 19, 20, 0, 0); // months are 0-based: 5 = June

  var daysEl = document.getElementById("cd-days");
  var hoursEl = document.getElementById("cd-hours");
  var minutesEl = document.getElementById("cd-minutes");
  var secondsEl = document.getElementById("cd-seconds");
  var messageEl = document.getElementById("cd-message");
  var timerEl = document.getElementById("countdown-timer");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl || !messageEl || !timerEl) {
    return;
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function update() {
    var remaining = eventDate.getTime() - Date.now();

    if (remaining <= 0) {
      clearInterval(intervalId);
      timerEl.hidden = true;
      messageEl.textContent = "The party has begun! Welcome to the Summer Solstice Garden Party.";
      return;
    }

    var totalSeconds = Math.floor(remaining / 1000);
    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;

    daysEl.textContent = days;
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  }

  var intervalId = setInterval(update, 1000);
  update();
})();

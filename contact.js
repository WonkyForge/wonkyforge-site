// Sends the contact form to a Google Apps Script web app, which emails Mark.
// The script's address goes in the form's data-endpoint (see contact-form/README.md).
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = form.querySelector('.status');
  var button = form.querySelector('button[type="submit"]');

  function say(text, kind) {
    status.textContent = text;
    status.className = 'status' + (kind ? ' ' + kind : '');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var endpoint = form.getAttribute('data-endpoint');
    if (!endpoint) {
      say("Sorry, the form isn't hooked up yet. Check back soon!", 'err');
      return;
    }
    var data = new URLSearchParams(new FormData(form));
    button.disabled = true;
    say('Sending...');
    // Apps Script doesn't send the headers a normal reply needs, so we send
    // "no-cors" and treat any answer as success. Network failures still show.
    fetch(endpoint, { method: 'POST', mode: 'no-cors', body: data })
      .then(function () {
        form.reset();
        say("Thanks! Your note is on its way to Mark.", 'ok');
        if (window.wonkyConfetti) window.wonkyConfetti(button);
      })
      .catch(function () {
        say("Hmm, that didn't send. Please try again in a minute.", 'err');
      })
      .then(function () { button.disabled = false; });
  });
})();

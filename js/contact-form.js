// contact-form.js
// There is no server behind this site, so "Send message" opens the visitor's own
// email app with the message already filled in.

(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const myEmail = "abdullahsakiib@gmail.com";

  form.addEventListener("submit", function (event) {
    // Stop the browser from sending the form normally
    event.preventDefault();

    const name = document.getElementById("f-name").value.trim();
    const email = document.getElementById("f-email").value.trim();
    const message = document.getElementById("f-message").value.trim();

    // Build the email text
    const subject = "Portfolio contact from " + name;
    const body = "Hi Abdullah,\n\n" + message + "\n\n— " + name + " (" + email + ")";

    // Tell the visitor something is happening
    const note = document.getElementById("form-note");
    if (note) {
      note.textContent = "Opening your mail app…";
    }

    // Click a temporary mailto link (this works better than changing window.location)
    const link = document.createElement("a");
    link.href = "mailto:" + myEmail +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
})();

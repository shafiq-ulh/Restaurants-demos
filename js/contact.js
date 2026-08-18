/* Reservation form — submits to Netlify Forms (no custom backend needed).
   Requires: the form's `data-netlify="true"` attribute + this exact form
   markup present in the deployed static HTML (see contact.html), which
   is how Netlify's build bot detects the form and enables the endpoint.
   Docs: https://docs.netlify.com/manage/forms/setup/ */
(function () {
  "use strict";
  var form = document.querySelector(".reserve-form");
  var msg = document.querySelector(".form-msg");
  if (!form) return;

  var dateInput = form.querySelector("#r-date");
  if (dateInput) {
    var today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }

  function encode(data) {
    return Object.keys(data)
      .map(function (key) {
        return encodeURIComponent(key) + "=" + encodeURIComponent(data[key]);
      })
      .join("&");
  }

  function showMessage(text, isError) {
    msg.textContent = text;
    msg.classList.add("is-visible");
    msg.style.borderColor = isError ? "#b5544a" : "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var required = form.querySelectorAll("[required]");
    var valid = true;
    required.forEach(function (field) {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = "#b5544a";
      } else {
        field.style.borderColor = "";
      }
    });

    if (!valid) {
      showMessage("Please fill in the highlighted fields before sending your request.", true);
      return;
    }

    var name = form.querySelector("#r-name").value.trim();
    var date = form.querySelector("#r-date").value;
    var time = form.querySelector("#r-time").value;

    var formData = new FormData(form);
    var payload = {};
    formData.forEach(function (value, key) { payload[key] = value; });

    var submitBtn = form.querySelector("button[type=submit]");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encode(payload),
    })
      .then(function (response) {
        if (!response.ok) throw new Error("Network response was not ok");
        showMessage(
          "Thank you, " + name + ". Your table request for " + date + " at " + time +
          " has been sent — our team will call you shortly to confirm.",
          false
        );
        form.reset();
      })
      .catch(function () {
        showMessage(
          "Something went wrong sending your request. Please try again, or call us directly.",
          true
        );
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Request Table";
      });
  });
})();

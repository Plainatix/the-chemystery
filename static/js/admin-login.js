(async () => {
  await Auth.init();
  const currentUser = Auth.getCurrentUser();
  if (currentUser && currentUser.role === "admin") {
    window.location.replace("/admin.html");
    return;
  }

  const form = document.querySelector("#adminLoginForm");
  Auth.attachPasswordToggles(form);
  const feedback = document.querySelector("#adminLoginFeedback");
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const formData = new FormData(form);

    const origText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Memverifikasi...";
    feedback.textContent = "";
    feedback.className = "account-feedback";

    let result;
    try {
      result = await Auth.login(formData.get("username"), formData.get("password"), "admin");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
    }

    if (!result.ok) {
      feedback.textContent = result.error;
      feedback.className = "account-feedback is-error";
      return;
    }

    window.location.assign("/admin.html");
  });
})();

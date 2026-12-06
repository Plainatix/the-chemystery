(async () => {
  const params = new URLSearchParams(window.location.search);
  const mode = params.get("mode") === "register" ? "register" : "login";
  const isRegister = mode === "register";
  const heading = document.querySelector("#accountHeading");
  const host = document.querySelector("#accountFormHost");
  const loginTab = document.querySelector("#accountLoginTab");
  const registerTab = document.querySelector("#accountRegisterTab");
  const sessionNotice = document.querySelector("#accountSessionNotice");

  await Auth.init();
  const activeUser = Auth.getCurrentUser();
  if (sessionNotice && activeUser) {
    sessionNotice.hidden = false;
    sessionNotice.innerHTML = "";
    const msg = document.createElement("span");
    msg.textContent = `Sedang masuk sebagai ${activeUser.name} (@${activeUser.username}). Masuk atau daftar di bawah untuk ganti akun.`;
    const outBtn = document.createElement("button");
    outBtn.type = "button";
    outBtn.className = "btn sm ghost";
    outBtn.textContent = "Keluar (Jadi Tamu)";
    outBtn.addEventListener("click", async () => {
      outBtn.disabled = true;
      await Auth.logout();
      window.location.assign("/index.html");
    });
    sessionNotice.append(msg, outBtn);
  }

  document.title = `${isRegister ? "Daftar Akun" : "Masuk"} — THE CHEMYSTERY`;
  heading.textContent = isRegister ? "Buat akun investigator" : "Masuk ke akun";
  loginTab.classList.toggle("active", !isRegister);
  registerTab.classList.toggle("active", isRegister);
  loginTab.setAttribute("aria-current", isRegister ? "false" : "page");
  registerTab.setAttribute("aria-current", isRegister ? "page" : "false");

  host.innerHTML = `
    <form class="account-form" id="accountForm" novalidate>
      ${isRegister ? `
        <label for="accountName">Nama lengkap</label>
        <input id="accountName" name="name" type="text" autocomplete="name" placeholder="cth: Rayyan Pratama">
      ` : ""}
      <label for="accountUsername">Username</label>
      <input id="accountUsername" name="username" type="text" autocomplete="username" placeholder="${isRegister ? "Minimal 3 karakter, tanpa spasi" : "Masukkan username"}">
      ${isRegister ? `
        <label for="accountClass">Kelas</label>
        <select id="accountClass" name="kelas">
          <option value="">Pilih kelas</option>
          ${window.KELAS_OPTIONS.map(kelas => `<option value="${kelas}">${kelas}</option>`).join("")}
        </select>
      ` : ""}
      <label for="accountPassword">Kata sandi</label>
      <input id="accountPassword" name="password" type="password" autocomplete="${isRegister ? "new-password" : "current-password"}" placeholder="${isRegister ? "Minimal 4 karakter" : "Masukkan kata sandi"}">
      ${isRegister ? `
        <label for="accountConfirmPassword">Konfirmasi kata sandi</label>
        <input id="accountConfirmPassword" name="confirmPassword" type="password" autocomplete="new-password" placeholder="Ulangi kata sandi">
      ` : ""}
      <p class="account-feedback" id="accountFeedback" role="status" aria-live="polite"></p>
      <button class="btn primary account-submit" type="submit">${isRegister ? "Daftar akun" : "Masuk"}</button>
    </form>
  `;

  const form = host.querySelector("#accountForm");
  Auth.attachPasswordToggles(form);
  const feedback = host.querySelector("#accountFeedback");
  const submitBtn = form.querySelector(".account-submit");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const formData = new FormData(form);

    if (isRegister) {
      const validationError = Auth.validateRegistration({
        username: formData.get("username"),
        name: formData.get("name"),
        password: formData.get("password"),
        confirmPassword: formData.get("confirmPassword"),
        kelas: formData.get("kelas")
      });
      if (validationError) {
        feedback.textContent = validationError;
        feedback.className = "account-feedback is-error";
        return;
      }
    } else if (!String(formData.get("username") || "").trim() || !String(formData.get("password") || "")) {
      feedback.textContent = "Gagal masuk: Username dan kata sandi wajib diisi.";
      feedback.className = "account-feedback is-error";
      return;
    }

    const origText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Memproses...";
    feedback.textContent = "";
    feedback.className = "account-feedback";

    let result;
    try {
      if (isRegister) {
        result = await Auth.register(
          formData.get("username"),
          formData.get("name"),
          formData.get("password"),
          "user",
          formData.get("kelas")
        );
      } else {
        result = await Auth.login(formData.get("username"), formData.get("password"), "user");
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
    }

    if (!result.ok) {
      feedback.textContent = result.error;
      feedback.className = "account-feedback is-error";
      return;
    }

    window.location.assign("/index.html");
  });
})();

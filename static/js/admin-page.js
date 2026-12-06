(() => {
  let toastTimer;

  window.RANKS = RANKS;
  window.LAB = LAB;
  window.LINKS = LINKS;
  window.LINKKEY = LINKKEY;
  window.G = { lab: {}, calc: {} };

  window.toast = message => {
    const toastElement = document.querySelector("#toast");
    toastElement.textContent = message;
    toastElement.className = "on";
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastElement.className = "";
    }, 2600);
  };

  window.closeModal = () => {
    const layer = document.querySelector("#layer");
    layer.className = "";
    layer.innerHTML = "";
  };

  window.modal = (title, body, footer, className) => {
    const layer = document.querySelector("#layer");
    layer.className = "on";
    layer.innerHTML = `
      <div class="modal ${className || ""}" role="dialog" aria-label="${title}">
        <div class="mh">
          <h3>${title}</h3>
          <button class="btn sm ghost" data-x>✕ Tutup</button>
        </div>
        <div class="mb">${body}</div>
        ${footer ? `<div class="mf">${footer}</div>` : ""}
      </div>
    `;
    layer.querySelectorAll("[data-x]").forEach(button => {
      button.onclick = window.closeModal;
    });
    layer.onclick = event => {
      if (event.target === layer) window.closeModal();
    };
    return layer.querySelector(".modal");
  };

  window.showMenu = () => window.location.replace("/landing.html");

  window.addEventListener("DOMContentLoaded", async () => {
    await Auth.init();
    const currentUser = Auth.getCurrentUser();
    if (!currentUser || currentUser.role !== "admin") {
      window.location.replace("/admin-login.html");
      return;
    }
    await Admin.render();
  });
})();

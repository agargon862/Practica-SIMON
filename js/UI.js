export const UI = {
  padre: null,
  hijo: null,

  init(config) {
    UI.padre = document.getElementById(config.padre);
    UI.hijo = document.getElementById(config.hijo);
  },

  add() {
    console.log("UI.padre:", UI.padre);
    console.log("UI.hijo:", UI.hijo);
    const clone = UI.hijo.cloneNode(true);
    UI.padre.appendChild(clone);
  },
};

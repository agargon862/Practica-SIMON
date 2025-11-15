export const UI = {
  verde: null,
  rojo: null,
  amarillo: null,
  azul: null,

  init(config) {
    UI.verde = document.getElementById(config.verde);
    UI.rojo = document.getElementById(config.rojo);
    UI.amarillo = document.getElementById(config.amarillo);
    UI.azul = document.getElementById(config.azul);
  },

  iluminar(color) {
    color.classList.add("active");

    setTimeout(() => {
      color.classList.remove("active");
    }, 300);
  },
};

import { UI } from "./UI.js";

export class Game {
  constructor() {
    UI.init({
      verde: "green",
      rojo: "red",
      amarillo: "yellow",
      azul: "blue",
    });

    this.secuenciaJuego = [];
    this.secuenciaUsuario = [];
    this.posibilidades = [UI.verde, UI.rojo, UI.amarillo, UI.azul];
    this.nivel = 0;

    this.posibilidades.forEach((color) => {
      color.addEventListener("click", () => this.registrarClick(color));
    });
  }

  iniciar() {
    this.nivel = 1;
    this.secuenciaJuego = [];
    this.secuenciaUsuario = [];
    this.continuarJuego();
  }

  continuarJuego() {
    this.generarNuevoColor();
    setTimeout(() => this.repetirSecuencia(), 500);
    this.secuenciaUsuario = [];
  }

  generarNuevoColor() {
    const indice = Math.floor(Math.random() * this.posibilidades.length);
    const colorElegido = this.posibilidades[indice];
    this.secuenciaJuego.push(colorElegido);
  }

  repetirSecuencia() {

    this.secuenciaJuego.forEach((color, indice) => {

      setTimeout(() => {
        UI.iluminar(color);

      }, indice * 600);
    });
  }

  reiniciarJuego() {
    this.secuenciaJuego = [];
    this.secuenciaUsuario = [];
    this.continuarJuego();
  }

  registrarClick(color) {
    this.secuenciaUsuario.push(color);

    let ultimoElemento = this.secuenciaUsuario.length - 1;

    if (color != this.secuenciaJuego[ultimoElemento]) {
      alert("Perdiste");
      this.reiniciarJuego();
    }

    if (this.secuenciaJuego.length === this.secuenciaUsuario.length) {
      this.continuarJuego();
    }
  }
}

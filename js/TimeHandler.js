import {UI} from "./UI.js"


export class TimeHandler {
  static contador = 0;
  static activo = false;

  static timeAdder(UI, NumberElement, time) {
    TimeHandler.contador = NumberElement;

    if (TimeHandler.activo === false) {
      TimeHandler.activo = true;
      TimeHandler.intervalId = setInterval(() => {
        TimeHandler.status();
        console.log("Se ha añadido un hijo");
        UI.add();
        TimeHandler.contador--;
        if (TimeHandler.contador === 0) {
          TimeHandler.stop();
        }
      }, time);
    } else console.log("Ya esta activo");
  }

  static stop() {
    clearInterval(TimeHandler.intervalId);
  }

  static status() {
    console.log(TimeHandler.contador);
  }
}

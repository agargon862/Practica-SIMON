import {UI} from "./UI.js"
import { TimeHandler } from "./TimeHandler.js";
UI.init({
    padre : "container",
    hijo : "plantilla"
});

TimeHandler.timeAdder(UI, 4, 3000)
TimeHandler.timeAdder(UI, 4, 3000)


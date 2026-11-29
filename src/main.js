import "./style.css";
import {
  obtenirIncidencies,
  obtenirIncidencia,
} from "./services/incidenciesService.js";
import { Llistat } from "./components/Llistat.js";
import { Detall } from "./components/Detall.js";
import { NoTrobat } from "./components/NoTrobat.js";
import { obtenirRuta } from "./router.js";

const app = document.querySelector("#app");

function pintar() {
  const ruta = obtenirRuta();

  if (ruta.vista === "llistat") {
    app.innerHTML = Llistat(obtenirIncidencies());
  } else if (ruta.vista === "detall") {
    const incidencia = obtenirIncidencia(ruta.id);
    if (incidencia) {
      app.innerHTML = Detall(incidencia);
    } else {
      app.innerHTML = NoTrobat(
        "No s'ha trobat cap incidència amb l'ID " + ruta.id + "."
      );
    }
  } else {
    app.innerHTML = NoTrobat("Aquesta ruta no existeix.");
  }
}

window.addEventListener("hashchange", pintar);
pintar();
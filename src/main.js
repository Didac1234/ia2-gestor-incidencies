import "./style.css";
import { obtenirIncidencies } from "./services/incidenciesService.js";
import { Llistat } from "./components/Llistat.js";
import { NoTrobat } from "./components/NoTrobat.js";
import { obtenirRuta } from "./router.js";

const app = document.querySelector("#app");

function pintar() {
  const ruta = obtenirRuta();

  if (ruta.vista === "llistat") {
    app.innerHTML = Llistat(obtenirIncidencies());
  } else {
    app.innerHTML = NoTrobat("Aquesta ruta no existeix.");
  }
}

window.addEventListener("hashchange", pintar);
pintar();
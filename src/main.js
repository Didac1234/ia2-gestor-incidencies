import "./style.css";
import {
  obtenirIncidencies,
  obtenirIncidencia,
  validarIncidencia,
  afegirIncidencia,
  actualitzarIncidencia,
  eliminarIncidencia,
  filtrarPerEstat,
  obtenirError,
} from "./services/incidenciesService.js";
import { Llistat } from "./components/Llistat.js";
import { Detall } from "./components/Detall.js";
import { Formulari } from "./components/Formulari.js";
import { NoTrobat } from "./components/NoTrobat.js";
import { obtenirRuta } from "./router.js";
import { escaparHtml } from "./utils.js";

const app = document.querySelector("#app");
let filtreEstat = "";

function dadesBuides() {
  return {
    titol: "",
    descripcio: "",
    assignat: "",
    estat: "obert",
    prioritat: "mitjana",
  };
}

function pintarFormulari(dades, errors, mode, id) {
  app.innerHTML = Formulari(dades, errors, mode, id);
  const primerError = app.querySelector("[aria-invalid='true']");
  if (primerError) {
    primerError.focus();
  }
}

function pintarVista() {
  const ruta = obtenirRuta();

  if (ruta.vista === "llistat") {
        const total = obtenirIncidencies().length;
    app.innerHTML = Llistat(filtrarPerEstat(filtreEstat), filtreEstat, total);
  } else if (ruta.vista === "nova") {
    pintarFormulari(dadesBuides(), {}, "nova", "");
  }
     else if (ruta.vista === "editar") {
    const incidencia = obtenirIncidencia(ruta.id);
    if (incidencia) {
      pintarFormulari(incidencia, {}, "editar", incidencia.id);
    } else {
      app.innerHTML = NoTrobat(
        "No s'ha trobat cap incidència amb l'ID " + ruta.id + "."
      );
    }
  }else if (ruta.vista === "detall") {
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

function pintar() {
  pintarVista();

  const error = obtenirError();
  if (error !== "") {
    app.insertAdjacentHTML(
      "afterbegin",
      `<p class="error-general" role="alert">${escaparHtml(error)}</p>`
    );
  }
}

function desarFormulari(form) {
  const mode = form.dataset.mode;
  const id = form.dataset.id;

  const dades = {
    titol: form.elements["titol"].value,
    descripcio: form.elements["descripcio"].value,
    assignat: form.elements["assignat"].value,
    estat: form.elements["estat"].value,
    prioritat: form.elements["prioritat"].value,
  };

  const errors = validarIncidencia(dades);

  if (Object.keys(errors).length > 0) {
    pintarFormulari(dades, errors, mode, id);
    return;
  }

    let incidencia;
  if (mode === "editar") {
    incidencia = actualitzarIncidencia(id, dades);
  } else {
    incidencia = afegirIncidencia(dades);
  }

  if (!incidencia) {
    window.location.hash = "#/incidencies";
    return;
  }

  window.location.hash = "#/incidencies/" + incidencia.id;
}

app.addEventListener("submit", function (event) {
  if (event.target.dataset.action === "desar") {
    event.preventDefault();
    desarFormulari(event.target);
  }
});

app.addEventListener("click", function (event) {
  if (event.target.dataset.action === "eliminar") {
    const id = event.target.dataset.id;
    const incidencia = obtenirIncidencia(id);

    if (!incidencia) {
      return;
    }

    const confirmat = window.confirm(
      "Vols eliminar la incidència \"" + incidencia.titol + "\"?"
    );

    if (confirmat) {
      eliminarIncidencia(id);
      pintar();
    }
  }
});

app.addEventListener("change", function (event) {
  if (event.target.dataset.action === "filtrar") {
    filtreEstat = event.target.value;
    pintar();
    document.querySelector("#filtre-estat").focus();
  }
});

window.addEventListener("hashchange", pintar);
pintar();
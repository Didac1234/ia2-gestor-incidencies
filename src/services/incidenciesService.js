const CLAU = "incidencies";

export const ESTATS = ["obert", "en procés", "tancat"];
export const PRIORITATS = ["baixa", "mitjana", "alta"];

const dadesMostra = [
  {
    id: "inc-1",
    titol: "Error d'inici de sessió",
    descripcio: "Els usuaris no poden iniciar sessió al sistema",
    estat: "obert",
    prioritat: "alta",
    dataCreacio: "2026-10-21",
    assignat: "Joan García",
  },
  {
    id: "inc-2",
    titol: "Problema amb impressora",
    descripcio: "No imprimeix documents PDF.",
    estat: "en procés",
    prioritat: "mitjana",
    dataCreacio: "2026-10-22",
    assignat: "Maria López",
  },
  {
    id: "inc-3",
    titol: "Actualització de software",
    descripcio: "Cal actualitzar l'antivirus.",
    estat: "en procés",
    prioritat: "baixa",
    dataCreacio: "2026-10-23",
    assignat: "Pere Martínez",
  },
  {
    id: "inc-4",
    titol: "Canvi de monitor",
    descripcio: "El monitor mostra línies estranyes.",
    estat: "obert",
    prioritat: "mitjana",
    dataCreacio: "2026-10-24",
    assignat: "Anna Torres",
  },
  {
    id: "inc-5",
    titol: "Recuperació de fitxers",
    descripcio: "S'han esborrat fitxers importants.",
    estat: "tancat",
    prioritat: "alta",
    dataCreacio: "2026-10-25",
    assignat: "Carlos Ruiz",
  },
];

let incidencies = [];
let errorStorage = "";
let dadesIlegibles = false;

function esIncidenciaValida(inc) {
  if (typeof inc !== "object" || inc === null) {
    return false;
  }
  if (typeof inc.id !== "string" || inc.id === "") {
    return false;
  }
  if (typeof inc.titol !== "string") {
    return false;
  }
  if (typeof inc.descripcio !== "string") {
    return false;
  }
  if (typeof inc.assignat !== "string") {
    return false;
  }
  if (typeof inc.dataCreacio !== "string") {
    return false;
  }
  if (!ESTATS.includes(inc.estat)) {
    return false;
  }
  if (!PRIORITATS.includes(inc.prioritat)) {
    return false;
  }
  return true;
}

function sonDadesValides(dades) {
  if (!Array.isArray(dades)) {
    return false;
  }

  const ids = [];
  for (const inc of dades) {
    if (!esIncidenciaValida(inc)) {
      return false;
    }
    if (ids.includes(inc.id)) {
      return false;
    }
    ids.push(inc.id);
  }
  return true;
}

function guardar() {
  if (dadesIlegibles) {
    errorStorage =
      "Les dades desades no s'han pogut llegir, per això no es desa cap canvi.";
    return false;
  }

  try {
    localStorage.setItem(CLAU, JSON.stringify(incidencies));
    errorStorage = "";
    return true;
  } catch (error) {
    errorStorage =
      "No s'han pogut desar les dades a localStorage. Els canvis no s'han guardat.";
    return false;
  }
}

function carregar() {
  let text = null;

  try {
    text = localStorage.getItem(CLAU);
  } catch (error) {
    dadesIlegibles = true;
    errorStorage =
      "No s'ha pogut llegir localStorage. No es desarà cap canvi.";
    return;
  }

  if (text === null) {
    incidencies = dadesMostra.map(function (inc) {
      return { ...inc };
    });
    guardar();
    return;
  }

  try {
    const dades = JSON.parse(text);
    if (!sonDadesValides(dades)) {
      throw new Error("Format incorrecte");
    }
    incidencies = dades;
  } catch (error) {
    dadesIlegibles = true;
    errorStorage =
      "Les dades desades estan malmeses o tenen un format incorrecte. No s'han sobreescrit.";
  }
}

export function obtenirError() {
  return errorStorage;
}

export function obtenirIncidencies() {
  return incidencies;
}

export function obtenirIncidencia(id) {
  for (const inc of incidencies) {
    if (inc.id === id) {
      return inc;
    }
  }
  return null;
}

export function validarIncidencia(dades) {
  const errors = {};

  if (dades.titol.trim() === "") {
    errors.titol = "El títol és obligatori.";
  }
  if (dades.descripcio.trim() === "") {
    errors.descripcio = "La descripció és obligatòria.";
  }
  if (dades.assignat.trim() === "") {
    errors.assignat = "La persona assignada és obligatòria.";
  }
  if (!ESTATS.includes(dades.estat)) {
    errors.estat = "L'estat no és vàlid.";
  }
  if (!PRIORITATS.includes(dades.prioritat)) {
    errors.prioritat = "La prioritat no és vàlida.";
  }

  return errors;
}

export function afegirIncidencia(dades) {
  const incidencia = {
    id: crypto.randomUUID(),
    titol: dades.titol.trim(),
    descripcio: dades.descripcio.trim(),
    estat: dades.estat,
    prioritat: dades.prioritat,
    dataCreacio: new Date().toISOString().slice(0, 10),
    assignat: dades.assignat.trim(),
  };

  incidencies.push(incidencia);
  guardar();
  return incidencia;
}

export function actualitzarIncidencia(id, dades) {
  const incidencia = obtenirIncidencia(id);

  if (!incidencia) {
    return null;
  }

  incidencia.titol = dades.titol.trim();
  incidencia.descripcio = dades.descripcio.trim();
  incidencia.assignat = dades.assignat.trim();
  incidencia.estat = dades.estat;
  incidencia.prioritat = dades.prioritat;

  guardar();
  return incidencia;
}

export function eliminarIncidencia(id) {
  for (let i = 0; i < incidencies.length; i++) {
    if (incidencies[i].id === id) {
      incidencies.splice(i, 1);
      guardar();
      return true;
    }
  }
  return false;
}

export function filtrarPerEstat(estat) {
  if (estat === "") {
    return incidencies;
  }

  const resultat = [];
  for (const inc of incidencies) {
    if (inc.estat === estat) {
      resultat.push(inc);
    }
  }
  return resultat;
}

carregar();
const incidencies = [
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
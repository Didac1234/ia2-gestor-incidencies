export function obtenirRuta() {
  let hash = window.location.hash;

  if (hash === "" || hash === "#" || hash === "#/") {
    hash = "#/incidencies";
  }

  const parts = hash.slice(2).split("/");

    if (parts.length === 2 && parts[0] === "incidencies" && parts[1] === "nova") {
    return { vista: "nova" };
  }

    if (parts.length === 2 && parts[0] === "incidencies") {
    return { vista: "detall", id: parts[1] };
  }

  if (parts.length === 1 && parts[0] === "incidencies") {
    return { vista: "llistat" };
  }

    if (parts.length === 3 && parts[0] === "incidencies" && parts[2] === "editar") {
    return { vista: "editar", id: parts[1] };
  }

  return { vista: "desconeguda" };
}
export function obtenirRuta() {
  let hash = window.location.hash;

  if (hash === "" || hash === "#" || hash === "#/") {
    hash = "#/incidencies";
  }

  const parts = hash.slice(2).split("/");

    if (parts.length === 2 && parts[0] === "incidencies") {
    return { vista: "detall", id: parts[1] };
  }

  if (parts.length === 1 && parts[0] === "incidencies") {
    return { vista: "llistat" };
  }

  return { vista: "desconeguda" };
}
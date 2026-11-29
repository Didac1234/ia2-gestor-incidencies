import { escaparHtml } from "../utils.js";

export function NoTrobat(missatge) {
  return `
    <h2>No trobat</h2>
    <p class="buit">${escaparHtml(missatge)}</p>
    <a class="boto" href="#/incidencies">Torna al llistat</a>
  `;
}
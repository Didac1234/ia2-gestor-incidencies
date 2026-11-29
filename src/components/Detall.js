import { escaparHtml } from "../utils.js";

export function Detall(inc) {
  return `
    <h2>Detall de la incidència</h2>
    <dl class="detall">
      <dt>ID</dt>
      <dd>${escaparHtml(inc.id)}</dd>
      <dt>Títol</dt>
      <dd>${escaparHtml(inc.titol)}</dd>
      <dt>Descripció</dt>
      <dd>${escaparHtml(inc.descripcio)}</dd>
      <dt>Estat</dt>
      <dd>${escaparHtml(inc.estat)}</dd>
      <dt>Prioritat</dt>
      <dd>${escaparHtml(inc.prioritat)}</dd>
      <dt>Assignat</dt>
      <dd>${escaparHtml(inc.assignat)}</dd>
      <dt>Data de creació</dt>
      <dd>${escaparHtml(inc.dataCreacio)}</dd>
    </dl>
    <a class="boto" href="#/incidencies/${escaparHtml(inc.id)}/editar">Edita</a>
    <a class="boto" href="#/incidencies">Torna al llistat</a>
  `;
}
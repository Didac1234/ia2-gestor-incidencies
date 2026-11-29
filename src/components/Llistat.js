import { escaparHtml } from "../utils.js";
import { ESTATS } from "../services/incidenciesService.js";

function selectorFiltre(filtre) {
  let opcions = `<option value="">Tots</option>`;

  for (const estat of ESTATS) {
    let marcat = "";
    if (estat === filtre) {
      marcat = " selected";
    }
    opcions += `<option value="${escaparHtml(estat)}"${marcat}>${escaparHtml(estat)}</option>`;
  }

  return `
    <div class="filtre">
      <label for="filtre-estat">Filtrar per estat</label>
      <select id="filtre-estat" data-action="filtrar">${opcions}</select>
    </div>
  `;
}

export function Llistat(incidencies, filtre, total) {
  let cos = "";

  if (total === 0) {
    cos = `<p class="buit">No hi ha incidències.</p>`;
  } else if (incidencies.length === 0) {
    cos = `<p class="buit">Cap incidència té l'estat seleccionat.</p>`;
  } else {
    let files = "";
    for (const inc of incidencies) {
      const id = escaparHtml(inc.id);
      files += `
        <tr>
          <td>${id}</td>
          <td>${escaparHtml(inc.titol)}</td>
          <td>${escaparHtml(inc.descripcio)}</td>
          <td>${escaparHtml(inc.estat)}</td>
          <td>${escaparHtml(inc.prioritat)}</td>
          <td>${escaparHtml(inc.assignat)}</td>
          <td>${escaparHtml(inc.dataCreacio)}</td>
          <td class="accions">
            <a href="#/incidencies/${id}">Veure</a>
            <a href="#/incidencies/${id}/editar">Edita</a>
            <button type="button" data-action="eliminar" data-id="${id}">Elimina</button>
          </td>
        </tr>
      `;
    }

    cos = `
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Títol</th>
            <th>Descripció</th>
            <th>Estat</th>
            <th>Prioritat</th>
            <th>Assignat</th>
            <th>Data</th>
            <th>Accions</th>
          </tr>
        </thead>
        <tbody>${files}</tbody>
      </table>
    `;
  }

  return `
    <h2>Incidències</h2>
    <div class="barra">
      ${selectorFiltre(filtre)}
      <a class="boto" href="#/incidencies/nova">Nova incidència</a>
    </div>
    ${cos}
  `;
}
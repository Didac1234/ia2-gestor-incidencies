import { escaparHtml } from "../utils.js";

export function Llistat(incidencies) {
  let cos = "";

  if (incidencies.length === 0) {
    cos = `<p class="buit">No hi ha incidències.</p>`;
  } else {
    let files = "";
    for (const inc of incidencies) {
      files += `
        <tr>
          <td>${escaparHtml(inc.id)}</td>
            <td class="accions">
            <a href="#/incidencies/${escaparHtml(inc.id)}">Veure</a>
            <a href="#/incidencies/${escaparHtml(inc.id)}/editar">Edita</a>
            <button type="button" data-action="eliminar" data-id="${escaparHtml(inc.id)}">Elimina</button>
          </td>
          <td>${escaparHtml(inc.titol)}</td>
          <td>${escaparHtml(inc.descripcio)}</td>
          <td>${escaparHtml(inc.estat)}</td>
          <td>${escaparHtml(inc.prioritat)}</td>
          <td>${escaparHtml(inc.assignat)}</td>
          <td>${escaparHtml(inc.dataCreacio)}</td>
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
    <a class="boto" href="#/incidencies/nova">Nova incidència</a>
    ${cos}
  `;
}
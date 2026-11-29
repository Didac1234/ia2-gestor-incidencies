import { escaparHtml } from "../utils.js";
import { ESTATS, PRIORITATS } from "../services/incidenciesService.js";

function opcions(llista, seleccionat) {
  let html = "";
  for (const valor of llista) {
    let marcat = "";
    if (valor === seleccionat) {
      marcat = " selected";
    }
    html += `<option value="${escaparHtml(valor)}"${marcat}>${escaparHtml(valor)}</option>`;
  }
  return html;
}

function missatgeError(errors, camp) {
  if (!errors[camp]) {
    return "";
  }
  return `<p class="error" id="error-${camp}">${escaparHtml(errors[camp])}</p>`;
}

function atributsError(errors, camp) {
  if (!errors[camp]) {
    return "";
  }
  return ` aria-invalid="true" aria-describedby="error-${camp}"`;
}

export function Formulari(dades, errors, mode, id) {
  let titolPagina = "Nova incidència";
  let tornar = "#/incidencies";

  if (mode === "editar") {
    titolPagina = "Editar incidència";
    tornar = "#/incidencies/" + escaparHtml(id);
  }

  return `
    <h2>${titolPagina}</h2>
    <form data-action="desar" data-mode="${mode}" data-id="${escaparHtml(id)}" novalidate>
      <div class="camp">
        <label for="titol">Títol</label>
        <input type="text" id="titol" name="titol" value="${escaparHtml(dades.titol)}"${atributsError(errors, "titol")}>
        ${missatgeError(errors, "titol")}
      </div>
      <div class="camp">
        <label for="descripcio">Descripció</label>
        <textarea id="descripcio" name="descripcio"${atributsError(errors, "descripcio")}>${escaparHtml(dades.descripcio)}</textarea>
        ${missatgeError(errors, "descripcio")}
      </div>
      <div class="camp">
        <label for="assignat">Assignat a</label>
        <input type="text" id="assignat" name="assignat" value="${escaparHtml(dades.assignat)}"${atributsError(errors, "assignat")}>
        ${missatgeError(errors, "assignat")}
      </div>
      <div class="camp">
        <label for="estat">Estat</label>
        <select id="estat" name="estat"${atributsError(errors, "estat")}>
          ${opcions(ESTATS, dades.estat)}
        </select>
        ${missatgeError(errors, "estat")}
      </div>
      <div class="camp">
        <label for="prioritat">Prioritat</label>
        <select id="prioritat" name="prioritat"${atributsError(errors, "prioritat")}>
          ${opcions(PRIORITATS, dades.prioritat)}
        </select>
        ${missatgeError(errors, "prioritat")}
      </div>
      <button type="submit" class="boto">Desa</button>
      <a class="boto secundari" href="${tornar}">Cancel·la</a>
    </form>
  `;
}
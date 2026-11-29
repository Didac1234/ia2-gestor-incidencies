# Gestor d'incidències (IA2)

SPA amb JavaScript pur i Vite per gestionar incidències informàtiques.

## Instal·lació

    npm install

## Scripts

- `npm run dev`: servidor de desenvolupament
- `npm run build`: compila a la carpeta dist
- `npm run preview`: prova la versió compilada

## Estructura

- `index.html`: capçalera, menú i el contenidor `#app`
- `src/main.js`: pinta la vista al contenidor
- `src/components/Llistat.js`: funció que retorna l'HTML de la taula
- `src/services/incidenciesService.js`: dades de les incidències (en memòria en aquesta versió)
- `src/utils.js`: funció que escapa el text abans de fer servir innerHTML

## Rutes

Encara no hi ha rutes (s'afegeixen a E02).

## Persistència

Encara no hi ha persistència: les dades es perden en recarregar (s'afegeix a E05).

## Comprovacions

- Dades de mostra: es mostren les 5 incidències. OK
- Taula buida: es mostra el missatge "No hi ha incidències". OK
- Títol amb etiquetes HTML: es mostra com a text. OK

## Limitacions conegudes

- No hi ha navegació, formulari, filtre ni eliminació encara.

## Traçabilitat

| Exercici | Sessions | Branca | Commits obligatoris (SHA) | PR (URL) | Etiqueta i SHA de merge | Comprovacions/resultat |
|---|---|---|---|---|---|---|
| E01 | S2, S5 i S6 | ia2/e01-llistat | pendent | pendent | v0.1.0 (SHA pendent) | Dades de mostra, taula buida, HTML escapat: OK |
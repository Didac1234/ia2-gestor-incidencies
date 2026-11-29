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
- src/router.js: interpreta la ruta del hash
- src/components/Detall.js: vista de detall
- src/components/NoTrobat.js: missatge per a rutes o IDs inexistents

## Rutes

#/incidencies: llistat
#/incidencies/ID: detall
Una ruta desconeguda o un ID inexistent mostra un missatge i un enllaç al llistat. hashchange es registra una sola vegada.

## Persistència

Encara no hi ha persistència: les dades es perden en recarregar (s'afegeix a E05).

## Comprovacions

- Dades de mostra: es mostren les 5 incidències. OK
- Taula buida: es mostra el missatge "No hi ha incidències". OK
- Títol amb etiquetes HTML: es mostra com a text. OK
Llistat → detall → retorn: OK
Enrere/Endavant: OK
URL directa a un detall: OK
ID inexistent i ruta inexistent: OK

## Limitacions conegudes

"Encara no es pot crear, editar, eliminar ni filtrar. Les dades no es conserven en recarregar (E05)."

## Traçabilitat

| Exercici | Sessions | Branca | Commits obligatoris (SHA) | PR (URL) | Etiqueta i SHA de merge | Comprovacions/resultat |
|---|---|---|---|---|---|---|
| E02 | S3 i S6 | ia2/e02-vistes | SHA commit 1, SHA commit 2 | pendent | v0.2.0 (SHA pendent) | Llistat→detall→retorn, Enrere/Endavant, URL directa, ID/ruta inexistents: OK |
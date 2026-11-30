# Vianda — Estils de les noves pantalles (revisió 30/11/2026)

## Objectiu

Aplicar una identitat visual coherent basada en el prototip propi de Vianda: blanc, blau-turquesa, tipografia Inter, capçaleres degradades, targetes blanques amb ombra, formularis modals i disseny de mòbil. Aquesta tasca parteix del ZIP de `main` lliurat pel grup el 30/11/2026.

**Abast:** presentació i modificacions JSX mínimes per a estils. No s'ha reescrit el sistema de dades, la navegació, els hooks ni les crides a l'API.

## Fitxers principals

- `src/index.css`: tots els estils, inclosos els nous mòduls i el responsive. La guia d'arrencada estableix CSS global fins al Sprint 3, quan es passarà a CSS Modules si correspon.
- `src/components/Layout.jsx`: classe de la barra inferior de navegació; es manté únicament l'acció real «Inici».
- `src/components/Home_Filtro.jsx` i `src/pages/Home.jsx`: filtres visibles amb classes CSS; mateixos valors interns, textos visibles en català. La Home conserva el scroll vertical independent.
- `src/components/Viaje_Header.jsx`, `Viaje_Button.jsx`, `Viaje_Resum.jsx`, `src/pages/Viaje.jsx`: capçalera fotogràfica, accés a les tres seccions, resum i barra de pressupost.
- `src/pages/Itinerario.jsx`, `src/components/Itinerario_Card.jsx`, `Itinerario_Chip.jsx`, `Itinerario_Ficha.jsx`: selector horitzontal de dies i llista cronològica vertical.
- `src/pages/Gastos.jsx`, `src/components/Gastos_Card.jsx`: targetes de transaccions i resum calculat del total visible.
- `src/pages/Actividades.jsx`, `src/components/Actividades_Card.jsx`: targetes i scroll de la llista d'activitats.
- `src/data/api.js`: moure les funcions fetch existents des de `src/utils/api_fetch.js`, perquè `utils` mantingui funcions pures com demana la guia. Actualitzats els imports de `useHome.js` i `Viaje.jsx`; la lògica dels fetch no canvia.
- `src/App.css`: era buit i no estava importat; s'ha eliminat per evitar confusió amb `index.css`.
- `docs/componentes.md`: mapa actualitzat de pantalles, components, nivells Atomic Design, estat, lògica i noms.

Els formularis `Home_Form.jsx`, `Gastos_Form.jsx` i `Actividades_Form.jsx` mantenen la seva lògica; s'aprofiten les classes CSS comunes que ja tenien.

## Comprovar abans de fer el Pull Request

1. `npm ci`, `npm run dev`, obrir el navegador i activar la vista mòbil (375×812 i 320×640).
2. Home: targetes **verticals**, una sota l'altra, scroll **dins de la llista**, capçalera/botó/filtre visibles; afegir viatge → tancar modal.
3. Detall del viatge: capçalera i accessos a Itinerari, Despeses, Activitats; comprovar `location.state` i la càrrega de l'API.
4. Itinerari: dies lliscables en horitzontal, llista vertical, fitxa modal d'activitat.
5. Despeses: comprovar el total, obrir el modal, afegir/eliminar; etiquetes i imports ben visibles.
6. Activitats: llista vertical, crear/eliminar, comprovar desbordament i modal.
7. Canviar a 320, 375, 480 i 768 px; no ha d'haver-hi scroll horitzontal global.
8. `npm run build` i `npm run lint`; consola del navegador sense errors nous.

## Punts de coordinació

- El CSS de la guia del professor és el de la seva referència assignada; aquí s'ha fet servir el **prototip propi** perquè aquesta ha estat la instrucció del grup. Cal validar amb el docent qualsevol divergència rellevant.
- **No s'han canviat noms de fitxer ni imports** dels companys. El mapatge està documentat; una normalització de noms s'hauria de fer en una tasca separada acordada amb l'equip.
- La guia rebuda correspon a l'arrencada i a Sprint 1; **no s'ha rebut una guia específica de Sprint 2**. Validar l'abast i la data d'entrega en la documentació actual de l'assignatura.
- S'ha usat assistència d'IA per a la revisió i els estils; reflectir-ho al registre d'IA i a `AGENTS.md` si el grup el manté.
- El projecte depèn d'una API MockAPI externa. Sense resposta de l'API no es pot verificar del tot la navegació a detall i els continguts remots.

## Publicació al repositori compartit

Des d'un clon actualitzat, en una branca de la tasca de Trello (nom orientatiu `s2-estils-vianda`):

```bash
git switch main
git pull origin main
git switch -c s2-estils-vianda
# Copiar NOMÉS els fitxers del ZIP de canvis i revisar git diff
npm ci
npm run build
npm run lint
git add src docs README.md
git commit -m "style: unificar pantalles de Vianda amb el prototip" -m "CSS global responsive per a Viatge, Itinerari, Despeses i Activitats, className i mapa de components. Canvis preparats amb suport d'IA i subjectes a revisió de l'equip."
git push -u origin s2-estils-vianda
```

A GitHub: **Compare & pull request**, destí `main`, assignar un altre company com a reviewer i integrar després de l'aprovació. Si el grup ja té una branca de la mateixa tasca, utilitzar aquella en lloc de crear-ne una de duplicada.

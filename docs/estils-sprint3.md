# Sprint 3 — CSS Modules de Vianda

## Objectiu
Separar les regles visuals que fins al Sprint 2 eren a `src/index.css` en CSS Modules, com demana la guia del Sprint 3. Es manté el disseny mobile-first i la separació entre la lògica React i la presentació.

## Estructura
- `src/index.css`: variables de disseny (`--color-primary`, tipografia, radi), reset, focus global i preferència de moviment reduït.
- `src/components/*.module.css`: estils de targetes de viatge, activitats i despeses; botons del viatge; filtre, cronologia, capçaleres i navegació inferior.
- `src/pages/*.module.css`: estructura de Home, Viatge, Itinerari, Despeses, Perfil i pàgina 404.
- `src/components/FormShared.module.css`: camps i modal comuns a crear viatge, despesa i activitat, i fitxa d'activitat.
- `src/components/Shared.module.css`: botons, enllaços per tornar, targetes base i controls reutilitzats.
- `src/pages/PageShared.module.css`: estructura reutilitzada de capçaleres, scroll intern i estats buits.

## Com funciona
Els components importen `styles` des de `./Component.module.css`. Les classes es refereixen mitjançant `className={styles["nom-classe"]}`; els mòduls compartits es referencien com `formStyles`, `sharedStyles` o `pageStyles`. Les classes condicionals segueixen vinculades a l'estat i als atributs accessibles (`aria-pressed`, `aria-current`).

## Compromisos
Per evitar repetir les mateixes declaracions en tots els formularis, s'ha creat un mòdul compartit. Les classes globals d'interfície s'han extret, però no s'ha alterat la lògica de dades, el Context, els hooks, les rutes ni les peticions a l'API.

## Comprovacions que ha de fer el grup
1. Executar `npm ci`, `npm run build` i `npm run lint`.
2. Revisar visualment Home, Perfil, Viatge, Activitats, Despeses i Itinerari en 320, 375 i 480 px.
3. Provar el scroll vertical intern de la Home, la selecció de filtres i dies, l'obertura i tancament dels formularis, els enllaços i el footer.
4. Comprovar la consola del navegador i les captures en mòbil.
5. Revisar el PR amb una altra persona abans de fusionar-lo a `main`.

## Registre d'IA
Migració dels selectors i adaptació de `className` assistida amb IA, amb revisió dels punts compartits i els estats condicionals. La compilació completa i la revisió visual en dispositiu real **queden pendents**; no s'han de marcar com a superades sense executar-les.

## Branca
`s3-css-modules` — sense canvis directes a `main`.

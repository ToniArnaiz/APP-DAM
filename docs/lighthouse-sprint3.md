# Sprint 3 — Lighthouse i bateria d'accessibilitat

## Estat i metodologia

**Estat inicial (17/12/2026):** el desplegament de GitHub Pages falla al pas `actions/configure-pages@v5` amb `Get Pages site failed: Not Found`. Per aquesta raó **encara no s'ha executat Lighthouse sobre la web publicada**. No s'han inventat puntuacions ni captures.

**Evidència de la incidència:** https://github.com/ToniArnaiz/APP-DAM/actions/runs/50033810538

Per completar l'entrega el propietari/administrador del repositori ha d'activar Pages a `Settings → Pages → Build and deployment → GitHub Actions`, tornar a executar el workflow `Deploy Vianda to GitHub Pages` i comprovar que el resultat és `success`.

## Revisió estàtica prèvia (abans de Lighthouse)

L'anàlisi del codi CSS ha identificat aquests punts, que es corregeixen en el PR associat a aquesta documentació. **No són resultats de Lighthouse**.

| Element | Situació anterior verificada al CSS | Correcció aplicada | Comprovació posterior |
| --- | --- | --- | --- |
| Botó d'eliminar activitats/despeses | Alçada mínima 32 px | Mínim 44 px | Pendent de provar al mòbil |
| Enllaç de tornar al viatge | 38 × 38 px | 44 × 44 px | Pendent de provar al mòbil |
| Botó de tancar modal | 33 × 33 px | 44 × 44 px | Pendent de provar al mòbil |
| Botó d'eliminar viatge | 35 × 35 px | 44 × 44 px | Pendent de provar al mòbil |
| Filtres de la Home | Alçada mínima 36 px | Mínim 44 px | Pendent de provar al mòbil |
| Text dels filtres | Contrast calculat de 4,45:1 (#60737c sobre #edf4f6) | Color #4d606a, contrast aproximat 5,90:1 | Pendent de comprovació visual |
| Gradient dels botons principals | Extrem clar #168faf: contrast aproximat 3,76:1 sobre blanc | Extrem #0f7597: contrast aproximat 5,23:1 sobre blanc | Pendent de Lighthouse |
| Nota del Perfil | Text #697f89 sobre blanc: 4,20:1 | #516b74: 5,67:1 | Pendent de comprovació visual |

Els contrastos indicats són **càlculs estàtics** dels colors CSS, no mesures de Lighthouse. Els gradients i els estats `:hover` s'han de validar visualment.

## Execució de Lighthouse en versió publicada

Amb l'app publicada, obrir Chrome en finestra d'incògnit, DevTools → Lighthouse, seleccionar **Mobile** i les categories **Performance** i **Accessibility**. Auditar i desar les captures de les pantalles:

1. Home: `/APP-DAM/`
2. Perfil: `/APP-DAM/perfil`
3. Detall d'un viatge existent: `/APP-DAM/viaje/:id`
4. Itinerari: `/APP-DAM/viaje/:id/itinerario`
5. Activitats: `/APP-DAM/viaje/:id/actividades`
6. Despeses: `/APP-DAM/viaje/:id/gastos`
7. No trobada: ruta inexistent, si s'inclou en les pantalles a comprovar.

Cal fer **un registre abans i després** de les correccions; si la publicació s'ha fet després de les correccions, no s'han d'inventar puntuacions antigues: s'explica la seqüència real i només s'anoten mesures realment obtingudes.

| Pantalla | Performance abans | Accessibility abans | Performance després | Accessibility després | Captures |
| --- | --- | --- | --- | --- | --- |
| Home | No mesurat | No mesurat | Pendent | Pendent | Pendent |
| Perfil | No mesurat | No mesurat | Pendent | Pendent | Pendent |
| Viatge | No mesurat | No mesurat | Pendent | Pendent | Pendent |
| Itinerari | No mesurat | No mesurat | Pendent | Pendent | Pendent |
| Activitats | No mesurat | No mesurat | Pendent | Pendent | Pendent |
| Despeses | No mesurat | No mesurat | Pendent | Pendent | Pendent |

## Bateria manual de la classe 7 (en mòbil)

| Prova | Com es comprova | Estat |
| --- | --- | --- |
| Contrast dels textos | Comparar text i fons, incloent botons i estats d'error; contrast normal mínim 4,5:1 | Pendent de prova al mòbil |
| No dependre només del color | Comprovar que el filtre/selector actiu també té text, estructura o estat accessible; inspeccionar `aria-pressed` | Pendent de prova al mòbil |
| Grandària dels elements tàctils | Comprovar controls d'acció principals amb un dit: 44 × 44 px o més, si no hi ha altra justificació | Pendent de prova al mòbil |
| Focus visible | Navegar amb Tab i Shift+Tab per a tots els controls; el focus no ha de desaparèixer ni quedar tapat | Pendent de prova al mòbil |
| Noms accessibles | Revisar amb lector de pantalla el botó de tancar, el d'eliminar, els filtres, la navegació i els formularis | Pendent de prova al mòbil |
| Formularis | Comprovar etiquetes, confirmació de desament i errors | Pendent de prova al mòbil |
| Scroll i responsive | Revisar 320, 375 i 480 px sense tallar contingut ni tapar botons amb el footer | Pendent de prova al mòbil |
| App instal·lada | Confirmar instal·lació, reobertura i persistència; comprovar estat offline si es requereix | Pendent: depèn de Pages i de la PWA |

## Rendiment

L'última compilació de producció de GitHub Actions ha generat un fitxer d'imatge de perfil d'uns **2 MB**, que pot afectar la velocitat de càrrega. La reducció de pes o l'ús de WebP s'ha d'acordar amb l'equip i mesurar després de publicar; no s'ha modificat aquest recurs en el PR d'accessibilitat per evitar alterar les imatges del grup.

## Registre d'IA

Revisió estàtica de CSS i preparació de l'estructura documental assistides amb IA. **Les proves reals de Lighthouse i mòbil han de ser executades i registrades amb evidències; no es consideren superades.**

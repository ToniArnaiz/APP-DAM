# Sprint 3 — Informe Lighthouse i accessibilitat

## 1. Objectiu i metodologia

Auditar la versió publicada de Vianda a GitHub Pages, corregir incidències reals d'accessibilitat i bones pràctiques, i documentar les mesures de rendiment.

- **Web:** https://toniarnaiz.github.io/APP-DAM/
- **Primera auditoria:** 17/12/2026, 13:05 (hora de Barcelona), Chrome, Lighthouse 13.6.0.
- **Configuració:** mode **Mobile**, navegació completa, dispositiu emulat Android 11 (moto g power 2022).
- **Evidència:** informe HTML de Lighthouse exportat a les 13:05, facilitat per un membre del grup, anomenat `toniarnaiz.github.io-20261217T130535.html`. El fitxer conté captures i dades de la sessió; no s'incorpora al repositori per no publicar dades personals.
- **Abast:** només la **Home**. Les puntuacions no es poden extrapolar automàticament a les altres pantalles.
- **Fase:** les xifres següents són les de la **versió publicada abans d'integrar les correccions del PR #36**.

## 2. Resultats reals de la primera auditoria

| Categoria | Primera auditoria — Home | Després de les correccions |
| --- | ---: | --- |
| Performance | **99/100** | Pendent de repetir |
| Accessibility | **96/100** | Pendent de repetir |
| Best Practices | **96/100** | Pendent de repetir |
| SEO | **100/100** | Pendent de repetir |

Indicadors de rendiment observats: **FCP 1,6 s**, **LCP 1,6 s**, **Speed Index 1,6 s**, **TBT 10 ms** i **CLS 0,001**.

Aquestes dades provenen de l'HTML real de Lighthouse; no són estimacions.

## 3. Incidències identificades per Lighthouse i correccions

| Categoria | Evidència real de Lighthouse | Acció | Estat |
| --- | --- | --- | --- |
| Accessibilitat · contrast | Els filtres no seleccionats **Passats** i **Futurs** tenen contrast **4,45:1** (`#60737c` sobre `#edf4f6`). El mínim exigit per al text normal és **4,5:1**. | A `Home_Filtro.module.css`, substituir el color de text per `#4d606a` (contrast calculat aproximadament **5,90:1**). | Corregit al PR #36; pendent de verificar publicat |
| Best Practices · consola | Petició a **`https://toniarnaiz.github.io/favicon.ico`** amb resposta **404**. | Afegir `public/favicon.svg` i referenciar-lo explícitament des de `index.html` com `%BASE_URL%favicon.svg`, seguint `base: '/APP-DAM/'` de Vite. | Corregit al PR #36; pendent de verificar publicat |
| Performance · imatge | La foto de perfil PNG descarregada ocupa **2.038.562 bytes**, tot i mostrar-se en un espai molt petit (aprox. 38–44 px). Lighthouse estima **1.990 KiB** de reducció potencial. | Crear una versió comprimida **WebP/AVIF** de 96–128 px d'ample, preferiblement inferior a 20 KiB, i fer-la servir a Home i Perfil. | **Pendent**, cal preparar i revisar el recurs original amb el grup |
| Performance · renderització | Google Fonts i el full CSS figuren com a recursos que bloquegen la renderització. Estalvi potencial aproximat de **790 ms**, segons el simulador de Lighthouse. | Comprovar si convé carregar la font Inter localment, fer servir una pila de fonts de sistema o optimitzar la càrrega CSS, sense degradar el disseny. | Proposta de millora; no modificat |
| Performance · codi | Lighthouse indica aproximadament **38 KiB** de JavaScript no utilitzat a la càrrega inicial de la Home. | Revisar la possibilitat de dividir el codi per rutes, sempre que sigui admissible en la matèria. | Proposta; no modificat |

**Important:** els estalvis indicats són oportunitats estimades per Lighthouse, no millores ja mesurades ni noves puntuacions.

## 4. Millores preventives a partir de la revisió del CSS (no mesurades per Lighthouse)

| Element | Abans | Modificació al PR #36 | Verificació |
| --- | --- | --- | --- |
| Botó d'eliminar activitats/despeses | Alçada mínima de 32 px | Mínim 44 px | Pendent de prova tàctil |
| Tornar al viatge | 38 × 38 px | 44 × 44 px | Pendent de prova tàctil |
| Tancar formulari | 33 × 33 px | 44 × 44 px | Pendent de prova tàctil |
| Eliminar viatge | 35 × 35 px | 44 × 44 px | Pendent de prova tàctil |
| Filtres de la Home | 36 px d'alçada | Mínim 44 px | Pendent de prova tàctil |
| Gradient dels botons principals | Extrem clar `#168faf` (contrast teòric ~3,76:1 sobre blanc) | Extrem `#0f7597` (~5,23:1 sobre blanc) | Pendent de prova visual |
| Nota del Perfil | `#697f89` (~4,20:1 sobre blanc) | `#516b74` (~5,67:1 sobre blanc) | Pendent de prova visual |

## 5. Bateria manual de la classe 7

| Comprovació | Procediment | Estat |
| --- | --- | --- |
| Contrast de text | Verificar filtres, textos informatius i botons (text normal 4,5:1 o superior) | Pendent de repetir sobre la versió corregida |
| No dependre només del color | Comprovar estats seleccionats amb `aria-pressed` i etiquetes | Pendent |
| Elements tàctils | Inspeccionar dimensions reals dels controls a 320/375/480 px | Pendent |
| Focus visible | Navegar amb Tab i Shift+Tab sense perdre el focus | Pendent |
| Noms accessibles | Revisar amb lector de pantalla el botó de tancar, eliminar, tornar, filtres i formularis | Pendent |
| Formularis | Confirmar etiquetes i missatges d'èxit/error | Pendent |
| Responsive i scroll | Verificar que la navegació inferior no tapa contingut i que l'scroll intern funciona | Pendent |
| App instal·lable | Provar instal·lació i reobertura al mòbil; si la guia demana offline, validar-lo també | Pendent |

## 6. Auditoria després del merge

Després d'integrar el PR #36 a `main` i de confirmar **Deploy Vianda to GitHub Pages — success**:

1. Obrir la web publicada amb Chrome, preferentment en finestra d'incògnit i sense extensions.
2. Tornar a executar Lighthouse en **Mobile**, categories **Performance**, **Accessibility**, **Best Practices** i **SEO**.
3. Exportar el nou informe HTML, guardar captures de les puntuacions i comprovar que desapareixen les incidències de contrast i favicon.
4. Afegir una taula **abans/després amb resultats mesurats**, sense inventar dades.
5. Repetir Lighthouse a Perfil, detall de viatge, Itinerari, Activitats i Despeses amb rutes/dades reals. A les rutes que depenen de dades locals, registrar l'estat i el contingut provat.

| Pantalla | Performance | Accessibility | Best Practices | SEO | Evidència |
| --- | --- | --- | --- | --- | --- |
| Home — primera auditoria | 99 | 96 | 96 | 100 | HTML del 17/12/2026, 13:05 |
| Home — després | Pendent | Pendent | Pendent | Pendent | Pendent |
| Perfil | Pendent | Pendent | Pendent | Pendent | Pendent |
| Viatge | Pendent | Pendent | Pendent | Pendent | Pendent |
| Itinerari | Pendent | Pendent | Pendent | Pendent | Pendent |
| Activitats | Pendent | Pendent | Pendent | Pendent | Pendent |
| Despeses | Pendent | Pendent | Pendent | Pendent | Pendent |

## 7. Estat de publicació i PR

La incidència inicial de GitHub Pages, `Get Pages site failed: Not Found`, s'ha resolt. L'execució https://github.com/ToniArnaiz/APP-DAM/actions/runs/50035249832 confirma un desplegament correcte el 17/12/2026.

**PR de correccions:** https://github.com/ToniArnaiz/APP-DAM/pull/36. Les modificacions d'aquest PR encara requereixen revisió, merge i una nova auditoria.

## 8. Ús d'intel·ligència artificial

L'anàlisi de l'HTML de Lighthouse, l'extracció de resultats, la revisió de CSS i les propostes de millora s'han fet amb suport d'IA. Les puntuacions, els nodes afectats i les incidències consignades provenen de l'informe real; no s'han creat proves ni mètriques fictícies.

# AGENTS.md · [Vianda] · DAM 2026-27

## Quiénes somos

Somos estudiantes de DAM del curso 2026-27 que estamos aprendiendo o a crear aplicaciones con React.
Nuestro proyecto es Vianda, una aplicación para organizar viajes, desarrollada a partir de nuestro propio prototipo visual y utilizando los conceptos aprendidos en clase.
La IA debe actuar como copiloto, ayudándonos a entender el código y a resolver problemas. Si una solución requiere una tecnología que todavía no hemos estudiado, debe avisarnos y sugerir otra opción que sí se permita.

## Stack

- React con Vite.
- JavaScript y JSX, sin TypeScript.
- HTML y CSS.
- CSS global en `src/index.css`.
- React Router DOM para la navegación.
- MockAPI para la obtención de datos.
- Git y GitHub para el control de versiones.
- Trello para la organización de las tareas.

### Organización del proyecto

- `src/components/`: componentes visuales reutilizables.
- `src/pages/`: pantallas de la aplicación.
- `src/data/`: datos y comunicación con la API.
- `src/data/api.js`: todas las peticiones a la API.
- `src/hooks/`: custom hooks, estado, lógica y efectos.
- `src/utils/`: funciones puras y cálculos reutilizables.
- `src/assets/`: imágenes y recursos visuales.
- `docs/`: documentación del proyecto.

No se puede instalar ninguna dependencia nueva sin
consultarlo previamente con el equipo y el profesor.

## Permitido (hasta el Sprint 2)

### Sprint 1

- Componentes funcionales de React.
- JSX.
- Props.
- useState.
- Renderizado condicional.
- Renderizado de listas mediante map().
- Gestión de eventos mediante React.
- Formularios controlados.
- Métodos de arrays como map(), filter(), find() y reduce().
- CSS global.
- Atomic Design.
- Funciones auxiliares reutilizables.

### Sprint 2

- useEffect para sincronizar con elementos externos a React.
- fetch para realizar peticiones a la API.
- Funciones asíncronas mediante async y await.
- Gestión de errores mediante try y catch.
- Carga de datos desde un único archivo src/data/api.js.
- Estado de carga (cargando).
- Estado de error con opción de reintentar.
- Estado sin resultados.
- Custom hooks en src/hooks/ mediante archivos .js.
- Debounce mediante setTimeout cuando sea necesario.
- Limpieza de los efectos.
- React Router.
- Routes y Route.
- Link y NavLink.
- useParams para obtener parámetros de la URL.
- Rutas dinámicas mediante identificadores.
- Ruta de no encontrado mediante path="\*".
- Rutas anidadas mediante Outlet.
- Layout común para las pantallas.
- useNavigate para navegar después de una acción.
- useRef para acceder a elementos, por ejemplo, darles foco.
- Desestructuración.
- Operador spread.
- Operadores ternarios.
- Operador ??.
- Forma funcional de los setters de estado.

## Prohibido

- document.querySelector.
- innerHTML.
- addEventListener para gestionar eventos de la interfaz directamente en el DOM.
- Manipulación directa del DOM fuera de React.
- TypeScript.
- Redux y otras librerías externas de gestión de estado sin autorización.
- Axios y otras librerías externas para peticiones HTTP sin autorización.
- Tailwind CSS y Bootstrap sin autorización.
- Instalar dependencias sin consultar previamente.
- Realizar peticiones a la API desde los componentes.
- Realizar peticiones a la API fuera de src/data/api.js.
- Colocar cálculos y lógica de negocio en componentes visuales.
- Utilizar useEffect para cálculos que no requieren sincronización con elementos externos.
- Declarar directamente como async la función de useEffect.
- Ejecutar peticiones asíncronas en el cuerpo del componente.
- Utilizar APIs que requieran una clave privada.
- Utilizar tecnologías que todavía no se hayan visto en clase sin consultar al profesor.

## Cómo tiene que responder

- Actuar como copiloto y no sustituir el trabajo del equipo.
- Presentar un plan de entre 3 y 5 líneas antes del código.
- Indicar qué concepto aprendido en clase se utiliza.
- Explicar el código de manera sencilla y comprensible.
- Trabajar sobre un componente o archivo cada vez.
- No generar pantallas completas.
- Revisar nuestro código sin reescribirlo innecesariamente.
- Respetar la estructura y los nombres del proyecto.
- Reutilizar los componentes existentes.
- No modificar archivos ajenos a la tarea asignada.
- Mantener los textos de la interfaz en catalán.
- Separar la lógica de la presentación.
- Mantener el estado y los efectos en custom hooks.
- Mantener los cálculos en funciones puras de src/utils/.
- Mantener las llamadas a la API en src/data/api.js.
- Tener en cuenta los estados de carga, error y sin resultados.
- Diferenciar los nombres de las props propias de los eventos nativos de React (onCambio en lugar de onChange).
- Avisar si una solución utiliza conceptos no permitidos.
- Explicar los errores y proponer cómo solucionarlos.
- Proponer mensajes de commit con el formato establecido.
- Indicar qué parte del trabajo ha recibido asistencia de IA.

### Formato de los commits

- Qué: cambios realizados.
- Por qué: motivo de los cambios.
- Cómo: explicación de la implementación.
- Referencia: tarea, tarjeta de Trello o referencia.
- Concepto: concepto de clase utilizado.
- IA: asistencia recibida de inteligencia artificial.

## Nuestro proyecto

- **App:** Vianda — Aplicación para organizar viajes, gestionar actividades, planificar itinerarios y controlar gastos y presupuestos.
- **Referencia:** Prototipo visual propio desarrollado por el equipo.
- **Pantallas del Sprint 2:**
  - Home: listado y gestión de viajes.
  - Viaje: detalle y resumen de un viaje.
  - Actividades: listado, creación y eliminación de actividades.
  - Itinerario: organización cronológica de las actividades por días.
  - Gastos: gestión de gastos y control del presupuesto.
  - No encontrado: aviso cuando una ruta o un viaje no existe (requisito del Sprint 2).
- **Modelo de datos:** `docs/datos.md`
- **Componentes de cada pantalla:** `docs/componentes.md`

## Lo que hemos aprendido

- Mantener el estado de los filtros de Home en useHome, no en los componentes individuales de los filtros.
- Separar las llamadas a la API de los componentes visuales.
- Centralizar las peticiones a la API en src/data/api.js.
- No confundir la modificación del estado local de React con la persistencia de datos en la API.
- Reutilizar los componentes existentes antes de crear componentes nuevos.
- Mantener los estilos globales en src/index.css.
- Comprobar el diseño responsive desde un dispositivo móvil real.
- No modificar archivos que no correspondan a la tarea asignada.
- Comprobar qué archivos contiene un commit antes de crear un Pull Request.
- Resolver los conflictos de Git antes de realizar nuevos commits.

# AGENTS.md · [Vianda] · DAM 2026-27

## Quiénes somos

Somos estudiantes de DAM del curso 2026-27 que estamos
aprendiendo a crear aplicaciones con React.

Nuestro proyecto es Vianda, una aplicación para organizar
viajes, desarrollada a partir de nuestro propio prototipo
visual y utilizando los conceptos aprendidos en clase.

La IA debe actuar como copiloto, ayudándonos a entender
el código y a resolver problemas. Si una solución requiere
una tecnología que todavía no hemos estudiado, debe
avisarnos y sugerir otra opción que sí se permita.

## Stack

- React con Vite.
- JavaScript y JSX, sin TypeScript.
- HTML y CSS.
- CSS global en src/index.css y src/App.css.
- CSS Modules.
- React Router DOM para la navegación.
- React Context para compartir estados.
- Local Storage para la persistencia local.
- MockAPI para la obtención de datos.
- Vitest para las pruebas unitarias.
- Git y GitHub para el control de versiones.
- GitHub Pages para la publicación.
- Lighthouse para analizar accesibilidad y rendimiento.
- Trello para la organización de las tareas.

### Organización del proyecto

- `src/components/`: componentes visuales reutilizables.
- `src/pages/`: pantallas de la aplicación.
- `src/context/`: contextos y proveedores de React.
- `src/data/`: datos locales y constantes.
- `src/hooks/`: custom hooks, estado, lógica y efectos.
- `src/utils/`: funciones auxiliares y cálculos reutilizables.
- `src/utils/api_fetch.js`: todas las peticiones a la API.
- `src/assets/`: imágenes y recursos visuales.
- `docs/`: documentación del proyecto.

Los archivos CSS Modules se sitúan junto a los componentes
o pantallas correspondientes.

Las pruebas unitarias se sitúan junto a las funciones
que comprueban, utilizando la extensión .test.js.

No se puede instalar ninguna dependencia nueva sin
consultarlo previamente con el equipo y el profesor.

## Permitido (hasta el Sprint 3)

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
- Carga de datos desde un único archivo:
  src/utils/api_fetch.js.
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

### Sprint 3

#### Context

- createContext para crear contextos compartidos.
- Provider para proporcionar datos a diferentes componentes.
- useContext para acceder a los datos compartidos.
- Compartir estados entre diferentes pantallas.
- Centralizar los datos de un viaje mediante ViajeProvider.
- Mantener los estados locales cuando no sea necesario
  compartirlos con otros componentes.

#### Local Storage

- localStorage.getItem para recuperar datos.
- localStorage.setItem para guardar datos.
- localStorage.removeItem cuando sea necesario eliminar datos.
- JSON.stringify para convertir objetos en cadenas.
- JSON.parse para recuperar objetos almacenados.
- Gestión de errores mediante try y catch.
- Validación de los datos recuperados.
- Persistencia de los datos del perfil del usuario.

#### CSS Modules

- Archivos de estilos con extensión .module.css.
- Importación de estilos desde los componentes.
- Utilización de clases mediante styles.nombreClase.
- Separación de los estilos de componentes y pantallas.
- Reutilización de estilos compartidos.
- CSS global para los estilos generales de la aplicación.

#### Pruebas unitarias con Vitest

- Archivos de pruebas con extensión .test.js.
- describe para agrupar pruebas.
- test o it para definir pruebas individuales.
- expect para comprobar los resultados.
- Pruebas de funciones puras de src/utils/.
- Comprobación de casos habituales y casos límite.
- Al menos una prueba unitaria por integrante del equipo.
- Un mínimo de tres pruebas unitarias por equipo.

#### Publicación

- Publicación de la aplicación mediante GitHub Pages.
- Generación de la versión de producción mediante Vite.
- Configuración necesaria para que funcionen los recursos
  y la navegación en la aplicación publicada.
- Preparación de la aplicación para instalarla en el móvil,
  utilizando los procedimientos vistos en clase.

#### Accesibilidad y rendimiento

- Utilización de Lighthouse.
- Análisis de la accesibilidad de la aplicación publicada.
- Análisis del rendimiento de la aplicación publicada.
- Corrección de los problemas detectados.
- Uso de HTML semántico.
- Etiquetas descriptivas en los formularios.
- Textos alternativos en las imágenes cuando corresponda.
- Contraste adecuado entre textos y fondos.

#### Comprobación en dispositivos móviles

- Instalación de la aplicación en un dispositivo móvil.
- Comprobación de la navegación entre pantallas.
- Comprobación del funcionamiento de los formularios.
- Comprobación de la persistencia de los datos.
- Comprobación del diseño responsive.
- Verificación del funcionamiento de la aplicación
  tanto en el ordenador como en el móvil.

## Prohibido

- document.querySelector.
- innerHTML.
- addEventListener para gestionar eventos de la interfaz
  directamente en el DOM.
- Manipulación directa del DOM fuera de React.
- TypeScript.
- Redux y otras librerías externas de gestión de estado
  sin autorización.
- Axios y otras librerías externas para peticiones HTTP
  sin autorización.
- Tailwind CSS y Bootstrap sin autorización.
- Instalar dependencias sin consultar previamente.
- Realizar peticiones a la API desde los componentes.
- Realizar peticiones a la API fuera de
  src/utils/api_fetch.js.
- Colocar cálculos y lógica de negocio en componentes
  visuales.
- Utilizar useEffect para cálculos que no requieren
  sincronización con elementos externos.
- Declarar directamente como async la función de useEffect.
- Ejecutar peticiones asíncronas en el cuerpo del componente.
- Utilizar APIs que requieran una clave privada.
- Guardar contraseñas, claves privadas o información
  sensible en Local Storage.
- Utilizar Context para estados que únicamente necesita
  un componente.
- Duplicar estados compartidos innecesariamente.
- Utilizar librerías de pruebas diferentes de Vitest
  sin autorización.
- Utilizar tecnologías que todavía no se hayan visto
  en clase sin consultar al profesor.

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
- Mantener la lógica de estado reutilizable y los efectos
  en custom hooks.
- Mantener los estados propios de la interfaz en los
  componentes o pantallas correspondientes.
- Mantener los cálculos en funciones puras de src/utils/.
- Mantener las llamadas a la API en src/utils/api_fetch.js.
- Tener en cuenta los estados de carga, error y sin resultados.
- Diferenciar los nombres de las props propias de los
  eventos nativos de React (onCambio en lugar de onChange).
- Utilizar Context cuando varias pantallas necesiten
  compartir los mismos datos.
- Utilizar Local Storage cuando sea necesario conservar
  información entre sesiones.
- Diferenciar el estado de React, la persistencia local
  y la persistencia en la API.
- Utilizar CSS Modules para los estilos específicos.
- Proponer pruebas unitarias sencillas con Vitest
  para comprobar las funciones auxiliares.
- Tener en cuenta la accesibilidad y el rendimiento.
- Tener en cuenta el funcionamiento en dispositivos móviles.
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

- **App:** Vianda — Aplicación para organizar viajes,
  gestionar actividades, planificar itinerarios y
  controlar gastos y presupuestos.

- **Referencia:** Prototipo visual propio desarrollado
  por el equipo.

### Pantallas hasta el Sprint 3

- Home: listado, creación, eliminación y filtrado de viajes.
- Viaje: detalle y resumen de un viaje.
- Actividades: listado, creación y eliminación de actividades.
- Itinerario: organización cronológica de las actividades
  por días.
- Gastos: gestión de gastos y control del presupuesto.
- Perfil: edición de los datos personales y selección
  de la moneda preferida.
- No encontrada: aviso cuando se accede a una ruta
  inexistente.

### Gestión del estado

- useHome: gestión del listado y filtrado de viajes.
- useViaje: gestión de los datos del viaje seleccionado,
  actividades, gastos, carga y errores.
- ViajeContext: contexto compartido del viaje.
- ViajeProvider: proporciona los datos del viaje a las
  pantallas Viaje, Actividades, Itinerario y Gastos.
- usePerfil: gestión de los datos personales, preferencias
  y persistencia local del perfil.

### Persistencia local

Los datos del perfil del usuario se guardan mediante
Local Storage utilizando la clave vianda.perfil.

Los datos almacenados son:

- usuario.
- nombre.
- apellidos.
- moneda.

La moneda predeterminada es EUR.

Los datos del perfil se recuperan al volver a abrir
la aplicación en el mismo entorno de almacenamiento
del navegador.

### Pruebas unitarias

Las pruebas unitarias se realizan mediante Vitest.

Se comprueban las funciones auxiliares de src/utils/
mediante archivos con extensión .test.js.

Cada integrante del equipo debe realizar al menos
una prueba unitaria.

### Documentación

- Modelo de datos: docs/datos.md.
- Componentes de cada pantalla: docs/componentes.md.
- Estilos del Sprint 1: docs/estils-sprint1.md.
- Estilos del Sprint 2: docs/estils-sprint2.md.
- Estilos del Sprint 3: docs/estils-sprint3.md.

## Lo que hemos aprendido

### Sprint 1 y Sprint 2

- Mantener el estado de los filtros de Home en useHome,
  no en los componentes individuales de los filtros.
- Separar las llamadas a la API de los componentes visuales.
- Centralizar las peticiones a la API en
  src/utils/api_fetch.js.
- No confundir la modificación del estado local de React
  con la persistencia de datos en la API.
- Reutilizar los componentes existentes antes de crear
  componentes nuevos.
- Mantener los estilos generales en src/index.css.
- Comprobar el diseño responsive desde un dispositivo
  móvil real.
- No modificar archivos que no correspondan a la tarea
  asignada.
- Comprobar qué archivos contiene un commit antes de
  crear un Pull Request.
- Resolver los conflictos de Git antes de realizar
  nuevos commits.

### Sprint 3

- Compartir los datos de un viaje entre diferentes
  pantallas mediante Context.
- Evitar transmitir continuamente los datos mediante
  el estado de navegación.
- Utilizar un Provider para centralizar el acceso
  a los datos compartidos.
- Separar la lógica de los viajes mediante useViaje.
- Separar la lógica del perfil mediante usePerfil.
- Guardar y recuperar datos mediante Local Storage.
- Validar los datos recuperados del almacenamiento local.
- Diferenciar Context de Local Storage: Context permite
  compartir el estado y Local Storage conservar los datos.
- Organizar los estilos mediante CSS Modules.
- Evitar conflictos entre los nombres de las clases CSS.
- Comprobar funciones auxiliares mediante Vitest.
- Gestionar rutas inexistentes mediante una pantalla
  de error.
- Mantener una navegación común entre Home y Perfil.

### Objetivos de finalización del Sprint 3

- Completar las pruebas unitarias de todos los integrantes.
- Publicar la aplicación en GitHub Pages.
- Analizar la aplicación mediante Lighthouse.
- Corregir los problemas de accesibilidad y rendimiento.
- Instalar la aplicación en un dispositivo móvil.
- Comprobar el funcionamiento de la aplicación instalada.
- Actualizar la documentación del proyecto.

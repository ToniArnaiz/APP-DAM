# Componentes — Vianda

Documentación de los componentes y archivos utilizados
en la aplicación, actualizada hasta el Sprint 3.

| Nombre                          | Nivel    |
| ------------------------------- | -------- |
| App.jsx                         | Core     |
| main.jsx                        | Core     |
| pages/Actividades.jsx           | Page     |
| pages/Gastos.jsx                | Page     |
| pages/Home.jsx                  | Page     |
| pages/Itinerario.jsx            | Page     |
| pages/Viaje.jsx                 | Page     |
| pages/Perfil.jsx                | Page     |
| pages/NoEncontrada.jsx          | Page     |
| components/Actividades_Card.jsx | Molécula |
| components/Actividades_Form.jsx | Molécula |
| components/Gastos_Card.jsx      | Molécula |
| components/Gastos_Form.jsx      | Molécula |
| components/Home_Card.jsx        | Molécula |
| components/Home_Filtro.jsx      | Molécula |
| components/Home_Form.jsx        | Molécula |
| components/Itinerario_Card.jsx  | Molécula |
| components/Itinerario_Chip.jsx  | Átomo    |
| components/Itinerario_Ficha.jsx | Molécula |
| components/Layout.jsx           | Template |
| components/Viaje_Button.jsx     | Átomo    |
| components/Viaje_Header.jsx     | Molécula |
| components/Viaje_Resum.jsx      | Molécula |
| context/ViajeContext.js         | Context  |
| context/ViajeProvider.jsx       | Provider |
| data/meses.js                   | Datos    |
| data/tiposGasto.js              | Datos    |
| data/viajes.js                  | Datos    |
| data/monedas.js                 | Datos    |
| hooks/useHome.js                | Hook     |
| hooks/useViaje.js               | Hook     |
| hooks/usePerfil.js              | Hook     |
| utils/api_fetch.js              | Utilidad |
| utils/rango_fechas.js           | Utilidad |
| utils/formatearImporte.js       | Utilidad |
| utils/rango_fechas.test.js      | Test     |

## Descripción

## Core

### App.jsx

Componente principal que organiza las rutas de la
aplicación mediante React Router.

En el Sprint 3 se incorpora la pantalla Perfil,
la gestión de rutas no encontradas y ViajeProvider
para compartir los datos entre las pantallas
relacionadas con un viaje.

### main.jsx

Punto de entrada que importa index.css y monta App
mediante createRoot en el elemento root, dentro
de StrictMode.

## Pages

### Actividades.jsx

Pantalla que permite visualizar, añadir y eliminar
actividades de un viaje.

En el Sprint 3, los datos de las actividades y su
actualización se gestionan mediante ViajeContext,
permitiendo compartirlos con las demás pantallas
del viaje.

Contiene Actividades_Card y Actividades_Form.

### Gastos.jsx

Pantalla que permite visualizar, añadir y eliminar
gastos de un viaje.

Muestra el importe total de los gastos realizados.
En el Sprint 3, los datos de los gastos se
comparten mediante ViajeContext.

Contiene Gastos_Card y Gastos_Form.

### Home.jsx

Pantalla principal de Vianda. Muestra los viajes
filtrados, permite abrir el formulario de creación
y eliminar viajes mediante las funciones
proporcionadas por useHome.

Contiene Home_Card, Home_Filtro y Home_Form.

### Itinerario.jsx

Pantalla que permite visualizar las actividades
del viaje organizadas por fechas y horas.

Permite seleccionar un día y abrir una ficha
con los detalles de una actividad.

En el Sprint 3, las actividades se obtienen
mediante el contexto compartido del viaje.

Contiene Itinerario_Card, Itinerario_Chip e
Itinerario_Ficha.

### Viaje.jsx

Pantalla que muestra la información general
del viaje seleccionado, su resumen y los accesos
a Actividades, Itinerario y Gastos.

En el Sprint 3, los datos del viaje se obtienen
mediante ViajeContext, en lugar de realizar
directamente la petición a la API desde la pantalla.

Contiene Viaje_Header, Viaje_Button y Viaje_Resum.

### Perfil.jsx

Nueva pantalla incorporada en el Sprint 3.

Permite visualizar y modificar los datos personales
del usuario, incluyendo nombre de usuario, nombre,
apellidos y moneda preferida.

Utiliza el hook usePerfil para gestionar el estado
del formulario y guardar los datos mediante
Local Storage.

### NoEncontrada.jsx

Pantalla que se muestra cuando el usuario accede
a una ruta que no existe dentro de la aplicación.

Permite informar al usuario del error de navegación.

## Components

### Actividades_Card.jsx

Tarjeta que muestra el nombre, fecha, hora y
descripción de una actividad.

Permite eliminar la actividad mediante la función
recibida desde la pantalla.

### Actividades_Form.jsx

Formulario modal para añadir actividades.

Recoge nombre, fecha, hora y descripción.
Construye la hora en formato YYYY-MM-DDTHH:mm:ss
y envía los datos de la nueva actividad.

### Gastos_Card.jsx

Tarjeta que muestra el nombre, importe, tipo
y descripción de un gasto.

Permite eliminar el gasto mediante la función
recibida desde la pantalla.

### Gastos_Form.jsx

Formulario modal para añadir gastos.

Recoge nombre, precio, tipo y descripción.
Convierte el precio a number y comprueba que
el tipo pertenezca a las categorías permitidas.

### Home_Card.jsx

Tarjeta que muestra el destino, título y rango
de fechas del viaje.

Utiliza Link para acceder a la pantalla del viaje
y permite eliminarlo mediante la función recibida.

### Home_Filtro.jsx

Componente que permite seleccionar los filtros
Todos, Pasados y Futuros.

Comunica el filtro seleccionado a la pantalla Home.

### Home_Form.jsx

Formulario modal de creación de viajes.

Gestiona destino, título, presupuesto y fechas.
Envía los datos del nuevo viaje y permite
cerrar el formulario.

### Itinerario_Card.jsx

Tarjeta que muestra la hora y el nombre de
una actividad dentro del itinerario.

Permite abrir su ficha de detalles.

### Itinerario_Chip.jsx

Botón que representa un día del itinerario.

Muestra el número del día y su fecha.
Permite cambiar la fecha seleccionada.

### Itinerario_Ficha.jsx

Ventana modal que muestra los detalles de una
actividad: nombre, fecha, hora y descripción.

Permite cerrar la ficha y volver al itinerario.

### Layout.jsx

Template que define la estructura general
de la aplicación.

Utiliza Outlet para mostrar las páginas
correspondientes.

En el Sprint 3, la navegación inferior permite
acceder a las pantallas Home y Perfil.

### Viaje_Button.jsx

Componente reutilizable de navegación que
permite acceder a las diferentes secciones
del viaje mediante Link.

### Viaje_Header.jsx

Cabecera que muestra el título y el rango
de fechas del viaje.

Incluye un acceso para volver al inicio.

### Viaje_Resum.jsx

Componente que muestra la próxima actividad
y el total de gastos respecto al presupuesto
del viaje.

Utiliza los datos del viaje para presentar
un resumen de su planificación.

## Context

### ViajeContext.js

Archivo incorporado en el Sprint 3 que define
el contexto compartido de un viaje.

Permite acceder a los datos del viaje desde
diferentes pantallas sin tener que transmitirlos
continuamente mediante props o el estado
de navegación.

### ViajeProvider.jsx

Proveedor del contexto del viaje.

Obtiene el identificador mediante useParams
y utiliza el hook useViaje para obtener
los datos correspondientes.

Proporciona los siguientes datos y funciones:

- viaje
- actividades
- setActividades
- gastos
- setGastos

Utiliza Outlet para mostrar las pantallas hijas.

También gestiona:

- Estado de carga.
- Estado de error.
- Reintento de la carga.
- Viaje no encontrado.

## Data

### meses.js

Objeto que contiene los nombres de los meses
del año.

Se utiliza en el itinerario y en la utilidad
rango_fechas.

### tiposGasto.js

Archivo que proporciona las categorías de gastos
mediante objetos con valor y etiqueta.

Se utiliza en el formulario de gastos.

### viajes.js

Archivo que contiene datos locales de viajes
utilizados durante el desarrollo de la aplicación.

### monedas.js

Nuevo archivo incorporado en el Sprint 3.

Contiene las opciones de moneda disponibles
para el perfil del usuario.

Cada moneda dispone de un código identificativo
y un símbolo.

## Hooks

### useHome.js

Hook personalizado utilizado por Home.jsx.

Gestiona la lógica relacionada con el listado
de viajes, su creación, eliminación y filtrado.

Permite separar la lógica de la pantalla
de su representación visual.

### useViaje.js

Nuevo hook personalizado incorporado en el Sprint 3.

Gestiona los datos del viaje seleccionado,
las actividades, los gastos y los estados
de carga y error.

Proporciona:

- viaje
- actividades
- setActividades
- gastos
- setGastos
- cargando
- error
- reintentar

Es utilizado por ViajeProvider para compartir
los datos entre las pantallas del viaje.

### usePerfil.js

Nuevo hook personalizado incorporado en el Sprint 3.

Gestiona los datos personales y las preferencias
del usuario mediante useState y Local Storage.

Proporciona:

- perfil
- simbolo
- mensaje
- cambiarCampo
- guardarPerfil

Recupera los datos almacenados mediante
localStorage.getItem y los guarda mediante
localStorage.setItem.

Utiliza la clave vianda.perfil.

También comprueba la validez de los datos
recuperados y gestiona los posibles errores
de lectura y escritura.

## Utils

### api_fetch.js

Archivo de funciones de acceso a la API.

Exporta fetch_viajes_detail y fetch_viaje_by_id,
que realizan consultas GET a MockAPI, comprueban
respuesta.ok y devuelven los datos en formato JSON.

### rango_fechas.js

Utilidad que recibe un objeto con fecha_inicio
y fecha_final y devuelve una representación
del rango de fechas.

Se utiliza en Home_Card y Viaje_Header.

### formatearImporte.js

Nueva utilidad incorporada en el Sprint 3.

Centraliza el formato de los importes monetarios
mostrados en la aplicación.

## Tests

### rango_fechas.test.js

Archivo de pruebas unitarias realizado
mediante Vitest.

Permite comprobar el funcionamiento de la
utilidad rango_fechas.js y verificar que
los rangos de fechas se representan correctamente.

## Estilos

En el Sprint 3 se incorporan CSS Modules para
separar los estilos de los componentes y las
pantallas, evitando conflictos entre clases CSS.

### Estilos de componentes

- Actividades_Card.module.css
- Gastos_Card.module.css
- Home_Card.module.css
- Home_Filtro.module.css
- Itinerario_Card.module.css
- Itinerario_Chip.module.css
- Itinerario_Ficha.module.css
- Layout.module.css
- Viaje_Button.module.css
- Viaje_Header.module.css
- Viaje_Resum.module.css
- FormShared.module.css
- Shared.module.css

### Estilos de pantallas

- Gastos.module.css
- Home.module.css
- Itinerario.module.css
- NoEncontrada.module.css
- Perfil.module.css
- Viaje.module.css
- PageShared.module.css

### Estilos generales

- App.css
- index.css

## Assets

Archivos gráficos utilizados en la aplicación.

- covers/barcelona.svg
- covers/madrid.svg
- profile.png

## Mapa de componentes

- App
  - Layout
    - Home
      - Home_Card
      - Home_Filtro
      - Home_Form
    - ViajeProvider
      - Viaje
        - Viaje_Header
        - Viaje_Button
        - Viaje_Resum
      - Actividades
        - Actividades_Card
        - Actividades_Form
      - Gastos
        - Gastos_Card
        - Gastos_Form
      - Itinerario
        - Itinerario_Chip
        - Itinerario_Card
        - Itinerario_Ficha
    - Perfil
    - NoEncontrada

## Gestión del estado

| Estado                    | Ubicación                |
| ------------------------- | ------------------------ |
| Listado de viajes         | useHome                  |
| Filtro de viajes          | useHome                  |
| Formulario de nuevo viaje | Home_Form / useHome      |
| Datos del viaje           | useViaje                 |
| Listado de actividades    | useViaje                 |
| Listado de gastos         | useViaje                 |
| Carga y error del viaje   | useViaje                 |
| Datos compartidos         | ViajeContext             |
| Apertura formulario       | Pantalla correspondiente |
| Fecha seleccionada        | Itinerario               |
| Actividad seleccionada    | Itinerario               |
| Datos del perfil          | usePerfil                |
| Moneda preferida          | usePerfil                |
| Mensaje de guardado       | usePerfil                |
| Persistencia del perfil   | Local Storage            |

Los estados compartidos del viaje se gestionan
mediante useViaje y se proporcionan a las pantallas
mediante ViajeProvider y ViajeContext.

Los estados propios de la interfaz se mantienen
en los componentes o pantallas correspondientes.

## Nota de revisión

Core, Context, Provider, Datos, Hook, Utilidad
y Test son categorías documentales adicionales,
no niveles de Atomic Design.

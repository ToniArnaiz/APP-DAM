# Componentes — Vianda

Documentación de los componentes y archivos utilizados en la aplicación.

| Nombre                          | Nivel    |
| ------------------------------- | -------- |
| App.jsx                         | Core     |
| main.jsx                        | Core     |
| pages/Actividades.jsx           | Page     |
| pages/Gastos.jsx                | Page     |
| pages/Home.jsx                  | Page     |
| pages/Itinerario.jsx            | Page     |
| pages/Viaje.jsx                 | Page     |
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
| data/meses.js                   | Datos    |
| data/tiposGasto.js              | Datos    |
| data/viajes.js                  | Datos    |
| hooks/useHome.js                | Hook     |
| utils/api_fetch.js              | Utilidad |
| utils/rango_fechas.js           | Utilidad |

## Descripción

## Core

### App.jsx

Componente principal que configura BrowserRouter y las rutas /, /viaje/:id, /viaje/:id/actividades, /viaje/:id/itinerario y /viaje/:id/gastos bajo Layout.

### main.jsx

Punto de entrada que importa index.css y monta App mediante createRoot en el elemento root, dentro de StrictMode.

## Pages

### Actividades.jsx

Pantalla que permite visualizar, añadir y eliminar actividades de un viaje. Gestiona la lista y la apertura del formulario mediante useState. Genera identificadores numéricos para las nuevas actividades y devuelve la lista actualizada mediante el estado de navegación.

### Gastos.jsx

Pantalla que permite visualizar, añadir y eliminar gastos. Gestiona la lista y el formulario mediante useState, genera identificadores numéricos y devuelve los gastos y las actividades mediante el estado de navegación.

### Home.jsx

Pantalla principal de Vianda. Muestra los viajes filtrados, permite abrir el formulario de creación y eliminar viajes mediante las funciones proporcionadas por useHome.

### Itinerario.jsx

Pantalla que obtiene las fechas únicas de las actividades, las ordena y permite seleccionar una fecha para visualizar sus actividades. Abre una ficha con los detalles de la actividad seleccionada. Los días mostrados corresponden a fechas con actividades, no necesariamente a todos los días naturales del viaje.

### Viaje.jsx

Pantalla que obtiene un viaje por su identificador mediante fetch_viaje_by_id y useEffect. Muestra los estados de carga y error, la cabecera, el resumen y los enlaces a actividades, itinerario y gastos. Prioriza las listas recibidas mediante el estado de navegación sobre las obtenidas de la API.

## Components

### Actividades_Card.jsx

Tarjeta que muestra el nombre, fecha, hora, descripción y precio cuando está disponible. Permite eliminar la actividad mediante eliminarActividad(id).

### Actividades_Form.jsx

Formulario modal para añadir actividades. Recoge nombre, fecha, hora y descripción mediante FormData. Construye la hora en formato YYYY-MM-DDTHH:mm:ss y llama a agregarActividad. No recoge el precio.

### Gastos_Card.jsx

Tarjeta que muestra el nombre, precio en euros, tipo y descripción de un gasto. Permite eliminarlo mediante eliminarGasto(id).

### Gastos_Form.jsx

Formulario modal para añadir gastos. Recoge nombre, precio, tipo y descripción. Convierte el precio a number y comprueba que el tipo pertenezca a tiposGasto antes de llamar a agregarGasto.

### Home_Card.jsx

Tarjeta que muestra el destino, título y rango de fechas del viaje. Utiliza Link para acceder a /viaje/{id} y permite eliminar el viaje mediante delete_viaje.

### Home_Filtro.jsx

Componente que permite seleccionar los filtros Todos, Pasados y Futuros. Comunica la selección mediante onFiltroChange.

### Home_Form.jsx

Formulario modal de creación de viajes. Gestiona destino, título, presupuesto y fechas mediante useState. Envía el objeto a add_viaje y permite cerrar el formulario.

### Itinerario_Card.jsx

Tarjeta que muestra la hora y el nombre de una actividad. Ejecuta onClick para abrir su ficha de detalles.

### Itinerario_Chip.jsx

Botón que muestra el número de día dentro de la lista de fechas del itinerario y la fecha con el nombre del mes. Permite cambiar la fecha seleccionada mediante setFechaSeleccionada.

### Itinerario_Ficha.jsx

Ventana modal que muestra el nombre, fecha, hora, descripción y precio de una actividad cuando están disponibles. Permite cerrar la ficha mediante cerrarFicha.

### Layout.jsx

Template que define la estructura general de la aplicación. Utiliza Outlet para mostrar las páginas correspondientes y useNavigate para volver al inicio.

### Viaje_Button.jsx

Componente reutilizable de navegación que utiliza Link y recibe titulo, url y state para acceder a las secciones del viaje.

### Viaje_Header.jsx

Cabecera que muestra el título y el rango de fechas del viaje, con un enlace para volver al inicio.

### Viaje_Resum.jsx

Componente que muestra la próxima actividad pendiente y el total de gastos respecto al presupuesto. Utiliza useState y useEffect para actualizar la referencia temporal cada minuto. Formatea fechas e importes con la configuración regional ca-ES.

## Data

### meses.js

Objeto meses con claves numéricas de 0 a 11 y nombres de los meses en castellano. Se utiliza en el itinerario y en rango_fechas.

### tiposGasto.js

Archivo que proporciona las opciones de tipos de gasto mediante objetos con valor y etiqueta, utilizados en el formulario de gastos.

### viajes.js

Exporta el array local datos_viajes con datos de viajes. La parte visible contiene identificadores numéricos, fechas como cadenas y gastos. Home obtiene sus datos de la API mediante useHome.

## Hooks

### useHome.js

Hook personalizado utilizado por Home.jsx. Carga viajes mediante fetch_viajes_detail en useEffect, registra errores en consola y permite añadir y eliminar viajes en el estado local. Filtra por fecha final: Futuros si es posterior a hoy, Pasados si es igual o anterior; Todos no aplica ese filtro. Proporciona viajesFiltrados, filtro, setFiltro, isViaje_Form_open, setIsViaje_FormOpen, add_viaje y deleteViaje.

## Utils

### api_fetch.js

Archivo de funciones de acceso a la API. Exporta fetch_viajes_detail y fetch_viaje_by_id, que realizan consultas GET a MockAPI, comprueban respuesta.ok y devuelven el JSON.

### rango_fechas.js

Utilidad que recibe un objeto con fecha_inicio y fecha_final y devuelve una representación del rango de fechas para Home_Card y Viaje_Header. Convierte las fechas mediante new Date y utiliza los nombres de meses de meses.js. Si coinciden los meses, muestra el mes una sola vez.

## Nota de revisión

Core es una categoría documental adicional, no un nivel de Atomic Design. La captura de viajes.js y la de useHome.js no muestran todo el archivo. No se ha ejecutado la aplicación.

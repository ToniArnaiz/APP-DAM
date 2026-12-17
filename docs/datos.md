# Modelo de datos

## Viaje

| Campo        | Tipo        |
| ------------ | ----------- |
| id           | number      |
| destino      | string      |
| titulo       | string      |
| presupuesto  | number      |
| fecha_inicio | Date        |
| fecha_final  | Date        |
| gastos       | Gasto[]     |
| actividades  | Actividad[] |

## Actividad

| Campo       | Tipo   |
| ----------- | ------ |
| id          | number |
| nombre      | string |
| fecha       | Date   |
| hora        | Date   |
| descripcion | string |

## Gasto

| Campo       | Tipo      |
| ----------- | --------- |
| id          | number    |
| nombre      | string    |
| descripcion | string    |
| precio      | number    |
| tipo        | TipoGasto |

## TipoGasto

Valores permitidos:

- actividad
- ocio
- transporte
- alimentos
- recuerdos

## Perfil

Modelo incorporado en el Sprint 3 para gestionar los
datos personales y las preferencias del usuario.

| Campo     | Tipo   |
| --------- | ------ |
| usuario   | string |
| nombre    | string |
| apellidos | string |
| moneda    | string |

La moneda predeterminada es EUR.

## Moneda

| Campo   | Tipo   |
| ------- | ------ |
| codigo  | string |
| simbolo | string |

Las monedas disponibles se encuentran en
`src/data/monedas.js`.

## Formato de fechas

| Campo        | Formato             |
| ------------ | ------------------- |
| fecha_inicio | YYYY-MM-DD          |
| fecha_final  | YYYY-MM-DD          |
| fecha        | YYYY-MM-DD          |
| hora         | YYYY-MM-DDTHH:mm:ss |

## API

| Método | Endpoint      | Retorno |
| ------ | ------------- | ------- |
| GET    | /viaje_detail | JSON    |
| GET    | /Viaje/{id}   | JSON    |

## Funciones API

Las funciones se encuentran en `src/utils/api_fetch.js`.

| Función             | Parámetros | Retorno |
| ------------------- | ---------- | ------- |
| fetch_viajes_detail | Ninguno    | Promise |
| fetch_viaje_by_id   | id         | Promise |

## Descripción API

### fetch_viajes_detail

Función asíncrona que obtiene los datos del recurso
viaje_detail desde MockAPI.

Los datos se utilizan en la pantalla Home para mostrar
el listado de viajes del usuario.

### fetch_viaje_by_id

Función asíncrona que obtiene los datos de un viaje
a partir de su identificador.

Los datos del viaje se utilizan en las pantallas
Viaje, Actividades, Itinerario y Gastos.

## URL base

https://6b05bed4db01cf4636090390.mockapi.io/vianda

## Gestión de errores

Si la respuesta de la API no es correcta, se genera
un error con el código de estado HTTP correspondiente.

En el Sprint 3, ViajeProvider también gestiona:

- Estado de carga del viaje.
- Errores al cargar los datos.
- Opción de reintentar la petición.
- Mensaje de viaje no encontrado.

## Context

En el Sprint 3 se incorpora Context para compartir
los datos de un viaje entre diferentes pantallas
sin tener que pasarlos continuamente mediante props.

Archivos:

- `src/context/ViajeContext.js`
- `src/context/ViajeProvider.jsx`

### Datos compartidos

| Dato           | Tipo        |
| -------------- | ----------- |
| viaje          | Viaje       |
| actividades    | Actividad[] |
| setActividades | function    |
| gastos         | Gasto[]     |
| setGastos      | function    |

ViajeProvider obtiene el identificador del viaje
mediante useParams y utiliza el hook useViaje para
obtener los datos.

El contexto proporciona estos datos a las pantallas
hijas mediante Outlet.

## Hooks personalizados

### useHome

Archivo: `src/hooks/useHome.js`

Gestiona la lógica relacionada con los viajes
de la pantalla Home.

### useViaje

Archivo: `src/hooks/useViaje.js`

Gestiona los datos y estados relacionados con
el viaje seleccionado.

| Dato           | Descripción                  |
| -------------- | ---------------------------- |
| viaje          | Datos del viaje              |
| actividades    | Listado de actividades       |
| setActividades | Actualización de actividades |
| gastos         | Listado de gastos            |
| setGastos      | Actualización de gastos      |
| cargando       | Estado de carga              |
| error          | Estado de error              |
| reintentar     | Reintentar la carga          |

### usePerfil

Archivo: `src/hooks/usePerfil.js`

Gestiona los datos personales, las preferencias
del usuario y su almacenamiento local.

| Dato          | Descripción                     |
| ------------- | ------------------------------- |
| perfil        | Datos personales del usuario    |
| simbolo       | Símbolo de la moneda            |
| mensaje       | Mensaje de confirmación o error |
| cambiarCampo  | Actualización de un campo       |
| guardarPerfil | Almacenamiento del perfil       |

## Local Storage

En el Sprint 3 se incorpora Local Storage para
guardar los datos del perfil en el navegador.

| Clave         | Datos  |
| ------------- | ------ |
| vianda.perfil | Perfil |

Funciones utilizadas:

- localStorage.getItem(): recupera los datos guardados.
- localStorage.setItem(): guarda los datos.
- JSON.parse(): convierte los datos en un objeto.
- JSON.stringify(): convierte el objeto en texto.

Los datos del perfil se mantienen después de
recargar la aplicación o cerrar el navegador.

También se comprueba que los datos recuperados
sean válidos y se gestionan los posibles errores
de lectura y escritura.

## Archivos de datos

| Archivo       | Descripción                |
| ------------- | -------------------------- |
| viajes.js     | Datos de viajes            |
| meses.js      | Datos de los meses del año |
| tiposGasto.js | Categorías de gastos       |
| monedas.js    | Monedas disponibles        |

## Utilidades

| Archivo             | Descripción                    |
| ------------------- | ------------------------------ |
| api_fetch.js        | Peticiones a MockAPI           |
| rango_fechas.js     | Gestión de rangos de fechas    |
| formatearImporte.js | Formato de importes monetarios |

## Uso de los datos por pantalla

| Pantalla     | Datos utilizados            |
| ------------ | --------------------------- |
| Home         | Viajes y filtros temporales |
| Viaje        | Viaje, actividades y gastos |
| Actividades  | Actividades del viaje       |
| Itinerario   | Actividades, fechas y horas |
| Gastos       | Gastos e importe total      |
| Perfil       | Datos personales y moneda   |
| NoEncontrada | No requiere datos de la API |

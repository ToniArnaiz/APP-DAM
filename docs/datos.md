|---|---|
| id | number |
| destino | string |
| titulo | string |
| presupuesto | number |
| fecha_inicio | Date |
| fecha_final | Date |
| gastos | Gasto[] |
| actividades | Actividad[] |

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

## Formato de fechas

| Campo        | Formato             |
| ------------ | ------------------- |
| fecha_inicio | YYYY-MM-DD          |
| fecha_final  | YYYY-MM-DD          |
| fecha        | YYYY-MM-DD          |
| hora         | YYYY-MM-DDTHH:mm:ss |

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

## API

| Método | Endpoint      | Retorno |
| ------ | ------------- | ------- |
| GET    | /viaje_detail | JSON    |
| GET    | /Viaje/{id}   | JSON    |

## Funciones API

| Función             | Parámetros | Retorno |
| ------------------- | ---------- | ------- |
| fetch_viajes_detail | Ninguno    | Promise |
| fetch_viaje_by_id   | id         | Promise |

## Descripción API

### fetch_viajes_detail

Función asíncrona que obtiene los datos del recurso
viaje_detail desde MockAPI.

### fetch_viaje_by_id

Función asíncrona que obtiene los datos de un viaje
a partir de su identificador.

## URL base

https://6b05bed4db01cf4636090390.mockapi.io/vianda

## Gestión de errores

Si la respuesta de la API no es correcta, se genera
un error con el código de estado HTTP correspondiente.

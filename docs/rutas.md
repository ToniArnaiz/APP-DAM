# Rutas de Vianda

## 1. Sistema de navegación

La aplicación utiliza React Router DOM para gestionar la
navegación entre las diferentes páginas sin necesidad de
recargar la aplicación.

Las rutas se definen en `src/App.jsx` mediante BrowserRouter,
Routes y Route.

## 2. Tabla de rutas

| Ruta                     | Componente   | Funcionalidad                                                              |
| ------------------------ | ------------ | -------------------------------------------------------------------------- |
| `/`                      | Home         | Visualizar, crear, eliminar y filtrar viajes.                              |
| `/perfil`                | Perfil       | Consultar y modificar los datos personales y las preferencias del usuario. |
| `/viaje/:id`             | Viaje        | Consultar la información y el resumen de un viaje.                         |
| `/viaje/:id/actividades` | Actividades  | Consultar, añadir y eliminar actividades.                                  |
| `/viaje/:id/itinerario`  | Itinerario   | Consultar las actividades organizadas por días y horas.                    |
| `/viaje/:id/gastos`      | Gastos       | Consultar, añadir y eliminar gastos del viaje.                             |
| `*`                      | NoEncontrada | Mostrar una página de error cuando la ruta no existe.                      |

## 3. Estructura de las rutas

```text
Layout
├── / (Home)
├── /perfil (Perfil)
├── /viaje/:id (ViajeProvider)
│   ├── index (Viaje)
│   ├── actividades (Actividades)
│   ├── itinerario (Itinerario)
│   └── gastos (Gastos)
└── * (NoEncontrada)
```

## 4. Rutas dinámicas

La ruta `/viaje/:id` utiliza un parámetro dinámico que
identifica el viaje seleccionado por el usuario.

Por ejemplo, para un viaje con identificador 1:

- `/viaje/1`
- `/viaje/1/actividades`
- `/viaje/1/itinerario`
- `/viaje/1/gastos`

El identificador se obtiene mediante `useParams()` en
ViajeProvider.

## 5. Navegación entre páginas

El componente Layout contiene la barra de navegación
inferior, que está presente en las diferentes pantallas.

Utiliza:

- `Outlet`: muestra el contenido de la ruta seleccionada.
- `useNavigate`: permite navegar entre páginas.
- `useLocation`: permite identificar la ruta actual y
  destacar el botón correspondiente.

Desde la página principal se puede acceder a los viajes
y al perfil.

Desde el detalle de un viaje se puede acceder a sus
actividades, itinerario y gastos mediante rutas relativas.

## 6. Contexto compartido

Las rutas relacionadas con un viaje están agrupadas
dentro de ViajeProvider.

Este componente utiliza el hook `useViaje(id)` para
obtener la información del viaje seleccionado.

Mediante ViajeContext se comparte:

- Información del viaje.
- Lista de actividades.
- Función para actualizar las actividades.
- Lista de gastos.
- Función para actualizar los gastos.

Esto permite compartir la información entre las páginas
del mismo viaje sin tener que pasar los datos manualmente
entre componentes.

## 7. Gestión de errores

ViajeProvider gestiona los siguientes estados:

- Cargando: muestra un mensaje mientras se obtienen
  los datos del viaje.
- Error: muestra un mensaje y permite reintentar la carga.
- Viaje no encontrado: informa de que el viaje no existe.

Las rutas inexistentes se gestionan mediante la ruta `*`,
que muestra el componente NoEncontrada.

Esta página muestra un mensaje de error 404 y un enlace
para regresar al inicio.

## 8. Evolución durante los sprints

### Sprint 1

- Creación de la estructura inicial de la aplicación.
- Configuración de la navegación entre las pantallas.
- Definición de las rutas principales.

### Sprint 2

- Ampliación de la navegación entre las páginas.
- Incorporación de las funcionalidades de la barra
  de navegación.
- Navegación entre el detalle del viaje, las actividades
  y el itinerario.
- Gestión del paso de información entre páginas.

### Sprint 3

- Incorporación de ViajeProvider y ViajeContext para
  compartir la información entre las rutas de un viaje.
- Consolidación de las rutas anidadas.
- Integración de las funcionalidades de gastos y perfil.
- Gestión de errores y rutas inexistentes.
- Preparación del despliegue en GitHub Pages.

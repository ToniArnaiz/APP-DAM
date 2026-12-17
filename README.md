Funciones del Equipo
Sprint 1
Diseño visual y CSS : Guillem
Documentacion, Datos y Tipos : Pere
Desarrollo: Antonio
Cómo arrancarla
npm install npm run dev

Enlaces
Trello: https://trello.com/invite/b/6afc91d41514eb496a70686d/ATTI8b69772ecb1e2006f1157d27046df1486DBC8475/app-dam
Carpetas
src/components: componentes reutilizables
src/pages: una pantalla por fichero
src/data: datos de ejemplo
src/utils: funciones puras
docs: modelo de datos y componentes de cada pantalla

# Vianda

Aplicación para organizar viajes, planificar actividades,
consultar itinerarios y controlar los gastos y el presupuesto.

## Equipo

- Antonio Arnaiz (@ToniArnaiz)
- Pere Balasch (@perebl)
- Guillem Coll (@guillemcollbelda)

## Funciones del equipo

## Funciones del equipo

### Sprint 1

- Guillem: diseño visual y CSS.
- Pere: documentación, datos y tipos.
- Antonio: desarrollo.

### Sprint 2

- Guillem: diseño visual y estilos de la aplicación.
- Pere: desarrollo de actividades, itinerario, documentación, datos y tipos.
- Antonio: desarrollo e integración de funcionalidades.

### Sprint 3

- Guillem: migración de estilos a CSS Modules.
- Pere: despliegue en GitHub Pages, pruebas unitarias
  de formatearImporte y actualización de la documentación
  (AGENTS.md, datos.md, componentes.md y rutas.md).
- Antonio: implementación de Context, persistencia con
  localStorage y pruebas unitarias de rango_fechas.

## Funcionalidades

- Crear y eliminar viajes.
- Filtrar viajes pasados y futuros.
- Consultar el resumen de cada viaje.
- Añadir y eliminar actividades.
- Consultar el itinerario organizado por días.
- Añadir y eliminar gastos.
- Controlar el presupuesto del viaje.
- Personalizar el perfil y la moneda preferida.
- Persistencia de datos mediante localStorage.
- Gestión del estado compartido mediante Context.
- Pantalla de error 404.

## Tecnologías utilizadas

- React
- Vite
- React Router
- JavaScript
- CSS Modules
- MockAPI
- Vitest
- GitHub Actions
- GitHub Pages

## Cómo arrancarla

Instalar las dependencias:

```bash
npm install
```

Iniciar la aplicación:

```bash
npm run dev
```

Generar la versión de producción:

```bash
npm run build
```

## Pruebas unitarias

Para ejecutar las pruebas unitarias con Vitest:

```bash
npx vitest run
```

## Enlaces

- Trello: AÑADIR ENLACE ACTUAL
- Referencia: https://dam-citm-26.github.io/referencias/vianda/
- Repositorio: https://github.com/ToniArnaiz/APP-DAM
- Aplicación publicada: https://toniarnaiz.github.io/APP-DAM/

## Carpetas

- `src/components`: componentes reutilizables.
- `src/pages`: pantallas de la aplicación.
- `src/data`: datos y constantes.
- `src/utils`: funciones auxiliares y pruebas unitarias.
- `src/assets`: imágenes y recursos visuales.
- `src/context`: gestión del estado compartido.
- `src/hooks`: hooks personalizados.
- `docs`: documentación del proyecto.
- `.github/workflows`: configuración del despliegue automático.

## Documentación

- [Modelo de datos](docs/datos.md)
- [Componentes](docs/componentes.md)
- [Rutas y navegación](docs/rutas.md)

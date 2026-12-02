# GymApp

Aplicación web para administrar los socios de un gimnasio. El proyecto se desarrolla por etapas con HTML, Tailwind CSS, JavaScript vanilla, módulos ES, JSON Server, Git y Jira.

> **Estado:** Partes 1 y 2 implementadas. La aplicación todavía no tiene validaciones de negocio ni autenticación funcional; esas funciones corresponden a las siguientes etapas.

## Funcionalidades disponibles

- Página de inicio de sesión maquetada para administradores. El formulario todavía no autentica usuarios.
- Panel para consultar, inscribir y eliminar socios.
- Estados del listado: carga, lista vacía, error de conexión y resultados.
- La inscripción deshabilita el botón mientras se procesa para evitar envíos duplicados.
- Capa de acceso a datos centralizada: solo `js/api.js` hace peticiones HTTP.
- La URL base de la API se configura en un solo lugar: `js/config.js`.

## Tecnologías

- HTML y Tailwind CSS mediante CDN.
- JavaScript vanilla con módulos ES.
- JSON Server como API simulada.
- Git y GitHub para el control de versiones; Jira para el seguimiento de tareas.

No se utilizan frameworks de JavaScript.

## Estructura del proyecto

```text
gymapp/
├── api/
│   └── db.json              # Datos iniciales de administradores y socios
├── css/
│   └── styles.css           # Tipografía compartida y estilos de la portada
├── js/
│   ├── .gitkeep
│   ├── api.js               # Peticiones HTTP y manejo de errores
│   ├── config.js            # URL base de la API
│   └── panel.js             # Renderizado, formulario y acciones del panel
├── pages/
│   ├── login.html           # Maqueta del inicio de sesión
│   └── panel.html           # Formulario y listado de socios
├── index.html               # Portada estática para GitHub Pages
├── package.json             # Dependencia de JSON Server y script api
├── package-lock.json
├── .github/
│   └── pull_request_template.md
├── .gitignore
└── README.md
```

## Requisitos

- Node.js y npm instalados.
- Visual Studio Code con Live Server (o un servidor web estático equivalente) para abrir las páginas. Los módulos ES no funcionan correctamente al abrir el HTML directamente con `file://`.

## Instalación y ejecución

Desde la raíz del repositorio, instala las dependencias:

```bash
npm install
```

Inicia JSON Server:

```bash
npm run api
```

El script ejecuta JSON Server con `api/db.json` y expone los recursos `/members` y `/admins`. El panel usa `/members`. La dirección base está en `js/config.js`; no la dupliques en otros archivos.

Deja esa terminal abierta mientras usas la aplicación. Para detener JSON Server, presiona `Ctrl+C`.

## Abrir la aplicación

1. Inicia JSON Server con los comandos anteriores.
2. En VS Code, abre `index.html` con Live Server para ver la portada.
3. Abre `pages/panel.html` con Live Server para usar las funciones actuales de socios.
4. `pages/login.html` también se puede abrir con Live Server, pero su formulario es solo visual por ahora.

## Publicar la portada en GitHub Pages

La portada estática está en `index.html` y usa rutas relativas para funcionar bajo la URL de proyecto de GitHub Pages. Después de integrar los cambios en `main`, abre **Settings → Pages**, selecciona **Deploy from a branch**, elige `main` y la carpeta `/ (root)`, y guarda.

La portada y el login son estáticos. La API del panel usa `localhost`, así que la gestión de socios funciona al ejecutar GymApp en un entorno local, no desde la página pública de GitHub Pages.

## Organización del código

| Archivo        | Responsabilidad                                                                                                        |
| -------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `js/config.js` | Define `API_URL`, la dirección base de la API.                                                                         |
| `js/api.js`    | Exporta `getMembers()`, `createMember(member)` y `deleteMember(id)`. Comprueba `response.ok` y propaga errores claros. |
| `js/panel.js`  | Carga y muestra socios; gestiona la inscripción, la eliminación y los estados de la interfaz.                          |
| `package.json` | Declara JSON Server y el comando `npm run api`.                                                                        |
| `api/db.json`  | Guarda los datos de ejemplo utilizados por JSON Server.                                                                |

## Estado del desarrollo

### Completado

- **GYM-1:** estructura inicial y configuración de JSON Server.
- **GYM-2:** maquetas base de login y panel.
- **GYM-3:** capa de API centralizada.
- **GYM-4:** listado e inscripción con estados, y eliminación de socios.

### Pendiente

- **GYM-5:** validaciones de datos y mayoría de edad.
- **GYM-6:** impedir documentos duplicados.
- **GYM-7:** alertas y confirmación antes de eliminar.
- **GYM-8:** autenticación del administrador.
- **GYM-9:** protección de rutas, expiración de sesión y cierre de sesión.
- Preparar y publicar la release `v1.0.0`.

## Límites actuales

- La página de login todavía no consulta `/admins`.
- El panel no está protegido por una sesión; se puede abrir directamente.
- Las reglas de mayoría de edad, fecha futura y documento único aún no están implementadas.
- La eliminación no pide confirmación y no usa SweetAlert2; esas mejoras están previstas para la parte 3.
- `api/db.json` contiene datos ficticios de práctica. JSON Server y las credenciales de demostración no son adecuados para producción.

## Flujo de trabajo Git

- `main` contiene versiones publicadas; `develop` integra el trabajo.
- Las funcionalidades se desarrollan en ramas `feature/GYM-X-descripcion`; los cambios de documentación, en ramas `docs/GYM-X-descripcion`.
- Los commits siguen el formato `tipo(GYM-X): mensaje corto`, por ejemplo: `feat(GYM-3): centraliza acceso a la API`.
- Los cambios se integran mediante Pull Requests. `main` y `develop` requieren PR y no requieren aprobaciones, ya que el proyecto es individual.

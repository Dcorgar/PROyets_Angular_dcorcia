# PROyets - Aplicación Angular SPA

## Descripción

Esta es la migración de la aplicación PROyets del **Modelo 1** (HTML/CSS/JavaScript Vanilla) al **Modelo 2** (Single Page Application con Angular).

### Características principales

✅ **Fidelidad Visual Exacta**: Utiliza las mismas clases de Tailwind CSS y estilos personalizados del `styles.css` original  
✅ **Arquitectura de Componentes**: 6 componentes modulares y reutilizables  
✅ **Servicios Angular**: AuthService, UserService, TaskService para comunicación con API  
✅ **Routing SPA**: Navegación sin recargas de página con Angular Router  
✅ **Guards de Autenticación**: Protección de rutas con JWT en sessionStorage  
✅ **HTTP Interceptor**: Inyección automática de token de autenticación  
✅ **Reactive Forms**: Formularios con validación reactiva  
✅ **Sin manipulación DOM manual**: Todo con data binding de Angular (@if, @for, interpolación)

## Requisitos

- **Node.js**: v18.0.0 o superior
- **npm**: v9.0.0 o superior  
- **Angular CLI**: v17.0.0 (se instalará con npm install)
- **API Backend**: La API de Java debe estar ejecutándose en `http://localhost:8081`

## Instalación

1. **Navegar al directorio del proyecto**:
   ```bash
   cd "c:\Users\danie\Desktop\PROyets\angular-spa"
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

   Esto instalará todas las dependencias de Angular incluyendo:
   - @angular/core, @angular/common, @angular/router
   - @angular/forms (para formularios reactivos)
   - @angular/platform-browser
   - rxjs (para programación reactiva)

## Ejecutar la Aplicación

### Desarrollo

```bash
npm start
```

O alternativamente:

```bash
ng serve
```

La aplicación estará disponible en: **http://localhost:4200**

### Modo watch (reconstrucción automática)

```bash
npm run watch
```

### Build de producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/angular-spa/`.

## Estructura del Proyecto

```
angular-spa/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── login/                   # Componente de Login
│   │   │   ├── dashboard/               # Dashboard con tareas
│   │   │   ├── sidebar/                 # Sidebar compartido
│   │   │   ├── users-and-teams/         # Menú de usuarios y equipos
│   │   │   ├── admin-user/              # Administración de usuarios (CRUD)
│   │   │   └── add-user/                # Registro de nuevos usuarios
│   │   ├── services/
│   │   │   ├── auth.service.ts          # Servicio de autenticación
│   │   │   ├── user.service.ts          # CRUD de usuarios
│   │   │   └── task.service.ts          # Servicio de tareas
│   │   ├── guards/
│   │   │   └── auth.guard.ts            # Guard para rutas protegidas
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts      # Interceptor HTTP para JWT
│   │   ├── models/
│   │   │   ├── user.model.ts            # Interfaces de Usuario
│   │   │   └── task.model.ts            # Interfaces de Tarea
│   │   ├── app.module.ts                # Módulo raíz
│   │   ├── app-routing.module.ts        # Configuración de rutas
│   │   └── app.component.ts             # Componente raíz
│   ├── index.html                       # HTML principal con Tailwind CDN
│   ├── main.ts                          # Punto de entrada
│   └── styles.css                       # Estilos personalizados (copiado del original)
├── angular.json                         # Configuración de Angular CLI
├── package.json                         # Dependencias del proyecto
└── tsconfig.json                        # Configuración de TypeScript
```

## Componentes Principales

### 1. LoginComponent (`/login`)
- Formulario reactivo de login con validación
- Autenticación JWT con la API
- Redirección automática tras login exitoso

### 2. DashboardComponent (`/dashboard`)
- Muestra las próximas tareas del usuario
- Gráficos y estadísticas (placeholders)
- Incluye sidebar de navegación

### 3. UsersAndTeamsComponent (`/users-teams`)
- Menú con 3 opciones en formato de cards
- Navegación a "Registrar Usuarios" y "Administrar Usuarios"

### 4. AdminUserComponent (`/admin-users`)
- Tabla de usuarios con búsqueda en tiempo real (debounce 300ms)
- Edición inline de usuarios
- Eliminación con modal de confirmación
- Toast notifications para feedback

### 5. AddUserComponent (`/add-user`)
- Formulario de registro con validación
- Toggle de visibilidad de contraseña
- Sanitización de inputs en tiempo real
- Feedback de éxito/error

### 6. SidebarComponent (compartido)
- Navegación con `routerLink` y `routerLinkActive`
- Botón de logout que limpia el token

## Endpoints de la API

La aplicación consume los siguientes endpoints:

|  Método | Endpoint | Descripción |
|---------|----------|-------------|
| POST | `/api/auth/login` | Login de usuario |
| POST | `/api/auth/register` | Registro de nuevo usuario |
| GET | `/api/tareas/dashboard/mis-tareas` | Obtener tareas del usuario |
| GET | `/api/usuarios?search=...` | Listar/buscar usuarios |
| PUT | `/api/usuarios/:id` | Actualizar usuario |
| DELETE | `/api/usuarios/:id` | Eliminar usuario |

## Seguridad

- **JWT Token**: Almacenado en `sessionStorage` (se borra al cerrar la pestaña)
- **AuthGuard**: Protege rutas autenticadas
- **AuthInterceptor**: Añade automáticamente el header `Authorization: Bearer <token>`
- **Redirección automática**: Si el token expira (401/403), redirige a `/login`
- **Sanitización de inputs**: Prevención de XSS en formularios

## Diferencias con el Modelo 1 Original

### ✅ Mejoras
- **Sin manipulación DOM**: Usa `*ngFor`, `*ngIf`, interpolación `{{ }}`
- **Arquitectura modular**: Componentes reutilizables
- **Servicios centralizados**: Lógica de API en servicios inyectables
- **Routing SPA**: Navegación sin recargas
- **TypeScript**: Tipado fuerte y mejor autocompletado
- **Reactive Forms**: Validación declarativa y reactiva

### 🎨 Mantenido
- **Estilos CSS personalizados**: 100% del `styles.css` original (960 líneas)
- **Clases de Tailwind**: Mismas clases que el original
- **Estructura HTML**: Templates idénticos al HTML original
- **Fuentes y CDN**: Google Fonts Roboto + Tailwind CDN

## Solución de Problemas

### Error: "Angular CLI no encontrado"
```bash
npm install -g @angular/cli@17
```

### Error: "Cannot find module '@angular/core'"
```bash
cd angular-spa
npm install
```

### Error: "API not responding"
Verifica que la API de Java esté ejecutándose en `http://localhost:8081`:
```bash
# Inicia tu API de Java primero
```

### Error de CORS
Si hay problemas de CORS, configura la API de Java para permitir peticiones desde `http://localhost:4200`.

## Próximos Pasos

1. **Ejecutar la aplicación**: `npm start`
2. **Abrir navegador**: http://localhost:4200
3. **Probar login**: Usar credenciales de prueba de tu API
4. **Navegar por la SPA**: Dashboard → Usuarios y Equipos → etc.
5. **Comparar visualmente**: Abrir la versión original en paralelo para verificar fidelidad visual

## Notas Técnicas

- **Angular 17**: Usa las últimas funciones de Angular (standalone components compatible)
- **RxJS 7.8**: Para programación reactiva con Observables
- **TypeScript 5.2**: Tipado estricto habilitado
- **HttpClientModule**: Para llamadas HTTP (reemplaza fetch)
- **Debounce de búsqueda**: 300ms para evitar llamadas excesivas a la API

---

**Desarrollado por**: Antigravity (Google DeepMind)  
**Fecha**: Noviembre 2025  
**Versión**: 1.0.0

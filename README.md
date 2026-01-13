# 💰 Debts App - Frontend

Aplicación web para gestión de deudas personales desarrollada con React, TypeScript y Clean Architecture.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Stack Tecnológico](#stack-tecnológico)
- [Arquitectura](#arquitectura)
- [Requisitos Previos](#requisitos-previos)
- [Instalación y Despliegue Local](#instalación-y-despliegue-local)
- [Scripts Disponibles](#scripts-disponibles)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Decisiones Técnicas](#decisiones-técnicas)
- [Variables de Entorno](#variables-de-entorno)

---

## ✨ Características

- ✅ **CRUD completo de deudas** (Crear, Leer, Actualizar, Eliminar)
- ✅ **Gestión de estados de deuda** (Pendiente, Activada, Pagada)
- ✅ **Autenticación y autorización** (JWT)
- ✅ **Filtros por estado** (Todas, Pendientes, Pagadas)
- ✅ **Exportación de datos** (JSON y CSV)
- ✅ **Dashboard con estadísticas** (Agregaciones en tiempo real)
- ✅ **Gestión de usuarios** (Acreedores y Deudores)
- ✅ **Validación de formularios** con Zod
- ✅ **Responsive design** con Tailwind CSS

---

## 🛠️ Stack Tecnológico

### **Core**

- **React 19.2** - Biblioteca UI con las últimas características
- **TypeScript 5.9** - Tipado estático y mejor DX
- **Vite 7.2** - Build tool ultrarrápido con HMR

### **Estado y Data Fetching**

- **TanStack Query (React Query) 5.90** - Server state management y cache
- **Zustand 5.0** - Client state management (Auth)
- **Axios 1.13** - HTTP client con interceptores

### **Routing**

- **React Router 7.12** - Enrutamiento declarativo con lazy loading

### **Formularios y Validación**

- **React Hook Form 7.71** - Gestión de formularios performante
- **Zod 4.3** - Schema validation type-safe

### **UI/UX**

- **Tailwind CSS 4.1** - Utility-first CSS framework
- **shadcn/ui** - Componentes accesibles con Radix UI
- **Lucide React** - Iconos modernos
- **Sonner** - Toast notifications elegantes
- **React Loader Spinner** - Loading states

### **Desarrollo**

- **ESLint 9** - Linting con reglas de React
- **SWC** - Compilador ultrarrápido (via Vite plugin)

---

## 🏗️ Arquitectura

Este proyecto implementa **Clean Architecture** con separación clara de responsabilidades:

```
src/
├── features/                 # Módulos por funcionalidad
│   ├── auth/                # Módulo de autenticación
│   │   ├── domain/          # Entidades y contratos
│   │   ├── application/     # Casos de uso (lógica de negocio)
│   │   ├── infrastructure/  # Implementaciones (API, mappers)
│   │   └── presentation/    # UI (componentes, hooks, stores)
│   └── debts/               # Módulo de deudas
│       ├── domain/
│       ├── application/
│       ├── infrastructure/
│       └── presentation/
├── components/              # Componentes compartidos
│   ├── ui/                  # shadcn/ui components
│   ├── custom/              # Componentes custom
│   ├── layouts/             # Layouts de la app
│   └── routes/              # Rutas protegidas
├── config/                  # Configuración (axios, etc.)
├── lib/                     # Utilidades
└── router/                  # Configuración de rutas
```

### **Capas de la Arquitectura**

1. **Domain**: Entidades, interfaces de repositorios (lógica de negocio pura)
2. **Application**: Use Cases (orquestación de lógica)
3. **Infrastructure**: Implementaciones concretas (API calls, mappers)
4. **Presentation**: React components, hooks, stores (UI)

---

## 📦 Requisitos Previos

- **Node.js**: >= 18.x
- **npm**: >= 9.x (o yarn/pnpm)
- **Backend API**: Debe estar corriendo en `http://localhost:3000/api` (configurable)

---

## 🚀 Instalación y Despliegue Local

### **1. Clonar el repositorio**

```bash
git clone <repository-url>
cd debts-app
```

### **2. Instalar dependencias**

```bash
npm install
```

### **3. Configurar variables de entorno**

Crea un archivo `.env` en la raíz del proyecto (copia de `.env.template`):

```bash
cp .env.template .env
```

Edita el archivo `.env` con la URL de tu backend:

```env
VITE_API_URL=http://localhost:3000/api
```

### **4. Iniciar el servidor de desarrollo**

```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:5173**

### **5. Build para producción**

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`

### **6. Preview del build de producción**

```bash
npm run preview
```

---

## 📜 Scripts Disponibles

| Script            | Descripción                                     |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Inicia servidor de desarrollo con HMR           |
| `npm run build`   | Compila TypeScript y genera build de producción |
| `npm run lint`    | Ejecuta ESLint para encontrar errores           |
| `npm run preview` | Previsualiza el build de producción localmente  |

---

## 📁 Estructura del Proyecto

```
debts-app/
├── public/                   # Assets estáticos
├── src/
│   ├── assets/              # Imágenes, fuentes, etc.
│   ├── components/
│   │   ├── custom/          # AppHeader, Loading, etc.
│   │   ├── layouts/         # AppLayout
│   │   ├── routes/          # ProtectedRoutes
│   │   └── ui/              # shadcn components (button, card, etc.)
│   ├── config/
│   │   └── api/
│   │       └── debtsApi.ts  # Configuración de Axios
│   ├── features/
│   │   ├── auth/
│   │   │   ├── application/
│   │   │   │   ├── check-auth.usecase.ts
│   │   │   │   ├── login.usecase.ts
│   │   │   │   ├── logout.usecase.ts
│   │   │   │   └── register.usecase.ts
│   │   │   ├── domain/
│   │   │   │   ├── auth.repository.ts
│   │   │   │   └── entities/
│   │   │   │       └── user.entity.ts
│   │   │   ├── infrastructure/
│   │   │   │   ├── auth-api.repository.ts
│   │   │   │   ├── interfaces/
│   │   │   │   └── mappers/
│   │   │   └── presentation/
│   │   │       ├── hooks/
│   │   │       ├── pages/
│   │   │       ├── providers/
│   │   │       ├── schemas/
│   │   │       └── store/
│   │   └── debts/
│   │       ├── application/          # 9 use cases
│   │       ├── domain/
│   │       │   ├── debt.repository.ts
│   │       │   └── entities/
│   │       │       └── debt.entity.ts
│   │       ├── infrastructure/
│   │       │   ├── debt-api.repository.ts
│   │       │   ├── interfaces/
│   │       │   └── mappers/
│   │       └── presentation/
│   │           ├── components/
│   │           ├── helpers/         # debt-ui.helper.ts
│   │           ├── hooks/           # 10 custom hooks
│   │           ├── layouts/
│   │           ├── pages/
│   │           └── schemas/
│   ├── lib/
│   │   ├── currency-formatter.ts
│   │   └── utils.ts
│   ├── router/
│   │   └── app.router.tsx           # Configuración de rutas
│   ├── DebtsApp.tsx                 # App principal
│   ├── index.css                    # Estilos globales
│   └── main.tsx                     # Entry point
├── .env                             # Variables de entorno (git ignored)
├── .env.template                    # Template de variables
├── .gitignore
├── components.json                  # Configuración shadcn/ui
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## 🧠 Decisiones Técnicas

### **1. Clean Architecture**

**Decisión**: Separar el código en capas (Domain, Application, Infrastructure, Presentation).

**Razón**:

- ✅ **Mantenibilidad**: Cambios en la UI no afectan la lógica de negocio
- ✅ **Escalabilidad**: Fácil agregar nuevas features sin romper código existente
- ✅ **Independencia**: Podríamos cambiar React por Vue sin tocar la lógica de negocio

### **2. React Query para Server State**

**Decisión**: Usar TanStack Query en lugar de Redux/Context API para datos del servidor.

**Razón**:

- ✅ **Cache automático**: Reduce llamadas innecesarias al backend
- ✅ **Sincronización**: Refresco automático en window focus
- ✅ **Optimistic updates**: Mejor UX con invalidación de queries
- ✅ **DevTools**: Debugging del estado del servidor
- ✅ **Menos boilerplate**: Comparado con Redux

### **3. Zustand para Client State**

**Decisión**: Usar Zustand solo para estado de autenticación.

**Razón**:

- ✅ **Simplicidad**: API minimalista sin boilerplate
- ✅ **Performance**: No re-renderiza componentes innecesarios
- ✅ **TypeScript**: Excelente inferencia de tipos
- ✅ **Size**: Solo 1KB (vs 3KB de Redux)

### **4. Repository Pattern**

**Decisión**: Abstraer las llamadas HTTP detrás de interfaces de repositorio.

**Razón**:

- ✅ **Flexibilidad**: Podríamos cambiar Axios por Fetch sin tocar use cases
- ✅ **Separación**: La lógica de negocio no conoce detalles HTTP

### **5. Use Case Pattern**

**Decisión**: Cada acción del usuario es un use case independiente.

**Razón**:

- ✅ **Single Responsibility**: Una clase, una responsabilidad
- ✅ **Reusabilidad**: Los use cases se pueden usar desde múltiples lugares
- ✅ **Claridad**: El nombre del archivo describe exactamente qué hace

### **6. Custom Hooks por Funcionalidad**

**Decisión**: Crear hooks específicos (`useCreateDebt`, `useUpdateDebt`, etc.) en lugar de un hook genérico.

**Razón**:

- ✅ **Encapsulación**: Cada hook maneja su propia lógica de invalidación de cache
- ✅ **Autocompletado**: Mejor DX con TypeScript
- ✅ **Mantenibilidad**: Fácil encontrar dónde se usa cada mutación

### **7. Lazy Loading de Rutas**

**Decisión**: Cargar páginas bajo demanda con `React.lazy()`.

**Razón**:

- ✅ **Performance**: Bundle splitting automático
- ✅ **Initial load**: Menor tamaño del bundle inicial
- ✅ **UX**: Carga solo lo que el usuario necesita

### **8. Form Validation con Zod**

**Decisión**: Usar Zod en lugar de validación manual o Yup.

**Razón**:

- ✅ **Type inference**: TypeScript infiere tipos automáticamente
- ✅ **Runtime safety**: Validación en runtime y tiempo de compilación
- ✅ **Composición**: Esquemas reutilizables
- ✅ **DX**: Mensajes de error claros y customizables

### **9. Tailwind CSS + shadcn/ui**

**Decisión**: Utility-first CSS con componentes pre-construidos accesibles.

**Razón**:

- ✅ **Velocidad**: Desarrollo rápido sin escribir CSS custom
- ✅ **Consistencia**: Design system coherente
- ✅ **Accesibilidad**: Componentes Radix UI son ARIA compliant
- ✅ **Customización**: Fácil adaptar a la marca

### **10. Axios con Interceptores**

**Decisión**: Configurar Axios centralizado con interceptores para tokens.

**Razón**:

- ✅ **DRY**: Token se agrega automáticamente a todas las requests
- ✅ **Seguridad**: Manejo centralizado de autenticación
- ✅ **Debugging**: Fácil agregar logs o retry logic

### **11. Entity Classes vs Interfaces**

**Decisión**: Usar clases con métodos (getters) en lugar de interfaces planas.

**Razón**:

- ✅ **Lógica encapsulada**: `canBeModified()`, `canBeDeleted()` viven en la entidad
- ✅ **Validación**: Constructor valida datos en el factory `fromObject()`
- ✅ **Consistencia**: Misma estructura que el backend

### **12. Helpers de Presentación Separados**

**Decisión**: Crear `debt-ui.helper.ts` para lógica de UI en lugar de meterla en la entidad.

**Razón**:

- ✅ **Separación de responsabilidades**: Domain no conoce conceptos de UI
- ✅ **Reutilización**: Misma función para múltiples componentes

---

## 🌍 Variables de Entorno

| Variable       | Descripción              | Valor por defecto           |
| -------------- | ------------------------ | --------------------------- |
| `VITE_API_URL` | URL base del backend API | `http://localhost:3000/api` |

**Nota**: Todas las variables deben tener el prefijo `VITE_` para estar disponibles en el cliente.

---

## 🔐 Autenticación

La aplicación usa **JWT** almacenado en `localStorage`:

1. Login/Register retorna token + usuario
2. Token se guarda en localStorage
3. Axios interceptor agrega `Authorization: Bearer <token>` a todas las requests
4. `CheckAuthProvider` valida el token al montar la app
5. Si el token expira, redirige automáticamente al login

---

## 🎨 Componentes Principales

- **AppLayout**: Layout base con header
- **CheckAuthProvider**: Verifica autenticación al iniciar
- **ProtectedRoutes**: HOC para rutas autenticadas/públicas
- **CustomFullScreenLoading**: Loading spinner global

---

## 🤝 Soporte

Si tienes problemas con la instalación o despliegue:

1. Verifica que el backend esté corriendo
2. Revisa que la variable `VITE_API_URL` sea correcta
3. Limpia cache: `rm -rf node_modules dist && npm install`
4. Verifica versión de Node: `node --version` (debe ser >= 18)

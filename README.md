# Implementación de operaciones CRUD en bases de datos SQL y NoSQL

En el contexto de una aplicación de gestión de inventario para una tienda en línea, debes implementar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) en bases de datos SQL (MySQL y SQL Server). La aplicación debe permitir a los administradores gestionar productos, incluyendo la creación de nuevos productos, la lectura de información de productos existentes, la actualización de detalles de productos y la eliminación de productos del inventario.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construye operaciones CRUD en Bases de Datos SQL y NoSQL |
| **Nivel** | trainee-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm · Terraform 1.5+.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración del entorno y creación de la estructura de la base de datos

**Objetivo:** Configurar el entorno de desarrollo y crear la estructura de la base de datos para almacenar información de productos.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Configura tu entorno de desarrollo para trabajar con MySQL y SQL Server.
- Crea una base de datos para la tienda en línea en MySQL y SQL Server.
- Diseña y crea las tablas necesarias para almacenar información de productos, incluyendo campos para nombre, precio, stock y categoría.

**Entregable:** Base de datos configurada con las tablas necesarias para almacenar información de productos.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda utilizar sentencias DDL (Data Definition Language) para crear la estructura de la base de datos.
- Considera las restricciones de datos apropiadas para cada campo de la tabla.

</details>

### Fase 2: Implementación de operaciones CRUD en MySQL

**Objetivo:** Implementar operaciones CRUD para gestionar productos en la base de datos MySQL.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa las operaciones CRUD (Crear, Leer, Actualizar, Eliminar) para gestionar productos en la base de datos MySQL.
- Asegúrate de manejar correctamente los errores y validaciones, como precios negativos y nombres duplicados.

**Entregable:** Operaciones CRUD implementadas para gestionar productos en la base de datos MySQL.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza sentencias DML (Data Manipulation Language) para realizar operaciones CRUD en la base de datos.
- Considera cómo manejar los errores y validaciones para garantizar la integridad de los datos.

</details>

### Fase 3: Implementación de operaciones CRUD en SQL Server

**Objetivo:** Implementar operaciones CRUD para gestionar productos en la base de datos SQL Server.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa las operaciones CRUD (Crear, Leer, Actualizar, Eliminar) para gestionar productos en la base de datos SQL Server.
- Asegúrate de manejar correctamente los errores y validaciones, como precios negativos y nombres duplicados.

**Entregable:** Operaciones CRUD implementadas para gestionar productos en la base de datos SQL Server.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza sentencias DML (Data Manipulation Language) para realizar operaciones CRUD en la base de datos.
- Considera cómo manejar los errores y validaciones para garantizar la integridad de los datos.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y por qué son importantes en el manejo de bases de datos?
- **paraQueSirve**: ¿Para qué sirven las operaciones CRUD en el contexto de una aplicación de gestión de inventario?
- **comoSeUsa**: ¿Cómo se utilizan las operaciones CRUD para gestionar productos en una base de datos SQL?
- **erroresComunes**: ¿Cuáles son algunos errores comunes al implementar operaciones CRUD en bases de datos y cómo se pueden evitar?

## Criterios de Evaluacion

- Implementación correcta de operaciones CRUD en MySQL.
- Implementación correcta de operaciones CRUD en SQL Server.
- Manejo adecuado de errores y validaciones en las operaciones CRUD.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración del entorno y creación de la estructura de la base de datos | Definición de recursos de base de datos en infraestructura como código | `api/src/infrastructure/terraform/modules/mysql/main.tf:aws_rds_cluster.mysql` | La base de datos MySQL tiene una tabla 'products' con los campos id, name, price y description.; La base de datos SQL Server tiene una tabla 'products' con los campos id, name, price y description. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración del entorno y creación de la estructura de la base de datos | Definición de recursos de base de datos en infraestructura como código | `api/src/infrastructure/terraform/modules/mysql/main.tf:aws_rds_cluster.sqlserver` | La base de datos MySQL tiene una tabla 'products' con los campos id, name, price y description.; La base de datos SQL Server tiene una tabla 'products' con los campos id, name, price y description. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de operaciones CRUD en MySQL | Implementación de operaciones CRUD en MySQL | `api/src/infrastructure/repositories/product-mysql.repository.ts:ProductRepositoryMySQL` | Se pueden crear, leer, actualizar y eliminar productos en la base de datos MySQL. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de operaciones CRUD en MySQL | Visualización de productos en la interfaz de usuario | `client/src/components/pages/ProductList.tsx:ProductList` | Se pueden crear, leer, actualizar y eliminar productos en la base de datos MySQL. | — | — |
| f3 — Implementación de operaciones CRUD en SQL Server | Implementación de operaciones CRUD en SQL Server | `api/src/infrastructure/repositories/product-sqlserver.repository.ts:ProductRepositorySQLServer` | Se pueden crear, leer, actualizar y eliminar productos en la base de datos SQL Server. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `api` | `api/` | practice | server | Node | MySQL, SQL Server |
| `client` | `client/` | chapter, support | client | React | - |
| `infra-local` | (raiz) | support | infra | Compose local | MySQL, SQL Server |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd api && npm install --no-audit --no-fund && npm run build` — componente `api` (practice).
3. `cd client && npm install --no-audit --no-fund && npm run build` — componente `client` (chapter, support).

### Contratos entre componentes

- `api` expone http (api: http://localhost:3000):
  - `POST /products`
  - `GET /products`
  - `GET /products/:id`
  - `PUT /products/:id`
  - `DELETE /products/:id`

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*

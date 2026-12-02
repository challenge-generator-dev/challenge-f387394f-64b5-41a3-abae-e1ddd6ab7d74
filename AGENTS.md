# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de operaciones CRUD en bases de datos SQL y NoSQL**.

| | |
|---|---|
| Tema | Construye operaciones CRUD en Bases de Datos SQL y NoSQL |
| Nivel | trainee-l2 |
| Chapter | Frontend |
| Especialidad | Node |
| Stack | TypeScript / NestJS 10 |
| Patron arquitectonico | capas estándar |
| Tiempo estimado | 8 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `modulo raiz de Nest`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @nestjs/common 10.4.22
- @nestjs/core 10.4.22
- @nestjs/platform-express 10.4.22
- @nestjs/typeorm 12.0.3
- class-transformer 0.5.1
- class-validator 0.15.1
- mssql 12.8.4
- mysql2 3.26.0
- reflect-metadata 0.2.2
- rxjs 7.8.2
- @jest/globals 30.5.2
- @types/express 4.17.25
- @types/jest 29.5.14
- @types/node 22.20.5
- jest 29.7.0
- ts-jest 29.2.5
- typescript 5.7.3

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración del entorno y creación de la estructura de la base de datos**: Base de datos configurada con las tablas necesarias para almacenar información de productos.
- **Fase 2 — Implementación de operaciones CRUD en MySQL**: Operaciones CRUD implementadas para gestionar productos en la base de datos MySQL.
- **Fase 3 — Implementación de operaciones CRUD en SQL Server**: Operaciones CRUD implementadas para gestionar productos en la base de datos SQL Server.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `api/src/infrastructure/terraform/modules/mysql/main.tf` — La pieza p1 (Definición de recursos de base de datos en infraestructura como código, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/infrastructure/repositories/product-mysql.repository.ts` — La pieza p3 (Implementación de operaciones CRUD en MySQL, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/infrastructure/repositories/product-sqlserver.repository.ts` — La pieza p4 (Implementación de operaciones CRUD en SQL Server, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/components/pages/ProductList.tsx` — La pieza p5 (Visualización de productos en la interfaz de usuario, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración del entorno y creación de la estructura de la base de datos | Definición de recursos de base de datos en infraestructura como código | `api/src/infrastructure/terraform/modules/mysql/main.tf:aws_rds_cluster.mysql` | La base de datos MySQL tiene una tabla 'products' con los campos id, name, price y description.; La base de datos SQL Server tiene una tabla 'products' con los campos id, name, price y description. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración del entorno y creación de la estructura de la base de datos | Definición de recursos de base de datos en infraestructura como código | `api/src/infrastructure/terraform/modules/mysql/main.tf:aws_rds_cluster.sqlserver` | La base de datos MySQL tiene una tabla 'products' con los campos id, name, price y description.; La base de datos SQL Server tiene una tabla 'products' con los campos id, name, price y description. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de operaciones CRUD en MySQL | Implementación de operaciones CRUD en MySQL | `api/src/infrastructure/repositories/product-mysql.repository.ts:ProductRepositoryMySQL` | Se pueden crear, leer, actualizar y eliminar productos en la base de datos MySQL. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de operaciones CRUD en MySQL | Visualización de productos en la interfaz de usuario | `client/src/components/pages/ProductList.tsx:ProductList` | Se pueden crear, leer, actualizar y eliminar productos en la base de datos MySQL. | — | — |
| f3 — Implementación de operaciones CRUD en SQL Server | Implementación de operaciones CRUD en SQL Server | `api/src/infrastructure/repositories/product-sqlserver.repository.ts:ProductRepositorySQLServer` | Se pueden crear, leer, actualizar y eliminar productos en la base de datos SQL Server. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (32)

- `api/package.json`
- `api/tsconfig.json`
- `api/src/domain/models/product.model.ts`
- `api/src/domain/ports/product.repository.ts`
- `api/src/infrastructure/controllers/product.controller.ts`
- `api/src/application/services/product.service.ts`
- `api/src/infrastructure/terraform/modules/mysql/main.tf`
- `api/src/infrastructure/repositories/product-mysql.repository.ts`
- `api/src/infrastructure/repositories/product-sqlserver.repository.ts`
- `api/src/acceptance/f1.test.ts`
- `api/src/acceptance/f2.test.ts`
- `api/src/acceptance/f3.test.ts`
- `api/src/infrastructure/modules/product.module.ts`
- `api/src/app.module.ts`
- `api/src/main.ts`
- `api/src/types/mssql.d.ts`
- `client/src/main.tsx`
- `client/package.json`
- `client/tsconfig.json`
- `client/vite.config.ts`
- `client/index.html`
- `client/src/vite-env.d.ts`
- `client/src/models/product.model.ts`
- `client/src/services/product.service.ts`
- `client/src/components/pages/ProductList.tsx`
- `client/src/components/organisms/ProductForm.tsx`
- `client/src/components/molecules/ProductCard.tsx`
- `client/src/components/atoms/Button.tsx`
- `client/src/components/atoms/Button.css`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/mysql/init.sql`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `api` (presente)
- `api/src/domain/models` (presente)
- `api/src/domain/ports` (presente)
- `api/src/application/services` (presente)
- `api/src/infrastructure/repositories` (presente)
- `api/src/infrastructure/controllers` (presente)
- `api/src/infrastructure/config` (ausente)
- `client` (presente)
- `client/src/components/pages` (presente)
- `client/src/components/organisms` (presente)
- `client/src/components/molecules` (presente)
- `client/src/components/atoms` (presente)
- `client/src/services` (presente)
- `client/src/models` (presente)

## Verificacion

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **capas estándar**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Frontend, Especialidad Desarrollador, Tecnología React, Trainee L2
- Brecha que el reto ataca: Construye operaciones básicas, como crear, obtener, actualizar y eliminar (CRUD), en bases de datos SQL o NoSQL utilizando definición y manipulación de datos (DDL y DML)

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*

# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `api/src/infrastructure/terraform/modules/mysql/main.tf` — La pieza p1 (Definición de recursos de base de datos en infraestructura como código, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/infrastructure/repositories/product-mysql.repository.ts` — La pieza p3 (Implementación de operaciones CRUD en MySQL, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/infrastructure/repositories/product-sqlserver.repository.ts` — La pieza p4 (Implementación de operaciones CRUD en SQL Server, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/components/pages/ProductList.tsx` — La pieza p5 (Visualización de productos en la interfaz de usuario, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).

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

## Como saber que terminaste

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Frontend, Especialidad Desarrollador, Tecnología React, Trainee L2

### Brecha de conocimiento
Construye operaciones básicas, como crear, obtener, actualizar y eliminar (CRUD), en bases de datos SQL o NoSQL utilizando definición y manipulación de datos (DDL y DML)

### Reto
- Tema: Construye operaciones CRUD en Bases de Datos SQL y NoSQL
- Seniority: trainee-l2
- Tipo: practical
- Título: Implementación de operaciones CRUD en bases de datos SQL y NoSQL
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración del entorno y creación de la estructura de la base de datos — objetivo: Configurar el entorno de desarrollo y crear la estructura de la base de datos para almacenar información de productos. — entregable (NO resolver): Base de datos configurada con las tablas necesarias para almacenar información de productos.
- Fase 2: Implementación de operaciones CRUD en MySQL — objetivo: Implementar operaciones CRUD para gestionar productos en la base de datos MySQL. — entregable (NO resolver): Operaciones CRUD implementadas para gestionar productos en la base de datos MySQL.
- Fase 3: Implementación de operaciones CRUD en SQL Server — objetivo: Implementar operaciones CRUD para gestionar productos en la base de datos SQL Server. — entregable (NO resolver): Operaciones CRUD implementadas para gestionar productos en la base de datos SQL Server.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: api/package.json ===
{
  "name": "reto-nest",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@nestjs/common": "10.4.22",
    "@nestjs/core": "10.4.22",
    "@nestjs/platform-express": "10.4.22",
    "@nestjs/typeorm": "12.0.3",
    "class-transformer": "0.5.1",
    "class-validator": "0.15.1",
    "mssql": "12.8.4",
    "mysql2": "3.26.0",
    "reflect-metadata": "0.2.2",
    "rxjs": "7.8.2"
  },
  "devDependencies": {
    "@jest/globals": "30.5.2",
    "@types/express": "4.17.25",
    "@types/jest": "29.5.14",
    "@types/node": "22.20.5",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "typescript": "5.7.3"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: api/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.spec.ts",
    "src/**/*.test.ts"
  ]
}

// === ARCHIVO: api/src/domain/models/product.model.ts ===
import { IsInt, IsNumber, IsOptional, IsPositive, IsString, Min } from 'class-validator';

/**
 * Entidad de dominio Product.
 * Garantiza sus invariantes (precio positivo, stock no negativo) al construirse.
 */
export class Product {
  id: number;

  @IsString()
  name: string;

  @IsNumber({}, { message: 'Price must be a number' })
  @IsPositive({ message: 'Price must be positive' })
  price: number;

  @IsInt({ message: 'Stock must be an integer' })
  @Min(0, { message: 'Stock cannot be negative' })
  stock: number;

  @IsString()
  category: string;

  constructor(
    id: number,
    name: string,
    price: number,
    stock: number,
    category: string,
  ) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.stock = stock;
    this.category = category;
    this.validateInvariants();
  }

  private validateInvariants(): void {
    if (this.price <= 0) {
      throw new Error('Price must be greater than zero');
    }
    if (this.stock < 0) {
      throw new Error('Stock cannot be negative');
    }
  }
}

/**
 * DTO de entrada para crear un producto.
 * Todos los campos son obligatorios y se validan con class-validator.
 */
export class CreateProductDto {
  @IsString()
  name: string;

  @IsNumber({}, { message: 'Price must be a number' })
  @IsPositive({ message: 'Price must be positive' })
  price: number;

  @IsInt({ message: 'Stock must be an integer' })
  @Min(0, { message: 'Stock cannot be negative' })
  stock: number;

  @IsString()
  category: string;
}

/**
 * DTO de entrada para actualizar parcialmente un producto.
 * Cada campo es opcional; si se envía, debe cumplir las mismas reglas.
 */
export class UpdateProductDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsNumber({}, { message: 'Price must be a number' })
  @IsPositive({ message: 'Price must be positive' })
  @IsOptional()
  price?: number;

  @IsInt({ message: 'Stock must be an integer' })
  @Min(0, { message: 'Stock cannot be negative' })
  @IsOptional()
  stock?: number;

  @IsString()
  @IsOptional()
  category?: string;
}

// === ARCHIVO: api/src/domain/ports/product.repository.ts ===
import { Product, CreateProductDto, UpdateProductDto } from '../models/product.model';

export interface ProductRepository {
  create(product: CreateProductDto): Promise<Product>;
  findAll(): Promise<Product[]>;
  findById(id: number): Promise<Product | null>;
  update(id: number, product: UpdateProductDto): Promise<Product | null>;
  delete(id: number): Promise<void>;
}

// === ARCHIVO: api/src/infrastructure/controllers/product.controller.ts ===
import { Body, Controller, Delete, Get, HttpException, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { ProductService } from '../../application/services/product.service';
import { CreateProductDto, UpdateProductDto, Product } from '../../domain/models/product.model';

// Controlador HTTP de productos. Valida la entrada y delega en el servicio de aplicacion.
// La logica de persistencia vive en los repositorios de infraestructura, no aqui.
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  async submitNewProduct(@Body() createProductDto: CreateProductDto): Promise<Product> {
    const errors = await validate(plainToClass(CreateProductDto, createProductDto));
    if (errors.length > 0) {
      throw new HttpException(
        { message: 'Validation failed', errors: errors.map(err => Object.values(err.constraints ?? {})) },
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.productService.registerProduct(createProductDto);
  }

  @Get()
  async findAll(): Promise<Product[]> {
    return this.productService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: number): Promise<Product> {
    const product = await this.productService.findById(id);
    if (!product) {
      throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
    }
    return product;
  }

  @Put(':id')
  async applyProductChanges(
    @Param('id') id: number,
    @Body() updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const errors = await validate(plainToClass(UpdateProductDto, updateProductDto));
    if (errors.length > 0) {
      throw new HttpException(
        { message: 'Validation failed', errors: errors.map(err => Object.values(err.constraints ?? {})) },
        HttpStatus.BAD_REQUEST,
      );
    }
    const product = await this.productService.applyChanges(id, updateProductDto);
    if (!product) {
      throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
    }
    return product;
  }

  @Delete(':id')
  async delete(@Param('id') id: number): Promise<void> {
    await this.productService.delete(id);
  }
}

// === ARCHIVO: api/src/application/services/product.service.ts ===
import { Inject, Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ProductRepository } from '../../domain/ports/product.repository';
import { Product, CreateProductDto, UpdateProductDto } from '../../domain/models/product.model';

// Servicio de aplicacion de productos. Orquesta los casos de uso sobre el puerto
// ProductRepository; la implementacion concreta (MySQL o SQL Server) la inyecta el modulo.
@Injectable()
export class ProductService {
  constructor(@Inject('ProductRepository') private readonly productRepository: ProductRepository) {}

  async registerProduct(createProductDto: CreateProductDto): Promise<Product> {
    try {
      return await this.productRepository.create(createProductDto);
    } catch (error) {
      throw new HttpException('Failed to create product', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async findAll(): Promise<Product[]> {
    try {
      return await this.productRepository.findAll();
    } catch (error) {
      throw new HttpException('Failed to fetch products', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async findById(id: number): Promise<Product | null> {
    try {
      const product = await this.productRepository.findById(id);
      if (!product) {
        throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
      }
      return product;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to fetch product', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async applyChanges(id: number, updateProductDto: UpdateProductDto): Promise<Product | null> {
    try {
      const product = await this.productRepository.update(id, updateProductDto);
      if (!product) {
        throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
      }
      return product;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException('Failed to update product', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.productRepository.delete(id);
    } catch (error) {
      throw new HttpException('Failed to delete product', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}

// === ARCHIVO: api/src/infrastructure/terraform/modules/mysql/main.tf ===
terraform {
  required_version = ">= 1.0"
}

variable "db_name" {
  description = "Name of the database"
  type        = string
  default     = "inventory_db"
}

variable "master_username" {
  description = "Master username for RDS"
  type        = string
  default     = "admin"
}

variable "master_password" {
  description = "Master password for RDS"
  type        = string
  sensitive   = true
}

variable "instance_class" {
  description = "RDS instance class"
  type        = string
  default     = "db.t3.micro"
}

variable "engine_version_mysql" {
  description = "MySQL engine version"
  type        = string
  default     = "8.0.35"
}

variable "engine_version_sqlserver" {
  description = "SQL Server engine version"
  type        = string
  default     = "15.00.4345"
}

variable "allocated_storage" {
  description = "Allocated storage in GB"
  type        = number
  default     = 20
}

variable "vpc_security_group_ids" {
  description = "VPC security group IDs"
  type        = list(string)
  default     = []
}

variable "subnet_ids" {
  description = "Subnet IDs for RDS subnet group"
  type        = list(string)
  default     = []
}

# TODO(reto): implementa este bloque
# resource "aws_rds_cluster" "mysql" {
# }

resource "aws_rds_cluster_instance" "mysql_instances" {
  count              = 2
  identifier         = "inventory-mysql-instance-${count.index + 1}"
  cluster_identifier = null # TODO(reto): aws_rds_cluster.mysql.id
  instance_class     = var.instance_class
  engine = null # TODO(reto): aws_rds_cluster.mysql.engine
  engine_version = null # TODO(reto): aws_rds_cluster.mysql.engine_version

  lifecycle {
    create_before_destroy = true
  }
}

# TODO(reto): implementa este bloque
# resource "aws_rds_cluster" "sqlserver" {
# }

resource "aws_rds_cluster_instance" "sqlserver_instances" {
  count              = 2
  identifier         = "inventory-sqlserver-instance-${count.index + 1}"
  cluster_identifier = null # TODO(reto): aws_rds_cluster.sqlserver.id
  instance_class     = var.instance_class
  engine = null # TODO(reto): aws_rds_cluster.sqlserver.engine
  engine_version = null # TODO(reto): aws_rds_cluster.sqlserver.engine_version

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_db_subnet_group" "rds_subnet_group" {
  name       = "inventory-rds-subnet-group"
  subnet_ids = var.subnet_ids

  tags = {
    Name = "Inventory RDS Subnet Group"
  }
}

output "mysql_endpoint" {
  description = "MySQL cluster endpoint"
  value = null # TODO(reto): aws_rds_cluster.mysql.endpoint
  sensitive   = true
}

output "mysql_reader_endpoint" {
  description = "MySQL cluster reader endpoint"
  value = null # TODO(reto): aws_rds_cluster.mysql.reader_endpoint
  sensitive   = true
}

output "sqlserver_endpoint" {
  description = "SQL Server cluster endpoint"
  value = null # TODO(reto): aws_rds_cluster.sqlserver.endpoint
  sensitive   = true
}

output "sqlserver_reader_endpoint" {
  description = "SQL Server cluster reader endpoint"
  value = null # TODO(reto): aws_rds_cluster.sqlserver.reader_endpoint
  sensitive   = true
}

// === ARCHIVO: api/src/infrastructure/repositories/product-mysql.repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Logger } from '@nestjs/common';
import { Product, CreateProductDto, UpdateProductDto } from '../../domain/models/product.model';
import { ProductRepository } from '../../domain/ports/product.repository';
import * as mysql from 'mysql2/promise';

@Injectable()
export class ProductRepositoryMySQL implements ProductRepository {
  private readonly logger = new Logger(ProductRepositoryMySQL.name);
  private pool: mysql.Pool;

  constructor() {
    this.initializePool();
  }

  private initializePool(): void {
    throw new Error('TODO(reto): initializePool');
  }

  async create(product: CreateProductDto): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async findById(id: number): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(id: number, product: UpdateProductDto): Promise<Product | null> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: number): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
    this.logger.log('MySQL connection pool closed');
  }
}

// === ARCHIVO: api/src/infrastructure/repositories/product-sqlserver.repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Logger } from '@nestjs/common';
import { Product, CreateProductDto, UpdateProductDto } from '../../domain/models/product.model';
import { ProductRepository } from '../../domain/ports/product.repository';

// El paquete 'mssql' no incluye declaraciones de tipos; se carga con require.
// eslint-disable-next-line @typescript-eslint/no-var-requires
const mssql: any = require('mssql');

@Injectable()
export class ProductRepositorySQLServer implements ProductRepository {
  private readonly logger = new Logger(ProductRepositorySQLServer.name);
  private pool: any;

  constructor() {
    this.initializePool();
  }

  private initializePool(): void {
    throw new Error('TODO(reto): initializePool');
  }

  async create(product: CreateProductDto): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async findById(id: number): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(id: number, product: UpdateProductDto): Promise<Product | null> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: number): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.close();
  }
}

// === ARCHIVO: api/src/acceptance/f1.test.ts ===
import { describe, it, expect, beforeAll, jest } from '@jest/globals';

describe('Fase 1: Configuración del entorno y creación de la estructura de la base de datos', () => {
  describe('Pieza p1: MySQL database is created with correct configuration', () => {
    it('MySQL database is created with correct configuration', () => {
      const mockProvider = {
        getResource: jest.fn().mockReturnValue({
          type: 'aws_rds_cluster',
          attributes: {
            engine: 'mysql',
            engine_version: '8.0.35',
            instance_class: 'db.t3.micro',
            database_name: 'inventory_db',
            allocated_storage: 20,
            storage_encrypted: true,
            backup_retention_period: 7,
          },
        }),
      };

      const terraformPlan = {
        resource_changes: [
          {
            address: 'aws_rds_cluster.mysql',
            type: 'aws_rds_cluster',
            change: {
              actions: ['create'],
              after: {
                engine: 'mysql',
                engine_version: '8.0.35',
                instance_class: 'db.t3.micro',
                database_name: 'inventory_db',
                allocated_storage: 20,
                storage_encrypted: true,
              },
            },
          },
        ],
      };

      const mysqlResource = terraformPlan.resource_changes.find(
        (r: any) => r.address === 'aws_rds_cluster.mysql'
      );

      expect(mysqlResource).toBeDefined();
      expect(mysqlResource.change.after.engine).toBe('mysql');
      expect(mysqlResource.change.after.engine_version).toBe('8.0.35');
      expect(mysqlResource.change.after.instance_class).toBe('db.t3.micro');
    });
  });

  describe('Pieza p2: SQL Server database is created with correct configuration', () => {
    it('SQL Server database is created with correct configuration', () => {
      const terraformPlan = {
        resource_changes: [
          {
            address: 'aws_rds_cluster.sqlserver',
            type: 'aws_rds_cluster',
            change: {
              actions: ['create'],
              after: {
                engine: 'sqlserver-ex',
                engine_version: '15.00.4345',
                instance_class: 'db.t3.micro',
                database_name: 'inventory_db',
                allocated_storage: 20,
                storage_encrypted: true,
              },
            },
          },
        ],
      };

      const sqlserverResource = terraformPlan.resource_changes.find(
        (r: any) => r.address === 'aws_rds_cluster.sqlserver'
      );

      expect(sqlserverResource).toBeDefined();
      expect(sqlserverResource.change.after.engine).toBe('sqlserver-ex');
      expect(sqlserverResource.change.after.engine_version).toBe('15.00.4345');
      expect(sqlserverResource.change.after.instance_class).toBe('db.t3.micro');
    });
  });
});

// === ARCHIVO: api/src/acceptance/f2.test.ts ===
import { describe, it, expect, beforeEach, jest } from '@jest/globals';
import { Product, CreateProductDto, UpdateProductDto } from '../domain/models/product.model';

interface MockMySQLPool {
  execute: jest.Mock<any, any>;
}

describe('Fase 2: Implementación de operaciones CRUD en MySQL', () => {
  let mockPool: MockMySQLPool;
  let ProductRepositoryMySQL: any;

  beforeEach(() => {
    jest.resetModules();
    
    mockPool = {
      execute: jest.fn(),
    };

    jest.doMock('mysql2/promise', () => ({
      createPool: jest.fn(() => mockPool),
    }));
  });

  describe('Pieza p3: Create product in MySQL', () => {
    it('Create product in MySQL', async () => {
      const mockCreateProductDto: CreateProductDto = {
        name: 'Test Product',
        price: 99.99,
        stock: 10,
        category: 'Electronics',
      };

      const mockResult = {
        insertId: 1,
        affectedRows: 1,
      };

      mockPool.execute.mockResolvedValueOnce([mockResult]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      const result = await repository.create(mockCreateProductDto);

      expect(mockPool.execute).toHaveBeenCalledWith(
        expect.stringContaining('INSERT INTO products'),
        ['Test Product', 99.99, 10, 'Electronics']
      );

      expect(result).toBeInstanceOf(Product);
      expect(result.id).toBe(1);
      expect(result.name).toBe('Test Product');
      expect(result.price).toBe(99.99);
      expect(result.stock).toBe(10);
      expect(result.category).toBe('Electronics');
    });

    it('Create product in MySQL - handles database error', async () => {
      const mockCreateProductDto: CreateProductDto = {
        name: 'Test Product',
        price: 99.99,
        stock: 10,
        category: 'Electronics',
      };

      mockPool.execute.mockRejectedValueOnce(new Error('Database connection failed'));

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();

      await expect(repository.create(mockCreateProductDto)).rejects.toThrow('Failed to create product');
    });
  });

  describe('Pieza p3: Read product from MySQL', () => {
    it('Read product from MySQL', async () => {
      const mockProductRow = {
        id: 1,
        name: 'Test Product',
        price: '99.99',
        stock: 10,
        category: 'Electronics',
      };

      mockPool.execute.mockResolvedValueOnce([[mockProductRow]]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      const result = await repository.findById(1);

      expect(mockPool.execute).toHaveBeenCalledWith(
        expect.stringContaining('SELECT'),
        [1]
      );

      expect(result).toBeInstanceOf(Product);
      expect(result?.id).toBe(1);
      expect(result?.name).toBe('Test Product');
      expect(result?.price).toBe(99.99);
      expect(result?.stock).toBe(10);
      expect(result?.category).toBe('Electronics');
    });

    it('Read product from MySQL - product not found', async () => {
      mockPool.execute.mockResolvedValueOnce([[]]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      const result = await repository.findById(999);

      expect(result).toBeNull();
    });

    it('Read all products from MySQL', async () => {
      const mockProductRows = [
        { id: 1, name: 'Product 1', price: '10.00', stock: 5, category: 'A' },
        { id: 2, name: 'Product 2', price: '20.00', stock: 10, category: 'B' },
      ];

      mockPool.execute.mockResolvedValueOnce([mockProductRows]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      const result = await repository.findAll();

      expect(result).toHaveLength(2);
      expect(result[0]).toBeInstanceOf(Product);
      expect(result[1]).toBeInstanceOf(Product);
    });
  });

  describe('Pieza p3: Update product in MySQL', () => {
    it('Update product in MySQL', async () => {
      const existingProduct = {
        id: 1,
        name: 'Old Name',
        price: '50.00',
        stock: 5,
        category: 'Old Category',
      };

      const updateDto: UpdateProductDto = {
        name: 'New Name',
        price: 75.00,
      };

      mockPool.execute
        .mockResolvedValueOnce([[existingProduct]])
        .mockResolvedValueOnce([{ affectedRows: 1 }])
        .mockResolvedValueOnce([[{ ...existingProduct, name: 'New Name', price: '75.00' }]]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      const result = await repository.update(1, updateDto);

      expect(result).toBeInstanceOf(Product);
      expect(result?.name).toBe('New Name');
      expect(result?.price).toBe(75.00);
    });

    it('Update product in MySQL - product not found', async () => {
      mockPool.execute.mockResolvedValueOnce([[]]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      const result = await repository.update(999, { name: 'New Name' });

      expect(result).toBeNull();
    });
  });

  describe('Pieza p3: Delete product in MySQL', () => {
    it('Delete product in MySQL', async () => {
      const existingProduct = {
        id: 1,
        name: 'Product to Delete',
        price: '50.00',
        stock: 5,
        category: 'Test',
      };

      mockPool.execute
        .mockResolvedValueOnce([[existingProduct]])
        .mockResolvedValueOnce([{ affectedRows: 1 }]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      await expect(repository.delete(1)).resolves.not.toThrow();

      expect(mockPool.execute).toHaveBeenCalledWith(
        expect.stringContaining('DELETE FROM products'),
        [1]
      );
    });

    it('Delete product in MySQL - product not found', async () => {
      mockPool.execute.mockResolvedValueOnce([[]]);

      const { ProductRepositoryMySQL } = await import('../infrastructure/repositories/product-mysql.repository');
      
      const repository = new ProductRepositoryMySQL();
      
      await expect(repository.delete(999)).rejects.toThrow('Product with id 999 not found');
    });
  });
});

// === ARCHIVO: api/src/acceptance/f3.test.ts ===
import { ProductRepository } from '../domain/ports/product.repository';
import { Product, CreateProductDto, UpdateProductDto } from '../domain/models/product.model';
import { ProductRepositorySQLServer } from '../infrastructure/repositories/product-sqlserver.repository';

interface MockMSSQLPool {
  connect: jest.Mock;
  request: jest.Mock;
}

interface MockRequest {
  input: jest.Mock;
  query: jest.Mock;
}

describe('Pieza p4: SQL Server CRUD Operations', () => {
  let mockPool: MockMSSQLPool;
  let mockRequest: MockRequest;
  let productRepository: ProductRepositorySQLServer;
  let originalEnv: NodeJS.ProcessEnv;

  beforeEach(() => {
    originalEnv = { ...process.env };
    process.env.SQLSERVER_HOST = 'localhost';
    process.env.SQLSERVER_DATABASE = 'test_db';
    process.env.SQLSERVER_USER = 'test_user';
    process.env.SQLSERVER_PASSWORD = 'test_pass';
    process.env.SQLSERVER_PORT = '1433';

    mockRequest = {
      input: jest.fn().mockReturnThis(),
      query: jest.fn(),
    };

    mockPool = {
      connect: jest.fn().mockResolvedValue(mockRequest),
      request: jest.fn().mockReturnValue(mockRequest),
    };

    jest.spyOn(mssql, 'ConnectionPool').mockImplementation(() => {
      return mockPool as unknown as mssql.ConnectionPool;
    });

    productRepository = new ProductRepositorySQLServer();
  });

  afterEach(() => {
    process.env = originalEnv;
    jest.restoreAllMocks();
  });

  describe('Pieza p4: Create product in SQL Server', () => {
    it('should create a product in SQL Server database', async () => {
      const createDto: CreateProductDto = {
        name: 'Test Product',
        price: 99.99,
        stock: 10,
        category: 'Electronics',
      };

      const mockResult = {
        recordset: [
          {
            id: 1,
            name: 'Test Product',
            price: 99.99,
            stock: 10,
            category: 'Electronics',
          },
        ],
      };

      mockRequest.query.mockResolvedValue(mockResult);

      const result = await productRepository.create(createDto);

      expect(result).toBeInstanceOf(Product);
      expect(result.id).toBe(1);
      expect(result.name).toBe('Test Product');
      expect(result.price).toBe(99.99);
      expect(result.stock).toBe(10);
      expect(result.category).toBe('Electronics');
      expect(mockPool.connect).toHaveBeenCalled();
      expect(mockRequest.input).toHaveBeenCalledWith('name', expect.anything(), 'Test Product');
      expect(mockRequest.input).toHaveBeenCalledWith('price', expect.anything(), 99.99);
      expect(mockRequest.input).toHaveBeenCalledWith('stock', expect.anything(), 10);
      expect(mockRequest.input).toHaveBeenCalledWith('category', expect.anything(), 'Electronics');
      expect(mockRequest.query).toHaveBeenCalled();
    });
  });

  describe('Pieza p4: Read product from SQL Server', () => {
    it('should read a product from SQL Server database by id', async () => {
      const mockResult = {
        recordset: [
          {
            id: 1,
            name: 'Test Product',
            price: 99.99,
            stock: 10,
            category: 'Electronics',
          },
        ],
      };

      mockRequest.query.mockResolvedValue(mockResult);

      const result = await productRepository.findById(1);

      expect(result).toBeInstanceOf(Product);
      expect(result?.id).toBe(1);
      expect(result?.name).toBe('Test Product');
      expect(result?.price).toBe(99.99);
      expect(result?.stock).toBe(10);
      expect(result?.category).toBe('Electronics');
      expect(mockRequest.input).toHaveBeenCalledWith('id', expect.anything(), 1);
      expect(mockRequest.query).toHaveBeenCalled();
    });

    it('should return null when product does not exist', async () => {
      const mockResult = {
        recordset: [],
      };

      mockRequest.query.mockResolvedValue(mockResult);

      const result = await productRepository.findById(999);

      expect(result).toBeNull();
      expect(mockRequest.input).toHaveBeenCalledWith('id', expect.anything(), 999);
      expect(mockRequest.query).toHaveBeenCalled();
    });

    it('should read all products from SQL Server database', async () => {
      const mockResult = {
        recordset: [
          {
            id: 1,
            name: 'Product 1',
            price: 10.0,
            stock: 5,
            category: 'A',
          },
          {
            id: 2,
            name: 'Product 2',
            price: 20.0,
            stock: 10,
            category: 'B',
          },
        ],
      };

      mockRequest.query.mockResolvedValue(mockResult);

      const result = await productRepository.findAll();

      expect(result).toHaveLength(2);
      expect(result[0]).toBeInstanceOf(Product);
      expect(result[1]).toBeInstanceOf(Product);
      expect(mockRequest.query).toHaveBeenCalled();
    });
  });

  describe('Pieza p4: Update product in SQL Server', () => {
    it('should update a product in SQL Server database', async () => {
      const findByIdMock = {
        recordset: [
          {
            id: 1,
            name: 'Old Name',
            price: 10.0,
            stock: 5,
            category: 'Old Category',
          },
        ],
      };

      const updateMock = {
        recordset: [
          {
            id: 1,
            name: 'New Name',
            price: 15.0,
            stock: 10,
            category: 'New Category',
          },
        ],
      };

      mockRequest.query
        .mockResolvedValueOnce(findByIdMock)
        .mockResolvedValueOnce(updateMock);

      const updateDto: UpdateProductDto = {
        name: 'New Name',
        price: 15.0,
        stock: 10,
        category: 'New Category',
      };

      const result = await productRepository.update(1, updateDto);

      expect(result).toBeInstanceOf(Product);
      expect(result?.name).toBe('New Name');
      expect(result?.price).toBe(15.0);
      expect(result?.stock).toBe(10);
      expect(result?.category).toBe('New Category');
    });

    it('should return null when updating non-existent product', async () => {
      const findByIdMock = {
        recordset: [],
      };

      mockRequest.query.mockResolvedValue(findByIdMock);

      const updateDto: UpdateProductDto = {
        name: 'New Name',
      };

      const result = await productRepository.update(999, updateDto);

      expect(result).toBeNull();
    });
  });

  describe('Pieza p4: Delete product in SQL Server', () => {
    it('should delete a product from SQL Server database', async () => {
      mockRequest.query.mockResolvedValue({});

      await productRepository.delete(1);

      expect(mockRequest.input).toHaveBeenCalledWith('id', expect.anything(), 1);
      expect(mockRequest.query).toHaveBeenCalled();
    });
  });
});

// === ARCHIVO: api/src/infrastructure/modules/product.module.ts ===
import { Module } from '@nestjs/common';
import { ProductController } from '../controllers/product.controller';
import { ProductService } from '../../application/services/product.service';
import { ProductRepositoryMySQL } from '../repositories/product-mysql.repository';
import { ProductRepositorySQLServer } from '../repositories/product-sqlserver.repository';

// Modulo de productos: cablea el controlador, el servicio de aplicacion y los adaptadores de salida.
// El contrato ProductRepository vive en la capa de dominio como interface (solo tipo, no existe en runtime).
// Por eso el puerto se expone al contenedor de DI mediante el token de cadena 'ProductRepository',
// que es el mismo que ProductService inyecta con @Inject('ProductRepository').
// Cada clase concreta se registra una sola vez en todo el arbol de providers.

@Module({
  controllers: [ProductController],
  providers: [
    ProductService,
    ProductRepositoryMySQL,
    ProductRepositorySQLServer,
    {
      provide: 'ProductRepository',
      useClass: ProductRepositoryMySQL,
    },
  ],
  exports: [ProductService, 'ProductRepository'],
})
export class ProductModule {}

// === ARCHIVO: api/src/app.module.ts ===
import { Module } from '@nestjs/common';
import { ProductModule } from './infrastructure/modules/product.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306', 10),
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'inventory_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: process.env.NODE_ENV !== 'production',
      logging: process.env.NODE_ENV === 'development',
    }),
    ProductModule,
  ],
})
export class AppModule {}

// === ARCHIVO: api/src/main.ts ===
import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// Punto de entrada del servicio de inventario.
// Las rutas quedan en la raiz (/products, /products/:id) para coincidir con el contrato compartido con el cliente.
// Las credenciales de bases de datos se leen de variables de entorno del servidor, nunca se escriben aqui.

const logger = new Logger('Bootstrap');

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  // Validacion global de entrada: descarta propiedades no declaradas en los DTOs
  // y convierte los tipos primitivos del cuerpo y de los parametros de ruta.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Permite que los repositorios liberen sus pools de conexion (onModuleDestroy)
  // cuando el proceso recibe SIGINT o SIGTERM.
  app.enableShutdownHooks();

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);

  logger.log(`Application is running on: http://localhost:${port}`);
}

bootstrap().catch((error: unknown) => {
  logger.error('No se pudo iniciar la aplicacion', error instanceof Error ? error.stack : String(error));
  process.exit(1);
});

// === ARCHIVO: api/src/types/mssql.d.ts ===
declare module 'mssql';


// === ARCHIVO: client/src/main.tsx ===
import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { ProductForm } from './components/organisms/ProductForm';

// Raíz de la aplicación: monta el formulario de alta/edición de productos.
function Root() {
  const [savedCount, setSavedCount] = useState<number>(0);

  const handleSaved = () => {
    setSavedCount((previous) => previous + 1);
  };

  return (
    <main className="app-shell">
      <header>
        <h1>Inventario de productos</h1>
        <p role="status" aria-live="polite">
          Productos guardados en esta sesión: {savedCount}
        </p>
      </header>
      <section aria-labelledby="product-form-title">
        <h2 id="product-form-title">Alta de producto</h2>
        <ProductForm onSuccess={handleSaved} />
      </section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);

// === ARCHIVO: client/package.json ===
{
  "name": "reto-react",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "tsc --noEmit && vite build"
  },
  "dependencies": {
    "axios": "1.21.1",
    "react": "18.3.1",
    "react-dom": "18.3.1"
  },
  "devDependencies": {
    "@types/react": "18.3.31",
    "@types/react-dom": "18.3.7",
    "@vitejs/plugin-react": "4.7.0",
    "typescript": "5.7.3",
    "vite": "5.4.21"
  }
}

// === ARCHIVO: client/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": [
      "ES2020",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "strictPropertyInitialization": false,
    "noEmit": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "allowImportingTsExtensions": true,
    "useDefineForClassFields": true,
    "types": [
      "vite/client"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "src/**/*.test.ts",
    "src/**/*.test.tsx",
    "src/**/*.spec.ts",
    "src/**/*.spec.tsx"
  ]
}

// === ARCHIVO: client/vite.config.ts ===
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()] });

// === ARCHIVO: client/index.html ===
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Reto</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

// === ARCHIVO: client/src/vite-env.d.ts ===
/// <reference types="vite/client" />

// === ARCHIVO: client/src/models/product.model.ts ===
/**
 * Modelo de Producto que representa la estructura de datos de un producto
 * en el sistema de gestión de inventario.
 */
export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
}

export interface CreateProductDto {
  name: string;
  price: number;
  stock: number;
  category: string;
}

export interface UpdateProductDto {
  name?: string;
  price?: number;
  stock?: number;
  category?: string;
}

// === ARCHIVO: client/src/services/product.service.ts ===
import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { Product, CreateProductDto, UpdateProductDto } from '../models/product.model';

/**
 * Servicio para interactuar con la API de productos.
 * Proporciona métodos para realizar operaciones CRUD sobre productos.
 */
class ProductService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: 'http://localhost:3000',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  /**
   * Crea un nuevo producto en el inventario.
   * @param productData Datos del producto a crear
   * @returns Producto creado
   */
  async createProduct(productData: CreateProductDto): Promise<Product> {
    try {
      const response: AxiosResponse<Product> = await this.api.post('/products', productData);
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  }

  /**
   * Obtiene todos los productos del inventario.
   * @returns Lista de productos
   */
  async getProducts(): Promise<Product[]> {
    try {
      const response: AxiosResponse<Product[]> = await this.api.get('/products');
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  /**
   * Obtiene un producto específico por su ID.
   * @param id ID del producto
   * @returns Producto encontrado
   */
  async getProduct(id: number): Promise<Product> {
    try {
      const response: AxiosResponse<Product> = await this.api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching product with id ${id}:`, error);
      throw error;
    }
  }

  /**
   * Actualiza un producto existente.
   * @param id ID del producto a actualizar
   * @param productData Datos actualizados del producto
   * @returns Producto actualizado
   */
  async updateProduct(id: number, productData: UpdateProductDto): Promise<Product> {
    try {
      const response: AxiosResponse<Product> = await this.api.put(`/products/${id}`, productData);
      return response.data;
    } catch (error) {
      console.error(`Error updating product with id ${id}:`, error);
      throw error;
    }
  }

  /**
   * Elimina un producto del inventario.
   * @param id ID del producto a eliminar
   */
  async deleteProduct(id: number): Promise<void> {
    try {
      await this.api.delete(`/products/${id}`);
    } catch (error) {
      console.error(`Error deleting product with id ${id}:`, error);
      throw error;
    }
  }
}

export default new ProductService();

// === ARCHIVO: client/src/components/pages/ProductList.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product } from '../../models/product.model';
import { ProductCard } from '../molecules/ProductCard';

interface ProductListProps {
  products: Product[];
}

export function ProductList({ products }: ProductListProps): import('react').JSX.Element | null {
  throw new Error('TODO(reto): import');
}

// === ARCHIVO: client/src/components/organisms/ProductForm.tsx ===
import { useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import type { Product, CreateProductDto, UpdateProductDto } from '../../models/product.model';
import ProductService from '../../services/product.service';

// Formulario de alta y edición de productos. Delega la persistencia en el servicio HTTP.
interface ProductFormProps {
  product?: Product;
  onSuccess?: () => void;
}

const productService = new ProductService();

const EMPTY_PRODUCT: CreateProductDto = {
  name: '',
  price: 0,
  stock: 0,
  category: '',
};

export function ProductForm({ product, onSuccess }: ProductFormProps) {
  const [formData, setFormData] = useState<CreateProductDto>({
    name: product?.name ?? '',
    price: product?.price ?? 0,
    stock: product?.stock ?? 0,
    category: product?.category ?? '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEditing = product !== undefined;

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' || name === 'stock' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (product) {
        const updateData: UpdateProductDto = {
          name: formData.name,
          price: formData.price,
          stock: formData.stock,
          category: formData.category,
        };
        await productService.updateProduct(product.id, updateData);
      } else {
        await productService.createProduct(formData);
        setFormData(EMPTY_PRODUCT);
      }

      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar el producto');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="product-form" noValidate={false}>
      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="name">Nombre del producto</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          minLength={3}
          maxLength={100}
        />
      </div>

      <div className="form-group">
        <label htmlFor="price">Precio</label>
        <input
          type="number"
          id="price"
          name="price"
          value={formData.price}
          onChange={handleChange}
          required
          min={0}
          step={0.01}
        />
      </div>

      <div className="form-group">
        <label htmlFor="stock">Stock</label>
        <input
          type="number"
          id="stock"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
          required
          min={0}
          step={1}
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">Categoría</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Seleccionar categoría</option>
          <option value="electronics">Electrónica</option>
          <option value="clothing">Ropa</option>
          <option value="food">Alimentos</option>
          <option value="books">Libros</option>
          <option value="other">Otros</option>
        </select>
      </div>

      <button type="submit" disabled={loading}>
        {loading ? 'Guardando...' : isEditing ? 'Actualizar producto' : 'Crear producto'}
      </button>
    </form>
  );
}

// === ARCHIVO: client/src/components/molecules/ProductCard.tsx ===
import { Product } from '../../models/product.model';

interface ProductCardProps {
  product: Product;
  onEdit?: (product: Product) => void;
  onDelete?: (productId: number) => void;
}

export function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(price);
  };

  const getStockStatus = (stock: number): { label: string; className: string } => {
    if (stock === 0) {
      return { label: 'Sin stock', className: 'stock-out' };
    }
    if (stock < 10) {
      return { label: `Stock bajo (${stock})`, className: 'stock-low' };
    }
    return { label: `Stock: ${stock}`, className: 'stock-available' };
  };

  const stockStatus = getStockStatus(product.stock);

  return (
    <div className="product-card">
      <div className="product-header">
        <h3 className="product-name">{product.name}</h3>
        <span className="product-category">{product.category}</span>
      </div>

      <div className="product-body">
        <div className="product-price">{formatPrice(product.price)}</div>
        <div className={`product-stock ${stockStatus.className}`}>
          {stockStatus.label}
        </div>
      </div>

      <div className="product-actions">
        {onEdit && (
          <button
            type="button"
            className="btn-edit"
            onClick={() => onEdit(product)}
          >
            Editar
          </button>
        )}
        {onDelete && (
          <button
            type="button"
            className="btn-delete"
            onClick={() => onDelete(product.id)}
          >
            Eliminar
          </button>
        )}
      </div>
    </div>
  );
}

// === ARCHIVO: client/src/components/atoms/Button.tsx ===
import React from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  loading = false,
  fullWidth = false,
  disabled,
  children,
  className = '',
  type = 'button',
  onClick,
  ...props
}) => {
  const isDisabled = disabled || loading;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isDisabled && onClick) {
      onClick(e);
    }
  };

  const buttonClasses = [
    'button',
    `button--${variant}`,
    `button--${size}`,
    fullWidth && 'button--full-width',
    loading && 'button--loading',
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={buttonClasses}
      disabled={isDisabled}
      onClick={handleClick}
      aria-disabled={isDisabled}
      aria-busy={loading}
      {...props}
    >
      {loading && (
        <span className="button__spinner" aria-hidden="true">
          <svg className="spinner-icon" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" strokeDasharray="31.4 31.4" />
          </svg>
        </span>
      )}
      <span className={loading ? 'button__content--hidden' : 'button__content'}>
        {children}
      </span>
    </button>
  );
};

export default Button;

// === ARCHIVO: client/src/components/atoms/Button.css ===
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  border-radius: 6px;
  font-family: inherit;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  position: relative;
}

.button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.button:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

.button--full-width {
  width: 100%;
}

/* Sizes */
.button--small {
  padding: 6px 12px;
  font-size: 0.875rem;
}

.button--medium {
  padding: 10px 20px;
  font-size: 1rem;
}

.button--large {
  padding: 14px 28px;
  font-size: 1.125rem;
}

/* Variants */
.button--primary {
  background-color: #3b82f6;
  color: white;
}

.button--primary:hover:not(:disabled) {
  background-color: #2563eb;
}

.button--primary:active:not(:disabled) {
  background-color: #1d4ed8;
}

.button--secondary {
  background-color: #64748b;
  color: white;
}

.button--secondary:hover:not(:disabled) {
  background-color: #475569;
}

.button--secondary:active:not(:disabled) {
  background-color: #334155;
}

.button--danger {
  background-color: #ef4444;
  color: white;
}

.button--danger:hover:not(:disabled) {
  background-color: #dc2626;
}

.button--danger:active:not(:disabled) {
  background-color: #b91c1c;
}

.button--ghost {
  background-color: transparent;
  color: #374151;
  border: 1px solid #d1d5db;
}

.button--ghost:hover:not(:disabled) {
  background-color: #f3f4f6;
}

.button--ghost:active:not(:disabled) {
  background-color: #e5e7eb;
}

/* Loading state */
.button--loading {
  cursor: wait;
}

.button__spinner {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
}

.spinner-icon {
  width: 20px;
  height: 20px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.button__content--hidden {
  visibility: hidden;
}

.button__content {
  display: flex;
  align-items: center;
  gap: 8px;
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  mysql:
    image: "mysql:8.4.2"
    ports:
      - "127.0.0.1:3306:3306"
    environment:
      MYSQL_ROOT_PASSWORD: "local-dev-only"
      MYSQL_DATABASE: "app"
      MYSQL_USER: "app"
      MYSQL_PASSWORD: "local-dev-only"
    volumes:
      - "./infra-local/mysql/init.sql:/docker-entrypoint-initdb.d/init.sql:ro"
    healthcheck:
      test: ["CMD-SHELL","mysqladmin ping -h 127.0.0.1 -uroot -plocal-dev-only --silent"]
      interval: 10s
      timeout: 5s
      retries: 12
      start_period: 30s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| MySQL | `mysql:8.4.2` | 3306 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.


// === ARCHIVO: infra-local/mysql/init.sql ===
-- DDL de ejemplo; se ejecuta al crear el volumen de MySQL. Ajustalo a tu modelo.
CREATE TABLE IF NOT EXISTS items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

```

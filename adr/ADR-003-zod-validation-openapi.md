# ADR-003: Zod para validación + generación de OpenAPI

**Status**: Aceptado

**Fecha**: 2024-01-15

**Contexto**:

Necesitamos:

1. **Validación runtime** de requests/responses en API
2. **Tipos TypeScript** compartidos entre API, Web y Workers
3. **Documentación OpenAPI** para consumidores externos
4. **Mantener una única fuente de verdad** para schemas

Problema: en proyectos típicos esto se duplica:

- `class-validator` decorators en DTOs de NestJS
- Tipos TypeScript separados
- OpenAPI spec escrito a mano
- Schemas en frontend para form validation

Cada uno se desincroniza con el tiempo.

## Decisión

**Adoptamos Zod como única fuente de verdad para schemas.**

Stack:

- **Zod**: Schema validation library
- **zod-to-openapi** o **@nestjs/swagger**: Generar OpenAPI desde Zod schemas
- **@platform/contracts**: Package compartido con schemas Zod exportados

## Arquitectura

```typescript
// packages/contracts/src/types/lead.ts
export const LeadSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  first_name: z.string().max(100).optional(),
  // ...
});

export type Lead = z.infer<typeof LeadSchema>;

// apps/api/src/leads/leads.controller.ts
@Post()
async import(@Body() data: ImportLeads) {
  // data validado automáticamente
}

// apps/web validación client-side
const formSchema = ImportLeadsSchema;
```

## Razones

### Por qué Zod

✅ **Single source of truth**: Schema define validation + tipos + OpenAPI

✅ **Runtime safety**: TypeScript solo valida en compile-time; Zod valida en runtime

✅ **Composabilidad**: `.omit()`, `.pick()`, `.extend()`, `.partial()` para derivar schemas

✅ **Mensajes de error**: Customizables y JSON-serializables

✅ **Framework agnostic**: Funciona en API, Web, Workers

✅ **OpenAPI generation**: `zod-to-openapi` genera spec automáticamente

✅ **Inferencia de tipos**: `z.infer<typeof Schema>` extrae tipo TypeScript

### Alternativas consideradas

**class-validator + class-transformer**:

- ❌ Acoplado a decorators (solo funciona en classes)
- ❌ No genera OpenAPI fácilmente
- ❌ Tipos y validación separados (se desincroniza)
- ✅ Integración nativa con NestJS (pro menor)

**Joi**:

- ❌ No genera tipos TypeScript nativamente
- ❌ Sintaxis más verbose que Zod
- ✅ Validación runtime (similar a Zod)

**Yup**:

- ❌ Tipos TypeScript limitados
- ❌ No tan moderno como Zod
- ✅ Validación runtime

**JSON Schema**:

- ❌ No es TypeScript-first
- ❌ Más verbose
- ✅ Standard para OpenAPI

**TypeScript solo (sin validación runtime)**:

- ❌ Cualquier JSON malicioso pasa type checking
- ❌ No protege contra ataques

## Consecuencias

### Positivas

- **DRY**: Un schema, múltiples usos (types, validation, OpenAPI, forms)
- **Type safety end-to-end**: API y Web comparten tipos desde contracts
- **Menos bugs**: Runtime validation catch errores que TypeScript no ve
- **OpenAPI siempre sincronizado**: Generado desde schemas, no escrito a mano
- **Validación client y server**: Mismo schema en React Hook Form y NestJS

### Negativas

- **Curva de aprendizaje**: Team debe aprender Zod API
- **Performance**: Validación runtime tiene costo (minimal para API REST)
- **Tamaño de bundle**: Zod añade ~10KB (aceptable)

### Mitigaciones

- Documentar patrones comunes en README
- Ejemplos en cada módulo de `/packages/contracts`
- Usar `.strict()` para prevenir campos no esperados
- Cachear schemas parseados si performance es issue (no esperado)

## Patrones

### Create vs Update schemas

```typescript
export const LeadSchema = z.object({...});

export const CreateLeadSchema = LeadSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export const UpdateLeadSchema = CreateLeadSchema.partial();
```

### API Response wrapper

```typescript
export const ApiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    success: z.boolean(),
    data: dataSchema,
    error: z.string().optional(),
  });
```

### OpenAPI generation

```typescript
// NestJS controller
@Post()
@ApiBody({ schema: zodToOpenAPI(CreateLeadSchema) })
@ApiResponse({ schema: zodToOpenAPI(LeadSchema) })
async create(@Body() data: CreateLead) {...}
```

## Referencias

- [Zod docs](https://zod.dev/)
- [zod-to-openapi](https://github.com/asteasolutions/zod-to-openapi)
- [TypeScript runtime validation](https://blog.logrocket.com/guide-typescript-validators/)

## Actualizado

- 2024-01-15: ADR creado y aceptado

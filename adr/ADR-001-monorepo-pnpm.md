# ADR-001: Monorepo con pnpm

**Status**: Aceptado

**Fecha**: 2024-01-15

**Contexto**:

Necesitamos organizar múltiples apps (API, Web, Workers) y packages compartidos (contracts, agents) de manera que:

- Compartan código común sin duplicación
- Mantengan consistencia de versiones de dependencias
- Permitan desarrollo local eficiente
- Faciliten CI/CD con builds incrementales
- Sean fácil de mantener a medida que crece el proyecto

Opciones consideradas:

1. **Monorepo** (un repo con múltiples packages)
2. **Multi-repo** (repos separados para cada componente)
3. **Poly-repo con submodules** (repos separados con git submodules)

## Decisión

**Adoptamos monorepo con pnpm workspaces.**

Estructura:

```
/
├── apps/
│   ├── api/        # NestJS API
│   ├── web/        # Next.js frontend
│   └── workers/    # BullMQ workers
├── packages/
│   ├── contracts/  # Tipos compartidos + OpenAPI
│   └── agents/     # SDK para LLMs
└── package.json    # Root workspace
```

Herramientas:

- **pnpm**: Gestor de packages (vs npm/yarn)
- **pnpm workspaces**: Para gestionar monorepo
- **TypeScript project references**: Para builds incrementales
- **Turbo** (opcional): Para cachear builds (agregarlo después si es necesario)

## Razones

### Por qué monorepo

✅ **Compartir código fácilmente**: `@platform/contracts` usado por API, Web y Workers sin publicar a npm

✅ **Refactorings atómicos**: Cambiar un contrato actualiza todos los consumidores en mismo commit

✅ **CI/CD simplificado**: Un pipeline para todo, con tests de integración entre packages

✅ **Onboarding más rápido**: Un solo repo para clonar y entender toda la arquitectura

✅ **Versioning sincronizado**: Todos los packages comparten dependencias core (TypeScript, Zod, etc.)

❌ **Trade-offs**:

- Builds más lentos si no se optimiza (mitigado con project references y Turbo si es necesario)
- Requiere disciplina en boundaries entre packages

### Por qué pnpm

✅ **Eficiencia de espacio**: Symlinks a store global (vs copiar node_modules en npm/yarn)

✅ **Workspaces nativos**: Sin dependencias adicionales

✅ **Strict mode**: Previene imports de dependencias no declaradas

✅ **Velocidad**: Más rápido que npm/yarn para installs

✅ **Compatible con npm**: Usa package.json estándar

### Alternativas consideradas y rechazadas

**Multi-repo**:

- ❌ Complejidad para compartir código (requiere publicar a npm privado)
- ❌ Refactorings requieren múltiples PRs coordinados
- ❌ Dificulta tests de integración

**Poly-repo con submodules**:

- ❌ Complejidad de git submodules (fácil de romper)
- ❌ No resuelve compartir dependencias
- ❌ Overhead de mantener múltiples repos

**Lerna/Nx en vez de pnpm**:

- ⚠️ Lerna deprecado
- ⚠️ Nx es overkill para MVP (más herramientas, más complejidad)
- ✅ pnpm workspaces es suficiente para empezar; podemos agregar Turbo después si necesitamos cacheo

## Consecuencias

### Positivas

- Setup inicial simple: `pnpm install` en root instala todo
- Hot reload funciona entre packages (cambios en contracts recargan API automáticamente)
- TypeScript intellisense funciona out-of-the-box entre workspaces
- CI/CD puede ejecutar `pnpm build` o selectivamente `pnpm --filter <package> build`

### Negativas

- Developers necesitan aprender pnpm (mitigado: sintaxis similar a npm)
- Requiere configurar workspace protocol en package.json: `"@platform/contracts": "workspace:*"`
- Builds pueden ser lentos sin optimización (solucionable con Turbo si crece)

### Mitigaciones

- Documentar claramente comandos pnpm en README
- Usar TypeScript project references para builds incrementales
- Establecer boundaries claros: `packages/*` no dependen de `apps/*`
- Considerar Turbo si builds se vuelven problemáticos

## Referencias

- [pnpm workspaces docs](https://pnpm.io/workspaces)
- [TypeScript project references](https://www.typescriptlang.org/docs/handbook/project-references.html)
- [Monorepo best practices](https://monorepo.tools/)

## Actualizado

- 2024-01-15: ADR creado y aceptado

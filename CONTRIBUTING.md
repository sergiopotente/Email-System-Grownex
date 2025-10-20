# Guía de Contribución

¡Gracias por tu interés en contribuir a la plataforma! Esta guía te ayudará a configurar tu entorno y seguir nuestras convenciones.

## 📋 Tabla de Contenidos

- [Configuración inicial](#configuración-inicial)
- [Flujo de trabajo](#flujo-de-trabajo)
- [Convenciones de código](#convenciones-de-código)
- [Commits](#commits)
- [Pull Requests](#pull-requests)
- [Testing](#testing)

## 🚀 Configuración inicial

### Requisitos

- Node.js >= 20
- pnpm >= 8
- Docker + Docker Compose

### Setup

```bash
# 1. Clonar repo
git clone https://github.com/tu-org/cold-email-platform.git
cd cold-email-platform

# 2. Instalar dependencias
pnpm install

# 3. Copiar variables de entorno
cp .env.example .env

# 4. Levantar infraestructura
pnpm docker:up

# 5. Ejecutar migraciones (cuando estén implementadas)
pnpm db:migrate

# 6. Verificar que todo funciona
pnpm typecheck
pnpm lint
pnpm test
```

## 🔄 Flujo de trabajo

### 1. Crear branch

```bash
git checkout develop
git pull origin develop
git checkout -b feature/nombre-descriptivo
```

Nomenclatura de branches:

- `feature/*` - Nueva funcionalidad
- `fix/*` - Bug fixes
- `refactor/*` - Refactoring sin cambiar funcionalidad
- `docs/*` - Cambios de documentación
- `test/*` - Agregar o mejorar tests

### 2. Hacer cambios

```bash
# Desarrollo con hot reload
pnpm dev

# O componentes individuales
pnpm dev:api
pnpm dev:web
pnpm dev:workers
```

### 3. Verificar calidad

```bash
# Type checking
pnpm typecheck

# Linting
pnpm lint

# Tests
pnpm test

# Fix automático de linting
pnpm lint:fix
pnpm format
```

### 4. Commit

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

```bash
git commit -m "feat(api): agregar endpoint de SPEAR generation"
git commit -m "fix(workers): corregir rate limiting en send-batch"
git commit -m "docs: actualizar README con comandos docker"
```

Tipos de commit:

- `feat`: Nueva feature
- `fix`: Bug fix
- `docs`: Documentación
- `style`: Formato (sin cambios de código)
- `refactor`: Refactoring
- `test`: Tests
- `chore`: Mantenimiento (deps, build, etc.)
- `perf`: Performance improvements

### 5. Push y PR

```bash
git push origin feature/nombre-descriptivo
```

Luego abre un Pull Request en GitHub apuntando a `develop`.

## 📝 Convenciones de código

### TypeScript

- **Strict mode** habilitado
- Usar `interface` para objetos públicos, `type` para uniones/utilidades
- Evitar `any` (usar `unknown` si es necesario)
- Nombrar interfaces sin prefijo `I`: `User` no `IUser`

### Naming

- **Variables/funciones**: `camelCase`
- **Classes/Interfaces**: `PascalCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **Files**: `kebab-case.ts`
- **Packages**: `@platform/nombre`

### Imports

Orden de imports:

```typescript
// 1. Node built-ins
import { readFile } from 'fs';

// 2. External packages
import { z } from 'zod';

// 3. Internal packages
import { Lead } from '@platform/contracts';

// 4. Relative imports
import { UserService } from './user.service';
```

### Comentarios

- Comentar **por qué**, no **qué**
- JSDoc para funciones públicas
- TODO con ticket: `// TODO(TICKET-123): descripción`

## 🧪 Testing

### Unit Tests

```bash
# Todos los tests
pnpm test

# Watch mode
pnpm test:watch

# Con cobertura
pnpm test:cov
```

Ubicación:

- Junto al archivo: `user.service.spec.ts` (NestJS)
- Carpeta `__tests__`: Para código sin framework

### Contract Tests

```bash
pnpm test:contracts
```

Validan que responses cumplen schemas OpenAPI.

### E2E Tests

```bash
# Requiere docker:up
pnpm test:e2e
```

Ubicación: `/tests/e2e/`

### Guidelines

- **Coverage mínimo**: 80% para nuevo código
- **Naming**: `describe()` = clase/módulo, `it()` = comportamiento
- **AAA pattern**: Arrange, Act, Assert
- **Mocks**: Usar mocks para dependencias externas (DB, APIs)

## 🔍 Code Review

### Como autor

- Self-review antes de marcar como "Ready for review"
- Asegurar que CI pasa (verde)
- Responder a comentarios promptamente
- Resolver conversations cuando se solucionen

### Como reviewer

- Ser constructivo y amable
- Explicar el "por qué" de sugerencias
- Aprobar solo si código cumple con estándares
- Bloquear si hay bugs o security issues

### Checklist de PR

- [ ] Título descriptivo (sigue Conventional Commits)
- [ ] Descripción explica **qué** y **por qué**
- [ ] Tests agregados/actualizados
- [ ] CI pasa (verde)
- [ ] Sin conflictos con base branch
- [ ] Documentación actualizada (si aplica)
- [ ] Breaking changes documentados

## 📚 Recursos

- [README principal](./README.md)
- [ADRs](./adr/)
- [Contratos (OpenAPI + ERD)](./packages/contracts/)
- [Infra docs](./infra/README.md)

## ❓ Preguntas

Si tienes dudas:

1. Revisa la documentación
2. Busca en issues existentes
3. Pregunta en Discord/Slack del equipo
4. Abre un issue con label `question`

## 📄 Licencia

Al contribuir, aceptas que tu código se licencie bajo MIT License.

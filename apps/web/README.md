# Web Frontend - Next.js

Frontend de la plataforma con Next.js 14, shadcn/ui y Tailwind CSS.

## Estructura

```
apps/web/
├── src/
│   ├── app/              # App Router (Next.js 14)
│   │   ├── page.tsx      # Home
│   │   ├── onboarding/   # Onboarding Wizard
│   │   └── dashboard/    # Panel de Operación
│   ├── components/       # React components
│   │   └── ui/          # shadcn/ui components
│   ├── lib/             # Utilities
│   └── hooks/           # Custom hooks
└── public/              # Static assets
```

## Features

### Onboarding Wizard

- [ ] Conectar Google Calendar (OAuth stub)
- [ ] Conectar CRM (HubSpot/GoHighLevel)
- [ ] Verificar DNS (SPF/DKIM/DMARC)
- [ ] Configurar límites de envío

### Dashboard / Panel de Operación

- [ ] KPIs: Enviados → Respuestas → Meetings
- [ ] Filtros: campaign_id, date range, inbox, status
- [ ] Tabla de leads con estado
- [ ] Vista de secuencias activas
- [ ] Detalle de meeting con tracking

## Desarrollo

```bash
# Dev mode
pnpm dev

# Build
pnpm build

# Type check
pnpm typecheck
```

## Notas

- **Este es un stub mínimo**. La implementación completa requiere:
  - Componentes shadcn/ui instalados
  - Formularios con react-hook-form + Zod
  - Cliente API con fetch/axios
  - Auth (NextAuth.js)
  - Estados con Zustand/Context
- Para agregar componentes shadcn/ui:
  ```bash
  npx shadcn-ui@latest add button
  npx shadcn-ui@latest add card
  npx shadcn-ui@latest add table
  ```

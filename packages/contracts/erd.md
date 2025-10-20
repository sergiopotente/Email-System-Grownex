# Entity Relationship Diagram (ERD)

## Entidades Principales

### Account

Representa una organización que usa la plataforma.

```sql
CREATE TABLE accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  domain VARCHAR(255) NOT NULL UNIQUE,
  api_key_hash VARCHAR(255) NOT NULL,
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_accounts_domain ON accounts(domain);
CREATE INDEX idx_accounts_api_key_hash ON accounts(api_key_hash);
```

### Lead

Prospecto con datos de enriquecimiento.

```sql
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  company VARCHAR(255),
  title VARCHAR(255),
  linkedin_url VARCHAR(500),
  website VARCHAR(500),
  company_size VARCHAR(50),
  industry VARCHAR(100),
  location VARCHAR(255),
  enrichment_data JSONB DEFAULT '{}',
  status VARCHAR(50) DEFAULT 'new', -- new, contacted, responded, booked, qualified, disqualified
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_leads_account_id ON leads(account_id);
CREATE INDEX idx_leads_email ON leads(email);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_company ON leads(company);
```

### Spear

Research específico para personalización (evidence, pain, hypothesis).

```sql
CREATE TABLE spears (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  evidence JSONB NOT NULL, -- [{source, url, snippet}]
  pain TEXT NOT NULL,
  hypothesis TEXT NOT NULL,
  micro_case JSONB, -- {kpi, current_state, potential_impact}
  confidence DECIMAL(3,2) DEFAULT 0.0, -- 0.00 - 1.00
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_spears_lead_id ON spears(lead_id);
CREATE INDEX idx_spears_confidence ON spears(confidence);
```

### Sequence

Campaña de emails (T1-T5).

```sql
CREATE TABLE sequences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'draft', -- draft, active, paused, completed
  -- Tracking Spine
  campaign_id UUID NOT NULL,
  domain_id UUID NOT NULL,
  inbox_id UUID NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_sequences_account_id ON sequences(account_id);
CREATE INDEX idx_sequences_campaign_id ON sequences(campaign_id);
CREATE INDEX idx_sequences_status ON sequences(status);
```

### Template

Plantilla de email (T1-T5).

```sql
CREATE TABLE templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sequence_id UUID NOT NULL REFERENCES sequences(id) ON DELETE CASCADE,
  step_number INT NOT NULL, -- 1-5 (T1, T2, T3, T4, T5)
  subject VARCHAR(500) NOT NULL,
  body TEXT NOT NULL, -- Markdown/Handlebars
  delay_hours INT DEFAULT 72, -- Delay desde el email anterior
  quality_score DECIMAL(3,2) DEFAULT 0.0,
  quality_checks JSONB DEFAULT '{}', -- Resultado del Quality Gate
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_templates_sequence_id ON templates(sequence_id);
CREATE INDEX idx_templates_step_number ON templates(step_number);
```

### EmailOutbound

Email enviado con tracking completo.

```sql
CREATE TABLE email_outbound (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  sequence_id UUID NOT NULL REFERENCES sequences(id) ON DELETE CASCADE,
  template_id UUID NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
  spear_id UUID REFERENCES spears(id) ON DELETE SET NULL,

  -- Email data
  email_msg_id VARCHAR(255) NOT NULL UNIQUE, -- Message-ID header
  thread_id VARCHAR(255),
  from_email VARCHAR(255) NOT NULL,
  to_email VARCHAR(255) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  body_text TEXT NOT NULL,
  body_html TEXT,

  -- Status tracking
  status VARCHAR(50) DEFAULT 'pending', -- pending, sent, delivered, opened, clicked, replied, bounced, complained
  sent_at TIMESTAMP,
  delivered_at TIMESTAMP,
  opened_at TIMESTAMP,
  clicked_at TIMESTAMP,
  replied_at TIMESTAMP,
  bounced_at TIMESTAMP,
  bounce_type VARCHAR(50), -- hard, soft, complaint

  -- Tracking Spine (heredado de Sequence)
  campaign_id UUID NOT NULL,
  domain_id UUID NOT NULL,
  inbox_id UUID NOT NULL,

  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_email_outbound_email_msg_id ON email_outbound(email_msg_id);
CREATE INDEX idx_email_outbound_lead_id ON email_outbound(lead_id);
CREATE INDEX idx_email_outbound_sequence_id ON email_outbound(sequence_id);
CREATE INDEX idx_email_outbound_thread_id ON email_outbound(thread_id);
CREATE INDEX idx_email_outbound_status ON email_outbound(status);
CREATE INDEX idx_email_outbound_campaign_id ON email_outbound(campaign_id);
CREATE INDEX idx_email_outbound_sent_at ON email_outbound(sent_at);
```

### EmailInbound

Respuesta recibida con intent clasificado.

```sql
CREATE TABLE email_inbound (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  outbound_email_id UUID REFERENCES email_outbound(id) ON DELETE SET NULL,

  -- Email data
  email_msg_id VARCHAR(255) NOT NULL UNIQUE,
  thread_id VARCHAR(255),
  from_email VARCHAR(255) NOT NULL,
  to_email VARCHAR(255) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  body_text TEXT NOT NULL,
  body_html TEXT,

  -- Intent classification
  intent VARCHAR(50), -- interested_no_time, needs_info, asks_link, stakeholder_loop, ooo, low_intent, disqualified
  intent_confidence DECIMAL(3,2),
  classification_metadata JSONB DEFAULT '{}',

  -- Tracking Spine (heredado de EmailOutbound)
  campaign_id UUID,
  domain_id UUID,
  inbox_id UUID,
  sequence_id UUID,
  template_id UUID,
  spear_id UUID,

  received_at TIMESTAMP NOT NULL DEFAULT NOW(),
  processed_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_email_inbound_email_msg_id ON email_inbound(email_msg_id);
CREATE INDEX idx_email_inbound_lead_id ON email_inbound(lead_id);
CREATE INDEX idx_email_inbound_thread_id ON email_inbound(thread_id);
CREATE INDEX idx_email_inbound_intent ON email_inbound(intent);
CREATE INDEX idx_email_inbound_campaign_id ON email_inbound(campaign_id);
CREATE INDEX idx_email_inbound_received_at ON email_inbound(received_at);
```

### Meeting

Reunión agendada con trazabilidad completa.

```sql
CREATE TABLE meetings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  inbound_email_id UUID REFERENCES email_inbound(id) ON DELETE SET NULL,

  -- Meeting details
  title VARCHAR(500) NOT NULL,
  description TEXT,
  start_at TIMESTAMP NOT NULL,
  end_at TIMESTAMP NOT NULL,
  timezone VARCHAR(100) NOT NULL,
  location VARCHAR(500), -- Calendar link or physical address
  calendar_event_id VARCHAR(255), -- Google/Outlook event ID
  ics_data TEXT, -- .ics file content with tracking

  -- Status
  status VARCHAR(50) DEFAULT 'scheduled', -- scheduled, completed, no_show, cancelled, rescheduled
  completed_at TIMESTAMP,

  -- Tracking Spine (heredado de EmailInbound)
  tracking JSONB NOT NULL, -- {campaign_id, domain_id, inbox_id, sequence_id, template_id, email_msg_id, lead_id, spear_id, setter_mode}

  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_meetings_account_id ON meetings(account_id);
CREATE INDEX idx_meetings_lead_id ON meetings(lead_id);
CREATE INDEX idx_meetings_start_at ON meetings(start_at);
CREATE INDEX idx_meetings_status ON meetings(status);
CREATE INDEX idx_meetings_tracking_campaign_id ON meetings((tracking->>'campaign_id'));
```

### Deal

Oportunidad en CRM con revenue tracking.

```sql
CREATE TABLE deals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  meeting_id UUID REFERENCES meetings(id) ON DELETE SET NULL,

  -- Deal details
  name VARCHAR(500) NOT NULL,
  amount DECIMAL(12,2),
  currency VARCHAR(3) DEFAULT 'EUR',
  stage VARCHAR(100) NOT NULL, -- discovery, proposal, negotiation, closed_won, closed_lost
  probability DECIMAL(5,2), -- 0.00 - 100.00
  expected_close_date DATE,
  closed_date DATE,

  -- CRM sync
  crm_type VARCHAR(50), -- hubspot, gohighlevel, custom
  crm_deal_id VARCHAR(255),
  crm_sync_status VARCHAR(50) DEFAULT 'pending', -- pending, synced, failed
  crm_synced_at TIMESTAMP,

  -- Tracking Spine (heredado de Meeting)
  tracking JSONB NOT NULL,

  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_deals_account_id ON deals(account_id);
CREATE INDEX idx_deals_lead_id ON deals(lead_id);
CREATE INDEX idx_deals_stage ON deals(stage);
CREATE INDEX idx_deals_crm_type ON deals(crm_type);
CREATE INDEX idx_deals_crm_deal_id ON deals(crm_deal_id);
CREATE INDEX idx_deals_tracking_campaign_id ON deals((tracking->>'campaign_id'));
```

### TrackingSpine (Pattern)

Columnas de trazabilidad que se heredan a través del flujo:

```typescript
interface TrackingSpine {
  campaign_id: string; // ID de la campaña
  domain_id: string; // Dominio de envío
  inbox_id: string; // Inbox de envío
  sequence_id?: string; // Secuencia (si aplica)
  template_id?: string; // Template usado (si aplica)
  email_msg_id?: string; // Message-ID del email original
  lead_id: string; // Lead asociado
  spear_id?: string; // SPEAR usado (si aplica)
  setter_mode?: string; // human, ai_assisted, full_ai
}
```

**Flujo de herencia:**

1. `Sequence` define: `campaign_id`, `domain_id`, `inbox_id`
2. `EmailOutbound` hereda de `Sequence` + añade `template_id`, `spear_id`, `lead_id`
3. `EmailInbound` hereda todo de `EmailOutbound` (via `outbound_email_id`)
4. `Meeting` hereda todo en campo JSONB `tracking`
5. `Deal` hereda todo de `Meeting` (via `meeting_id`)

### Índices Adicionales

```sql
-- Full-text search en leads
CREATE INDEX idx_leads_search ON leads USING gin(to_tsvector('english',
  coalesce(first_name, '') || ' ' ||
  coalesce(last_name, '') || ' ' ||
  coalesce(company, '') || ' ' ||
  coalesce(title, '')
));

-- pgvector para búsquedas semánticas (futuro)
CREATE EXTENSION IF NOT EXISTS vector;

-- Tracking spine queries (para analytics)
CREATE INDEX idx_email_outbound_tracking ON email_outbound(campaign_id, domain_id, inbox_id, sent_at);
CREATE INDEX idx_email_inbound_tracking ON email_inbound(campaign_id, domain_id, received_at);
```

## Relaciones

```
Account (1) -----> (N) Lead
Lead (1) -----> (N) Spear
Lead (1) -----> (N) EmailOutbound
Lead (1) -----> (N) EmailInbound
Lead (1) -----> (N) Meeting
Lead (1) -----> (N) Deal

Account (1) -----> (N) Sequence
Sequence (1) -----> (N) Template
Sequence (1) -----> (N) EmailOutbound

EmailOutbound (1) -----> (1) EmailInbound (opcional)
EmailInbound (1) -----> (1) Meeting (opcional)
Meeting (1) -----> (1) Deal (opcional)

TrackingSpine: Sequence → EmailOutbound → EmailInbound → Meeting → Deal
```

## Notas de Diseño

1. **Soft Deletes**: No implementado en MVP. Usar hard deletes con cascadas.
2. **Auditoría**: `created_at` y `updated_at` en todas las tablas principales.
3. **JSONB**: Usado para campos flexibles (enrichment_data, tracking, quality_checks).
4. **UUIDs**: Para IDs distribuidos y prevenir enumeración.
5. **Índices**: Creados para queries frecuentes de analytics y operaciones.
6. **pgvector**: Extensión habilitada pero no usada en MVP (para embeddings futuros).

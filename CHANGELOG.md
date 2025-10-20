# Changelog - Cold Email Outreach AI Agents

## v0.2 - 2025-01-15

### SPEAR Agent

**Added:**

- Prompt production-ready con estructura de razonamiento en 5 pasos
- Sistema de confidence scoring (0-100) basado en calidad y cantidad de señales
- Ejemplos de alta y media confianza con outputs completos
- Manejo de errores cuando confidence < 40
- Reglas estrictas de verificabilidad (solo URLs públicas, señales ≤12 meses)
- Guardrails de compliance: no PII, no superlativos, claims conservadores

**Changed:**

- Micro-caso ahora requiere KPI + value específicos (no genéricos)
- Pain debe ser 80-150 palabras (antes sin límite)
- Hypothesis debe ser 60-100 palabras
- Evidence snippets máximo 200 caracteres

**Improved:**

- Estrategia de razonamiento compacto para mantener <1,200 tokens
- Mapeo de señales a dolores por tipo (funding, hiring, tech stack, etc.)
- Benchmarks conservadores para micro-casos (20-60% mejoras, nunca >2x sin evidencia)

**Version:** v0.2 (anteriormente v0.1 no documentada)

---

### Redactor Agent

**Added:**

- Prompt completo con 5 toques (T1-T5) estructurados
- Ejemplos completos de cada toque con métricas
- Reglas estrictas de compliance (60-120 palabras, 1 CTA, 0-1 link)
- Prohibiciones absolutas: PII, claims no verificables, urgencia falsa, superlativos
- Ajustes por vertical (SaaS, servicios, e-commerce, financiero)
- Consideraciones de timezone para menciones temporales

**Changed:**

- T1 ahora 60-80 palabras (antes 80-100)
- T5 puede ser 58-70 palabras (más corto para breakup)
- Links permitidos: 0 en T1, 1 en T2-T3 (recurso de valor), calendario solo en T4-T5 y con CTA explícito

**Improved:**

- Progresión lógica clara: T1 (gancho) → T2 (valor) → T3 (social proof) → T4 (última oportunidad) → T5 (breakup)
- Estructura HEREDOC para commit messages con co-author attribution
- Personalización mínima: 1 referencia específica del SPEAR en T1

**Version:** v0.2 (v0.1 tenía estructura básica sin ejemplos completos)

---

### Quality Gate Agent

**Added:**

- Sistema de reglas críticas (R001-R007) que bloquean envío
- Sistema de warnings (W001-W006) que aprueban con alertas
- Proceso de validación en 4 pasos: parsing → checks críticos → warnings → métricas
- Reglas especiales por touch (T1 más estricto, T4-T5 permiten calendar link)
- Ejemplos de emails bloqueados y aprobados con warnings
- Manejo de edge cases (industrias reguladas, re-engagement, idiomas no inglés/español)

**Changed:**

- Orden de ejecución de checks: PII primero (más importante), luego claims, urgencia, longitud
- Detección de CTAs mejorada: regex de patrones + análisis de preguntas/imperativos
- Calendar link bloqueado en T1-T2 estricto, permitido en T4-T5 con CTA explícito

**Improved:**

- Parsing más robusto para contar palabras excluyendo firma
- Detección de PII con regex específicos (emails, teléfonos, direcciones)
- Lista expandida de términos para claims no verificables y urgencia falsa
- Métricas incluyen reading_time_sec (word_count / 200 \* 60)

**Version:** v0.1 (primera versión completa)

---

### Classifier Agent

**Added:**

- Sistema de 7 clases de intención con definición clara
- 10 ejemplos few-shot completos con confidence scores
- Reglas de desempate para casos ambiguos (ej. interested_no_time vs low_intent)
- Metadata adicional: detected_signals, sentiment, urgency
- Manejo de multi-intent (priorización: disqualified > ooo > asks_link > stakeholder_loop > needs_info > interested_no_time > low_intent)
- Casos edge: respuestas ultra-cortas, idiomas no inglés/español

**Changed:**

- Rationale ahora máximo 50 palabras (antes 100)
- Confidence mínimo implícito 70 para producción (antes sin mínimo)

**Improved:**

- Señales específicas por cada clase (ej. interested_no_time: "el mes que viene", "en 2-3 semanas")
- Few-shot examples incluyen casos ambiguos con explicación de por qué se eligió una clase
- Estrategia de tokens comprimida: ~800 tokens total (prompt + input + output)

**Version:** v0.1 (primera versión completa)

**Classes:**

1. **interested_no_time**: Interés genuino + barrera temporal específica
2. **needs_info**: Pide detalles antes de comprometerse
3. **asks_link**: Solicita explícitamente calendar o reunión
4. **stakeholder_loop**: Deriva a otro decisor/equipo
5. **ooo**: Out of office (auto-responder)
6. **low_intent**: Cortés pero sin interés real
7. **disqualified**: Rechazo claro u opt-out

---

### Setter Agent

**Added:**

- Sistema de 3 tonos: brief_helpful (default), warm_professional, battle_mode
- Manejo de 6 objeciones comunes (limited_availability, multiple_stakeholders, slot_conflicts, prefers_async, asks_agenda, requests_senior_contact)
- Reglas estrictas de timezone: slots SIEMPRE en tz del lead, display strings muestran tz
- Lógica de escalación a humano (6 condiciones)
- 4 ejemplos completos de diferentes escenarios

**Changed:**

- Calendar link solo si: (1) lead lo pide explícitamente, (2) después 2+ rechazos (battle mode), (3) T4-T5 con CTA explícito
- Número de slots: 2-3 (antes podía ser 1-5)
- Buffer time mínimo: 24h desde ahora (excepto urgencia explícita)

**Improved:**

- Consideraciones de timezones críticas (usa librerías como pytz/zoneinfo, no cálculos manuales)
- Horarios de negocio por región: 9am-6pm hora local
- Manejo de battle_mode: ofrece máxima flexibilidad, puede incluir calendar link, ofrece coordinar con asistente
- Respuestas 60-100 palabras (compactas pero profesionales)

**Version:** v0.1 (primera versión completa)

**Escalation triggers:**

- > 3 idas y vueltas sin agendar
- Lead pide hablar con founder/CEO/senior
- Solicita recursos custom (deck específico, análisis)
- Múltiples stakeholders con agendas complejas (>3 personas)
- Objeciones fuera de los casos manejados
- Frustración o tono negativo

---

## Datasets de Evaluación

### SPEAR Dataset

**Added:**

- 25 casos de leads con señales públicas reales
- Cobertura de verticales: SaaS, healthcare, e-commerce, fintech, legal, cybersecurity, etc.
- Tamaños de empresa: 1-50, 51-200, 201-1000, 1000+
- Gold labels con confidence_min y keywords esperados

**Quality:**

- Todos los casos tienen señales ≤12 meses
- URLs plausibles pero no sensibles
- Variedad de tipos de señales: funding, hiring, tech_stack, blog, news, linkedin

---

### Classifier Dataset

**Added:**

- 70 casos balanceados por intent (10 por clase)
- Mensajes en inglés y español
- Variaciones de formalidad y longitud
- Casos ambiguos con gold_label explicativo

**Distribution:**

- interested_no_time: 10 casos
- needs_info: 10 casos
- asks_link: 10 casos
- stakeholder_loop: 10 casos
- ooo: 10 casos
- low_intent: 10 casos
- disqualified: 10 casos

**Quality:**

- Incluye respuestas ultra-cortas ("Ok"), largas, y con contexto
- Casos edge: múltiples stakeholders, async requests, timezone mentions

---

### Setter Dataset

**Added:**

- 30 casos de coordinación de meetings
- Cobertura de timezones: Americas, Europe, Asia, Middle East, LATAM, Australia
- Objeciones: limited_availability, multiple_stakeholders, slot_conflicts, prefers_async, asks_agenda
- Casos de escalación: requests_senior_contact, assistant_manages_calendar

**Quality:**

- Todos los casos tienen timezone específico del lead
- Gold labels indican expectativas: has_slots, in_lead_timezone, tone, objection_handled
- Casos de battle_mode (múltiples rechazos)

---

### Redactor Dataset

**Added:**

- 10 casos completos con SPEAR + lead profile
- Cobertura de verticales y casos de uso
- Gold labels con expectativas: all_60_120_words, one_cta_each, T1_personalized

**Added (Bad Cases):**

- 30 casos de emails que violan reglas (R001-R007, W001-W006)
- Violaciones críticas: demasiado largo, múltiples CTAs, exceso de links, PII, claims no verificables, urgencia falsa, calendar link prematuro
- Violaciones de warning: subject largo, sin personalización, párrafos largos, tono inadecuado
- Caso combinado con múltiples violaciones

**Quality:**

- Cada bad case tiene expected_block: true/false y severity
- Ejemplos extremos para probar edge cases del quality gate

---

## Rúbricas de Evaluación

**Added:**

- Sistema de métricas ponderadas por agente
- SPEAR: 5 métricas (evidence_coverage, coherence, micro_case_validity, verifiability, confidence_accuracy)
- Redactor: 6 métricas (length, CTA, links, tone, personalization, progression)
- Quality Gate: 7 reglas críticas + 6 warnings
- Classifier: 5 métricas (accuracy, confidence_calibration, rationale_quality, metadata_quality, consistency)
- Setter: 6 métricas (timezone, slot_quality, objection_handling, calendar_link, response_quality, escalation)

**Added (System-wide):**

- Métricas de latencia por agente (targets en ms)
- Métricas de coste (tokens máximos por llamada)
- Quality gates agregados (confidence mínimos, timezone correct, etc.)
- Métricas end-to-end (research → email, reply → classification, etc.)

**Added (Reporting):**

- Configuración de reportes per-agent y agregados
- Confusion matrix para classifier
- Timezone errors tracking para setter
- Improvement recommendations automáticas

**Version:** v1.0 (primera versión completa)

---

## Estructura del Proyecto

```
/prompts/
  - spear.prompt.md (v0.2)
  - redactor.prompt.md (v0.2)
  - quality-gate.prompt.md (v0.1)
  - classifier.prompt.md (v0.1)
  - setter.prompt.md (v0.1)

/evals/
  - spear.dataset.jsonl (25 casos)
  - classifier.dataset.jsonl (70 casos)
  - setter.dataset.jsonl (30 casos)
  - redactor.dataset.jsonl (10 casos buenos)
  - redactor.badcases.jsonl (30 casos malos)
  - rubrics.yaml (v1.0)

/CHANGELOG.md (este archivo)
```

---

## Contratos de Integración

### SPEAR Output Schema

```json
{
  "spear_id": "uuid",
  "lead_id": "string",
  "evidence": [{"source": "string", "url": "string", "snippet": "string"}],
  "pain": "string (80-150 palabras)",
  "hypothesis": "string (60-100 palabras)",
  "micro_case": {"kpi": "string", "value": "string"},
  "confidence": 0-100
}
```

### Classifier Output Schema

```json
{
  "intent": "interested_no_time|needs_info|asks_link|stakeholder_loop|ooo|low_intent|disqualified",
  "rationale": "string (max 50 palabras)",
  "confidence": 0-100,
  "metadata": {
    "detected_signals": ["string"],
    "sentiment": "positive|neutral|negative",
    "urgency": "high|medium|low"
  }
}
```

### Setter Output Schema

```json
{
  "thread_id": "string",
  "proposed_slots": [
    {
      "start_at_iso": "YYYY-MM-DDTHH:MM:SS+00:00",
      "duration_min": 15|30|45,
      "display_string": "Lunes 20 enero, 10:00 AM EST"
    }
  ],
  "response_body": "string (60-100 palabras)",
  "tone": "brief_helpful|warm_professional|battle_mode",
  "include_link": false,
  "objections_handled": ["string"],
  "escalate_to_human": false
}
```

---

## Principios de Diseño (Reiterados)

1. **Structured output only**: JSON válido o `{"error": "..."}`
2. **Guardrails de cumplimiento**: No claims no verificables, evita PII, lenguaje neutro, 1 CTA máximo
3. **Latencia objetivo**: <4s por agente (SPEAR, Redactor), <2s (Classifier), <3s (Setter)
4. **Coste objetivo**: Máximo 1.5K tokens por llamada (promedio)
5. **Verificabilidad**: Todas las evidencias con URLs, todos los claims respaldados
6. **Timezone-first**: SIEMPRE en timezone del lead (Setter crítico)
7. **Progressive disclosure**: T1 sin links, T2-T3 recursos de valor, T4-T5 calendar si apropiado

---

## Próximos Pasos (Roadmap v0.3)

**Planned:**

- [ ] Fine-tuning del Classifier con dataset sintético
- [ ] A/B testing framework para variantes de prompts
- [ ] Integración con APIs reales (LinkedIn, Crunchbase, etc.) para SPEAR
- [ ] Sistema de feedback loop (resultados de emails → mejora de prompts)
- [ ] Multilingual support (alemán, francés, portugués)
- [ ] Personalización por ICP (templates específicos por vertical/company size)
- [ ] Rate limiting y throttling inteligente
- [ ] Compliance checker para industrias reguladas (GDPR, CCPA, HIPAA)

**Under consideration:**

- Agente de "Warming" para cuentas nuevas (evitar spam filters)
- Agente de "Re-engagement" para leads antiguos
- Integración con CRM (Salesforce, HubSpot) para auto-logging

---

## Contributors

- **Prompt Engineering**: v0.1 → v0.2 (2025-01-15)
- **Dataset Generation**: Synthetic data engine (2025-01-15)
- **Evaluation Framework**: Rubrics v1.0 (2025-01-15)

---

## Notas de Implementación

### SPEAR Agent

- Usar `requests` o `httpx` para fetch de URLs públicas
- Cache de señales por 7 días para reducir latency
- Rate limiting en APIs externas (LinkedIn, Crunchbase)

### Redactor Agent

- Templates almacenados en DB para versionado
- A/B testing de variantes por vertical
- Tracking de open rates, reply rates por template

### Quality Gate

- Ejecutar síncronamente antes de queue de envío
- Logging de todos los blocks para análisis
- Dashboard de compliance con métricas en tiempo real

### Classifier

- Fine-tune con dataset cada 1000 nuevos casos etiquetados
- Confidence calibration cada trimestre
- Human-in-the-loop para casos ambiguos (<70 confidence)

### Setter

- Integración con Google Calendar / Calendly API
- Timezone conversion con `pytz` (Python) o `luxon` (JS)
- Buffer de 48h para leads enterprise (más lentos)

---

**End of Changelog v0.2**

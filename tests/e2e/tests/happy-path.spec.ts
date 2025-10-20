import { test, expect } from '@playwright/test';

/**
 * E2E Happy Path Test
 * 
 * Flujo completo:
 * 1. Import leads
 * 2. Generate SPEAR
 * 3. Validate template (Quality Gate)
 * 4. Send sequence (T1)
 * 5. Ingest inbound reply
 * 6. Classify intent (mock)
 * 7. Generate Setter reply
 * 8. Create meeting
 * 9. Sync to CRM (stub)
 */

test.describe('Happy Path: Lead → Email → Reply → Meeting → CRM', () => {
  const API_KEY = 'test_api_key';
  let leadId: string;
  let spearId: string;
  let sequenceId: string;
  let emailOutboundId: string;
  let emailInboundId: string;
  let meetingId: string;

  test.beforeAll(async () => {
    // TODO: Seed DB con datos de prueba
  });

  test('01. Health check', async ({ request }) => {
    const response = await request.get('/health');
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.status).toBe('ok');
  });

  test('02. Import lead', async ({ request }) => {
    const response = await request.post('/v1/leads', {
      headers: { 'X-API-Key': API_KEY },
      data: {
        leads: [
          {
            account_id: '00000000-0000-0000-0000-000000000001',
            email: 'test@example.com',
            first_name: 'John',
            last_name: 'Doe',
            company: 'Example Corp',
            title: 'VP of Operations',
            status: 'new',
          },
        ],
      },
    });

    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.imported_count).toBe(1);
    leadId = data.lead_ids[0];
  });

  test('03. Generate SPEAR', async ({ request }) => {
    const response = await request.post('/v1/spear', {
      headers: { 'X-API-Key': API_KEY },
      data: {
        lead_id: leadId,
        use_linkedin: true,
        use_company_website: true,
      },
    });

    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.spear).toBeDefined();
    expect(data.spear.confidence).toBeGreaterThan(0);
    spearId = data.spear.id;
  });

  test('04. Validate template (Quality Gate)', async ({ request }) => {
    const response = await request.post('/v1/templates/validate', {
      headers: { 'X-API-Key': API_KEY },
      data: {
        subject: 'Quick question about {{company}}',
        body: `Hi {{first_name}},

I noticed {{company}} is focused on {{industry}}.

Would you be open to a quick 15-min call to discuss how we've helped similar companies improve their operations?

Best,
[Your Name]`,
      },
    });

    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.result.passed).toBeTruthy();
    expect(data.result.overall_score).toBeGreaterThan(0.7);
  });

  test('05. Send sequence (stub - solo encola)', async ({ request }) => {
    // TODO: Create sequence primero
    sequenceId = '00000000-0000-0000-0000-000000000100';

    const response = await request.post('/v1/send', {
      headers: { 'X-API-Key': API_KEY },
      data: {
        sequence_id: sequenceId,
        lead_ids: [leadId],
        start_immediately: true,
      },
    });

    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.queued_count).toBe(1);
    expect(data.job_ids.length).toBeGreaterThan(0);
  });

  test('06. Ingest inbound reply', async ({ request }) => {
    const response = await request.post('/v1/inbound', {
      headers: { 'X-API-Key': API_KEY },
      data: {
        email_msg_id: '<reply-123@example.com>',
        from_email: 'test@example.com',
        to_email: 'reply@coldoutreach.dev',
        subject: 'Re: Quick question',
        body_text: 'Interested! Can we schedule a call next week?',
      },
    });

    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.email_inbound_id).toBeDefined();
    emailInboundId = data.email_inbound_id;
  });

  test('07. Generate Setter reply', async ({ request }) => {
    const response = await request.post('/v1/setter/reply', {
      headers: { 'X-API-Key': API_KEY },
      data: {
        inbound_email_id: emailInboundId,
        calendar_link: 'https://cal.com/test',
        setter_mode: 'full_ai',
      },
    });

    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.draft_subject).toBeDefined();
    expect(data.draft_body).toContain('calendar');
  });

  test('08. Create meeting', async ({ request }) => {
    const startAt = new Date(Date.now() + 86400000 * 7); // +7 días

    const response = await request.post('/v1/meetings', {
      headers: { 'X-API-Key': API_KEY },
      data: {
        lead_id: leadId,
        inbound_email_id: emailInboundId,
        title: 'Discovery call with John Doe',
        start_at: startAt.toISOString(),
        timezone: 'America/New_York',
        duration_minutes: 15,
        tracking: {
          campaign_id: '00000000-0000-0000-0000-000000000200',
          domain_id: '00000000-0000-0000-0000-000000000201',
          inbox_id: '00000000-0000-0000-0000-000000000202',
          lead_id: leadId,
          spear_id: spearId,
        },
      },
    });

    expect(response.status()).toBe(201);
    const data = await response.json();
    expect(data.meeting).toBeDefined();
    expect(data.meeting.status).toBe('scheduled');
    expect(data.calendar_link).toBeDefined();
    meetingId = data.meeting.id;
  });

  test('09. Sync meeting to HubSpot (stub)', async ({ request }) => {
    const response = await request.post('/v1/crm/hubspot/sync-meeting', {
      headers: { 'X-API-Key': API_KEY },
      data: {
        meeting_id: meetingId,
      },
    });

    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.hubspot_meeting_id).toBeDefined();
  });

  test('10. Verify tracking spine preservation', async ({ request }) => {
    // TODO: Query meeting y verificar que tracking tiene todos los campos
    // Esto requiere endpoint GET /v1/meetings/:id
  });
});


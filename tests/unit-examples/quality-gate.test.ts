import { MockQualityGateAgent } from '@platform/agents';

/**
 * Unit test example - Quality Gate validation
 */

describe('Quality Gate Agent', () => {
  let agent: MockQualityGateAgent;

  beforeEach(() => {
    agent = new MockQualityGateAgent();
  });

  describe('Word count validation', () => {
    it('should pass for 60-120 words', async () => {
      const body = 'Hi {{first_name}}, '.repeat(15); // ~60 palabras

      const result = await agent.validate({
        subject: 'Test',
        body,
      });

      expect(result.data.result.checks.word_count.passed).toBe(true);
    });

    it('should fail for <60 words', async () => {
      const body = 'Too short';

      const result = await agent.validate({
        subject: 'Test',
        body,
      });

      expect(result.data.result.checks.word_count.passed).toBe(false);
    });

    it('should fail for >120 words', async () => {
      const body = 'Word '.repeat(150);

      const result = await agent.validate({
        subject: 'Test',
        body,
      });

      expect(result.data.result.checks.word_count.passed).toBe(false);
    });
  });

  describe('CTA validation', () => {
    it('should pass with exactly 1 CTA', async () => {
      const body = `${'Hi there, '.repeat(15)}
        Would you be open to a quick call?`;

      const result = await agent.validate({
        subject: 'Test',
        body,
      });

      expect(result.data.result.checks.has_cta.passed).toBe(true);
    });

    it('should fail with 0 CTAs', async () => {
      const body = 'Just info. '.repeat(15);

      const result = await agent.validate({
        subject: 'Test',
        body,
      });

      expect(result.data.result.checks.has_cta.passed).toBe(false);
    });
  });

  describe('Link count validation', () => {
    it('should pass with 0 links', async () => {
      const body = 'No links here. '.repeat(15);

      const result = await agent.validate({
        subject: 'Test',
        body,
      });

      expect(result.data.result.checks.link_count.passed).toBe(true);
    });

    it('should pass with 1 link', async () => {
      const body = `${'Some text '.repeat(10)}
        Check this: https://example.com`;

      const result = await agent.validate({
        subject: 'Test',
        body,
      });

      expect(result.data.result.checks.link_count.passed).toBe(true);
    });

    it('should fail with 2+ links', async () => {
      const body = `${'Text '.repeat(10)}
        Link 1: https://example.com
        Link 2: https://test.com`;

      const result = await agent.validate({
        subject: 'Test',
        body,
      });

      expect(result.data.result.checks.link_count.passed).toBe(false);
    });
  });

  describe('Overall scoring', () => {
    it('should pass overall with >80% checks passed', async () => {
      const body = `Hi {{first_name}},

I noticed your company is growing rapidly.

Would you be open to a quick call to discuss how we can help?

Best,
Team`;

      const result = await agent.validate({
        subject: 'Quick question',
        body,
      });

      expect(result.data.result.passed).toBe(true);
      expect(result.data.result.overall_score).toBeGreaterThan(0.8);
    });
  });
});


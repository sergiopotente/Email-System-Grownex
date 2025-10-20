"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockSetterAgent = void 0;
/**
 * Mock Setter Agent para testing y desarrollo
 */
class MockSetterAgent {
    async generateReply(input, _config) {
        const startTime = Date.now();
        const { inbound_email, preferred_dates, calendar_link } = input;
        // Generar respuesta basada en intent
        let draft_subject = `Re: ${inbound_email.subject}`;
        let draft_body = '';
        const leadName = 'there'; // En producción vendría del lead
        switch (inbound_email.intent) {
            case 'interested_no_time':
                draft_body = `Hi ${leadName},

Thanks for your interest! I completely understand you're busy right now.

I have a few time slots available next week that might work:
${preferred_dates?.map((date) => `- ${date}`).join('\n') || '- Monday 2PM EST\n- Wednesday 10AM EST\n- Friday 3PM EST'}

It'll just be 15 minutes to see if this could be a fit. No pressure at all.

${calendar_link ? `Or feel free to grab a time directly: ${calendar_link}` : ''}

Let me know what works!

Best,
[Your Name]`;
                break;
            case 'needs_info':
                draft_body = `Hi ${leadName},

Happy to provide more context!

[Personalized explanation based on their specific question]

Given your situation, it might be easiest to walk through a quick example together. Would you be open to a 15-minute call?

${calendar_link ? `Here's my calendar: ${calendar_link}` : 'Let me know what times work for you.'}

Best,
[Your Name]`;
                break;
            case 'asks_link':
                draft_body = `Hi ${leadName},

Absolutely! Here's the information you requested:

${calendar_link ? `📅 Schedule a quick 15-min chat: ${calendar_link}` : ''}

Looking forward to connecting!

Best,
[Your Name]`;
                break;
            case 'stakeholder_loop':
                draft_body = `Hi ${leadName},

That makes total sense – these decisions are often made collaboratively.

Feel free to forward this email to your team, or I'm happy to hop on a brief call with everyone involved.

${calendar_link ? `Here's my calendar for scheduling: ${calendar_link}` : ''}

Looking forward to connecting with you and your team!

Best,
[Your Name]`;
                break;
            default:
                draft_body = `Hi ${leadName},

Thanks for getting back to me!

Would you be open to a quick 15-minute call to discuss further?

${calendar_link ? `Here's my calendar: ${calendar_link}` : 'Let me know what times work for you.'}

Best,
[Your Name]`;
        }
        const slots = {
            date_options: preferred_dates || [
                new Date(Date.now() + 86400000 * 1).toISOString().split('T')[0],
                new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
                new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0],
            ],
            time_options: ['10:00', '14:00', '15:00'],
            calendar_link,
        };
        const reply = {
            draft_subject,
            draft_body,
            slots,
        };
        const latency_ms = Date.now() - startTime;
        return {
            data: { reply },
            usage: {
                prompt_tokens: 400,
                completion_tokens: 250,
                total_tokens: 650,
            },
            latency_ms,
        };
    }
}
exports.MockSetterAgent = MockSetterAgent;
//# sourceMappingURL=mock-setter-agent.js.map
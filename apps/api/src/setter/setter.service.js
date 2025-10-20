"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SetterService = void 0;
const common_1 = require("@nestjs/common");
const agents_1 = require("@platform/agents");
let SetterService = class SetterService {
    setterAgent = new agents_1.MockSetterAgent();
    async generateReply(request) {
        // TODO: Fetch EmailInbound from DB
        const mockEmailInbound = {
            id: request.inbound_email_id,
            account_id: '00000000-0000-0000-0000-000000000001',
            lead_id: '00000000-0000-0000-0000-000000000002',
            email_msg_id: '<msg-123@example.com>',
            from_email: 'john.doe@example.com',
            to_email: 'reply@coldoutreach.dev',
            subject: 'Re: Quick question',
            body_text: 'Interested but very busy this week. Next week?',
            intent: 'interested_no_time',
            intent_confidence: 0.85,
            classification_metadata: {},
            received_at: new Date(),
            created_at: new Date(),
        };
        if (!mockEmailInbound) {
            throw new common_1.NotFoundException('Email inbound not found');
        }
        const result = await this.setterAgent.generateReply({
            inbound_email: mockEmailInbound,
            preferred_dates: request.preferred_dates,
            calendar_link: request.calendar_link,
            setter_mode: request.setter_mode,
        });
        return result.data.reply;
    }
};
exports.SetterService = SetterService;
exports.SetterService = SetterService = __decorate([
    (0, common_1.Injectable)()
], SetterService);
//# sourceMappingURL=setter.service.js.map
"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const common_1 = require("@nestjs/common");
const queue_service_1 = require("../queue/queue.service");
let EmailService = class EmailService {
    queueService;
    constructor(queueService) {
        this.queueService = queueService;
    }
    async sendSequence(request) {
        const jobIds = [];
        // Encolar un job por cada lead
        if (!this.queueService) {
            console.warn('[EmailService] QueueService not available');
            return { queued_count: 0, job_ids: [] };
        }
        for (const leadId of request.lead_ids) {
            const job = await this.queueService.addSendBatchJob({
                sequence_id: request.sequence_id,
                lead_id: leadId,
                start_immediately: request.start_immediately,
            });
            jobIds.push(job.id);
        }
        return {
            queued_count: jobIds.length,
            job_ids: jobIds,
        };
    }
    async ingestInbound(request) {
        // TODO: Create EmailInbound record in DB
        const emailInboundId = crypto.randomUUID();
        // Encolar para procesamiento (clasificación de intent)
        if (!this.queueService) {
            console.warn('[EmailService] QueueService not available');
            return { email_inbound_id: emailInboundId, job_id: 'no-queue-service' };
        }
        const job = await this.queueService.addInboundJob({
            email_inbound_id: emailInboundId,
            email_msg_id: request.email_msg_id,
            from_email: request.from_email,
            body_text: request.body_text,
            subject: request.subject,
        });
        return {
            email_inbound_id: emailInboundId,
            job_id: job.id,
        };
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Optional)()),
    __metadata("design:paramtypes", [queue_service_1.QueueService])
], EmailService);
//# sourceMappingURL=email.service.js.map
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
exports.MeetingsService = void 0;
const common_1 = require("@nestjs/common");
const queue_service_1 = require("../queue/queue.service");
let MeetingsService = class MeetingsService {
    queueService;
    constructor(queueService) {
        this.queueService = queueService;
    }
    async create(request) {
        // Calcular end_at basado en duration
        const startAt = new Date(request.start_at);
        const endAt = new Date(startAt.getTime() + (request.duration_minutes || 15) * 60000);
        // TODO: Create meeting in DB
        const meeting = {
            id: crypto.randomUUID(),
            account_id: '00000000-0000-0000-0000-000000000001',
            lead_id: request.lead_id,
            inbound_email_id: request.inbound_email_id,
            title: request.title,
            description: request.description,
            start_at: startAt,
            end_at: endAt,
            timezone: request.timezone,
            location: 'https://meet.google.com/stub-meeting-link',
            calendar_event_id: 'gcal_stub_event_id',
            status: 'scheduled',
            tracking: request.tracking,
            created_at: new Date(),
            updated_at: new Date(),
        };
        // Encolar job para crear evento en Calendar + sincronizar con CRM
        if (this.queueService) {
            await this.queueService.addBookedJob({
                meeting_id: meeting.id,
                tracking: request.tracking,
            });
        }
        return {
            meeting,
            calendar_link: meeting.location,
        };
    }
    async list(params) {
        // TODO: Query from DB
        const mockMeetings = [];
        return {
            data: mockMeetings,
            pagination: {
                page: params.page,
                limit: params.limit,
                total: 0,
                totalPages: 0,
            },
        };
    }
};
exports.MeetingsService = MeetingsService;
exports.MeetingsService = MeetingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Optional)()),
    __metadata("design:paramtypes", [queue_service_1.QueueService])
], MeetingsService);
//# sourceMappingURL=meetings.service.js.map
"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueueService = void 0;
const common_1 = require("@nestjs/common");
let QueueService = class QueueService {
    // Temporary mock implementation until BullMQ circular dependency is resolved
    // TODO: Implement with BullMQ when dependency injection is fixed
    async addSendBatchJob(data, opts) {
        console.log('[QueueService] Mock: Would add send-batch job', { data, opts });
        return { id: `mock-${Date.now()}`, data };
    }
    async addInboundJob(data, opts) {
        console.log('[QueueService] Mock: Would add inbound job', { data, opts });
        return { id: `mock-${Date.now()}`, data };
    }
    async addBookedJob(data, opts) {
        console.log('[QueueService] Mock: Would add booked job', { data, opts });
        return { id: `mock-${Date.now()}`, data };
    }
    async addThrottleAlertJob(data, opts) {
        console.log('[QueueService] Mock: Would add throttle-alert job', { data, opts });
        return { id: `mock-${Date.now()}`, data };
    }
};
exports.QueueService = QueueService;
exports.QueueService = QueueService = __decorate([
    (0, common_1.Injectable)()
], QueueService);
//# sourceMappingURL=queue.service.js.map
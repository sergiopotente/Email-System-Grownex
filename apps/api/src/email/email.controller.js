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
exports.EmailController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const api_key_guard_1 = require("../auth/guards/api-key.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const rbac_guard_1 = require("../auth/guards/rbac.guard");
const email_service_1 = require("./email.service");
let EmailController = class EmailController {
    emailService;
    constructor(emailService) {
        this.emailService = emailService;
    }
    async send(request) {
        return this.emailService.sendSequence(request);
    }
    async inbound(request) {
        return this.emailService.ingestInbound(request);
    }
};
exports.EmailController = EmailController;
__decorate([
    (0, common_1.Post)('send'),
    (0, roles_decorator_1.Roles)('owner', 'ops'),
    (0, swagger_1.ApiOperation)({
        summary: 'Encolar secuencia de emails',
        description: 'Encola emails respetando rate limits y adaptive throttling',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Secuencia encolada' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], EmailController.prototype, "send", null);
__decorate([
    (0, common_1.Post)('inbound'),
    (0, roles_decorator_1.Roles)('owner', 'ops'),
    (0, swagger_1.ApiOperation)({
        summary: 'Ingestar email inbound',
        description: 'Webhook o IMAP para procesar respuestas',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Email encolado para procesamiento' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], EmailController.prototype, "inbound", null);
exports.EmailController = EmailController = __decorate([
    (0, swagger_1.ApiTags)('Emails'),
    (0, swagger_1.ApiSecurity)('ApiKeyAuth'),
    (0, common_1.UseGuards)(api_key_guard_1.ApiKeyGuard, rbac_guard_1.RbacGuard),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [email_service_1.EmailService])
], EmailController);
//# sourceMappingURL=email.controller.js.map
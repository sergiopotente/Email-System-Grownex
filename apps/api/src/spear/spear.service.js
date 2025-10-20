"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpearService = void 0;
const common_1 = require("@nestjs/common");
const agents_1 = require("@platform/agents");
let SpearService = class SpearService {
    spearAgent = new agents_1.MockSpearAgent();
    async generate(request) {
        // TODO: Fetch lead from DB
        const mockLead = {
            id: request.lead_id,
            account_id: '00000000-0000-0000-0000-000000000001',
            email: 'john.doe@example.com',
            first_name: 'John',
            last_name: 'Doe',
            company: 'Example Corp',
            title: 'VP of Operations',
            linkedin_url: 'https://linkedin.com/in/johndoe',
            website: 'https://example.com',
            company_size: '50-200',
            industry: 'SaaS',
            location: 'San Francisco, CA',
            enrichment_data: {},
            status: 'new',
            created_at: new Date(),
            updated_at: new Date(),
        };
        if (!mockLead) {
            throw new common_1.NotFoundException('Lead not found');
        }
        // Call SPEAR agent
        const result = await this.spearAgent.generate({
            lead: mockLead,
            use_linkedin: request.use_linkedin,
            use_company_website: request.use_company_website,
            use_news: request.use_news,
        });
        // TODO: Save SPEAR to DB
        return {
            spear: {
                id: crypto.randomUUID(),
                ...result.data.spear,
                created_at: new Date(),
            },
        };
    }
};
exports.SpearService = SpearService;
exports.SpearService = SpearService = __decorate([
    (0, common_1.Injectable)()
], SpearService);
//# sourceMappingURL=spear.service.js.map
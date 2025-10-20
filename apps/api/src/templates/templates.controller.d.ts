import { ValidateTemplateRequest, ValidateTemplateResponse } from '@platform/contracts';
import { TemplatesService } from './templates.service';
export declare class TemplatesController {
    private readonly templatesService;
    constructor(templatesService: TemplatesService);
    validate(request: ValidateTemplateRequest): Promise<ValidateTemplateResponse>;
}
//# sourceMappingURL=templates.controller.d.ts.map
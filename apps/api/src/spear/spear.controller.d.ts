import { GenerateSpearRequest, GenerateSpearResponse } from '@platform/contracts';
import { SpearService } from './spear.service';
export declare class SpearController {
    private readonly spearService;
    constructor(spearService: SpearService);
    generate(request: GenerateSpearRequest): Promise<GenerateSpearResponse>;
}
//# sourceMappingURL=spear.controller.d.ts.map
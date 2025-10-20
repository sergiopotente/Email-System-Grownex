import { SetterReplyRequest, SetterReplyResponse } from '@platform/contracts';
import { SetterService } from './setter.service';
export declare class SetterController {
    private readonly setterService;
    constructor(setterService: SetterService);
    reply(request: SetterReplyRequest): Promise<SetterReplyResponse>;
}
//# sourceMappingURL=setter.controller.d.ts.map
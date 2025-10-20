"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Roles = exports.REQUIRED_ROLES_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.REQUIRED_ROLES_KEY = 'requiredRoles';
const Roles = (...roles) => (0, common_1.SetMetadata)(exports.REQUIRED_ROLES_KEY, roles);
exports.Roles = Roles;
//# sourceMappingURL=roles.decorator.js.map
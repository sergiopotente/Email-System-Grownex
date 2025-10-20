"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiResponseSchema = exports.PaginationResponseSchema = exports.PaginationQuerySchema = exports.TimestampSchema = exports.UUIDSchema = void 0;
const zod_1 = require("zod");
// Common types and schemas
exports.UUIDSchema = zod_1.z.string().uuid();
exports.TimestampSchema = zod_1.z.coerce.date();
exports.PaginationQuerySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().positive().default(1),
    limit: zod_1.z.coerce.number().int().positive().max(100).default(20),
});
exports.PaginationResponseSchema = zod_1.z.object({
    page: zod_1.z.number().int().positive(),
    limit: zod_1.z.number().int().positive(),
    total: zod_1.z.number().int().nonnegative(),
    totalPages: zod_1.z.number().int().nonnegative(),
});
const ApiResponseSchema = (dataSchema) => zod_1.z.object({
    success: zod_1.z.boolean(),
    data: dataSchema,
    error: zod_1.z.string().optional(),
});
exports.ApiResponseSchema = ApiResponseSchema;
//# sourceMappingURL=common.js.map
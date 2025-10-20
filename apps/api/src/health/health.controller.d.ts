export declare class HealthController {
    getHealth(): {
        status: string;
        timestamp: string;
        checks: {
            database: string;
            redis: string;
        };
    };
    getMetrics(): string;
}
//# sourceMappingURL=health.controller.d.ts.map
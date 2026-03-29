import type { HibpBreach } from '../types/hibp.js';
declare function mapBreach(b: HibpBreach): {
    name: string;
    title: string;
    breachDate: string;
    addedDate: string;
    description: string;
    dataClasses: string[];
    isVerified: boolean;
    isFabricated: boolean;
    isSensitive: boolean;
    isRetired: boolean;
    isSpamList: boolean;
    logoPath: string;
};
export declare function fetchBreachesForEmail(email: string): Promise<{
    breaches: ReturnType<typeof mapBreach>[];
    source: 'hibp' | 'mock';
}>;
export {};
//# sourceMappingURL=hibpClient.d.ts.map
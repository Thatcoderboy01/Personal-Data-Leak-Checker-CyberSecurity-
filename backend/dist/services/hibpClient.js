import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';
const HIBP_BASE = 'https://haveibeenpwned.com/api/v3';
function mapBreach(b) {
    return {
        name: b.Name,
        title: b.Title,
        breachDate: b.BreachDate,
        addedDate: b.AddedDate,
        description: b.Description,
        dataClasses: b.DataClasses ?? [],
        isVerified: b.IsVerified,
        isFabricated: b.IsFabricated,
        isSensitive: b.IsSensitive,
        isRetired: b.IsRetired,
        isSpamList: b.IsSpamList,
        logoPath: b.LogoPath,
    };
}
const MOCK_BREACHES = [
    {
        Name: 'MockBreach',
        Title: 'Mock Breach (development)',
        Domain: 'example.com',
        BreachDate: '2020-01-01',
        AddedDate: '2020-02-01',
        ModifiedDate: '2020-02-01',
        PwnCount: 1000,
        Description: 'Synthetic breach used when HIBP API key is unavailable.',
        LogoPath: '',
        DataClasses: ['Email addresses', 'Passwords'],
        IsVerified: true,
        IsFabricated: false,
        IsSensitive: false,
        IsRetired: false,
        IsSpamList: false,
    },
];
export async function fetchBreachesForEmail(email) {
    const useMock = env.HIBP_USE_MOCK || !env.HIBP_API_KEY;
    if (useMock) {
        logger.warn('HIBP: using mock breach data (set HIBP_API_KEY and HIBP_USE_MOCK=false for live API)');
        return {
            breaches: MOCK_BREACHES.map(mapBreach),
            source: 'mock',
        };
    }
    const url = `${HIBP_BASE}/breachedaccount/${encodeURIComponent(email)}?truncateResponse=false`;
    const res = await fetch(url, {
        headers: {
            'hibp-api-key': env.HIBP_API_KEY,
            'user-agent': 'LeakCheckerSaaS/1.0',
        },
    });
    if (res.status === 404) {
        return { breaches: [], source: 'hibp' };
    }
    if (!res.ok) {
        const text = await res.text();
        logger.error('HIBP API error', { status: res.status, body: text.slice(0, 500) });
        throw new Error(`HaveIBeenPwned error: ${res.status}`);
    }
    const data = (await res.json());
    return { breaches: data.map(mapBreach), source: 'hibp' };
}
//# sourceMappingURL=hibpClient.js.map
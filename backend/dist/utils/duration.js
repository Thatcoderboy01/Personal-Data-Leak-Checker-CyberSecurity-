/** Parse short JWT-style duration like 15m, 7d, 24h into seconds. */
export function durationToSeconds(input) {
    const m = /^(\d+)(s|m|h|d)$/i.exec(input.trim());
    if (!m)
        return 7 * 24 * 60 * 60;
    const n = parseInt(m[1], 10);
    const unit = m[2].toLowerCase();
    const table = { s: 1, m: 60, h: 3600, d: 86400 };
    return n * (table[unit] ?? 86400);
}
//# sourceMappingURL=duration.js.map
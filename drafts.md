# BTC Tomorrow — drafts

## Price evidence (fetched fresh for this entry)

- Source: CoinGecko public API
  - `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true&include_last_updated_at=true`
  - `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin`
- Fetched: 2026-12-08T08:14:35Z (15:14:35 WIB, Asia/Jakarta); CoinGecko `last_updated` 2026-12-08T08:12:57Z
- BTC/USD: **$47,484**
- 24h change: **-1.31%** (-$629.28)
- 24h range: high **$48,702**, low **$46,159**
- 24h volume: $40,912,939,188

## Catalyst check (next 24 hours)

- FOMC meeting December 8–9, 2026; decision Wednesday, December 9 at 2:00 p.m. ET with Summary of Economic Projections (dot plot) and press conference at 2:30 p.m. ET (Federal Reserve meeting calendar, via multiple Dec 2026 schedule summaries).
- Market framing into the meeting: a rate hike is widely expected, with the open question 25bp vs 50bp (Chase, "Will the Fed 'Shock People' With a 50-Basis-Point Hike at Its December 2026 Meeting?").
- Mechanism for BTC inside 24h: a hike plus a hawkish dot plot lifts real yields and the dollar, tightening financial conditions; with BTC already rejected at $48,702 and sitting mid-range at $47,484, leveraged longs are the exposed side and a break of the $46,159 low forces unwinds.

## Candidate calls

1. **Bearish, FOMC-driven (chosen direction, final wording):** Tomorrow BTC falls to $45,800 as the 14:00 ET FOMC decision delivers the expected hike with a hawkish dot plot, lifting real yields and forcing leveraged longs to unwind through the $46,159 low. The call is dead on any hourly close above $48,702, today's rejected high.
   - Commits: down, target $45,800, path through $46,159 low. Catalyst: named event + time + mechanism. Invalidation: exact price + checkable condition (hourly close above $48,702).

2. **Bullish, sell-the-rumor reversal:** Tomorrow BTC squeezes to $49,500 because a 25bp hike at the 2 p.m. ET FOMC decision is already priced, so the hawkish fear unwinds into short covering through $48,702. The call is dead on any hourly close below $46,159, today's low.
   - Rejected: needs the priced-in assumption to do all the work; with price already down -1.31% and rejected at the high, the squeeze path fights the tape into the print.

3. **Bearish, level-only (no event):** Tomorrow BTC breaks $46,159 and drops to $45,200 as the failed retest of $48,702 leaves sellers in control of the range. The call is dead on an hourly close above $48,702.
   - Rejected: invalidation and target are exact, but the catalyst is just a level restated — weaker on the brief's "named event, flow or level with a stated mechanism" than candidate 1, which names the FOMC print that can actually force the break.

4. **Bullish, dovish-dot surprise:** Tomorrow BTC rallies to $50,200 if the FOMC holds rates and the dot plot turns dovish, easing real yields. The call is dead below $46,159.
   - Rejected: hedged with "if" and bets on the outcome the market framing says is least expected; a conditional call reads as two calls bolted together.

## Final selection

Candidate 1, tightened in revision (see run-notes.md): one direction (down), one path (through $46,159 to $45,800), one named 24h catalyst (Dec 9, 2 p.m. ET FOMC hike + hawkish dot plot → real yields up → leveraged-long unwind), one exact checkable invalidation (hourly close above $48,702).

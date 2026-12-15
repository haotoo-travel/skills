# POI Research & Note-Writing Guide

Use this reference to differentiate how you research places, write stop notes, and estimate Credits in HaoToo.

---

## 1. Research Angles by POI Type

Avoid copying a uniform metadata card for every place. Prioritize what helps the traveler on the ground:

### Museums, Galleries & Historical Landmarks
- **Signature highlights ("must-see")**: The 2–4 flagship works, halls, or architectural stories that justify visiting.
- **Historical / cultural context**: 1–2 sentences explaining *why* this place matters so the visit feels richer.
- **Hard constraints**: Closed days (very often Monday in China/Europe/Japan, or Tuesday for certain sites), last-entry time, and advance timed-ticket booking windows (e.g., 7 days ahead at 20:00).
- **On-site pacing**: Best entry gate, audio guide/docent tip, or ideal viewing order to beat tour groups.

### Restaurants, Cafes, Bars & Food Markets
- **Real diner signal**: What locals and repeat visitors actually praise (and any honest caveats like cash-only or cramped seating).
- **Must-order dishes / drinks**: 2–4 concrete house specialties (with local name if helpful for ordering).
- **Timing & queue strategy**: Opening/midday-break hours, when lines spike, reservation policy, or walk-in queue tips.
- **Price tier**: Rough per-person expectation (cross-check cached `priceLevel` when present).

### Viewpoints, Parks, Temples & Natural Scenery
- **Best time of day / light**: Sunrise, morning calm, golden hour, sunset, or evening illumination.
- **Access & stamina**: Best entrance/exit to avoid uphill backtracking, shuttle/cable-car rules, footwear or weather notes.
- **Seasonal nuances**: Cherry blossoms, autumn foliage, winter closures, or tide/visibility considerations.

### Neighborhoods, Shopping Streets & Night Markets
- **Walking spine**: Where to start and end so the stroll flows naturally toward the next stop.
- **Vibe & peak hours**: When small shops actually open (many boutiques open 11:00–12:00) vs. when night stalls come alive.
- **Standout detours**: 1–2 memorable alleys, courtyards, or snack stops along the route.

---

## 2. Writing Great HaoToo Stop Notes

Aim for **2–5 short, scannable lines** (roughly 60–160 words in English or 90–220 characters in Chinese). Sound like a knowledgeable friend, not a brochure.

### Good Example (Museum — Chinese)
> 镇馆必看：秘色瓷莲花碗、真珠舍利宝幢、以及贝聿铭设计的山水片石假山中庭。
> 建筑本身和馆藏同样精彩，建议先逛主馆二楼文物，再绕去忠王府古建区。
> 周一闭馆；需提前 7 天在官方小程序实名预约免费门票，建议抢 09:00 首场人最少。

### Good Example (Restaurant — English)
> Famous for charcoal-grilled unagi (hitsumabushi) — crisp skin, rich tare, best eaten three ways (plain, with scallions/wasabi, then as ochazuke).
> Expect a 30–45 min queue after 12:00; arrive by 11:15 or book an early 17:30 dinner slot.
> Cash and major cards accepted; roughly ¥4,000–5,000 per person.

### What to Avoid
- Empty boilerplate ("Great spot to visit, enjoy the scenery and take photos!").
- Walls of Wikipedia prose that are painful to skim on a phone while standing at the entrance.
- Unverified claims presented as hard facts — if hours or booking rules could not be confirmed, write "confirm current hours before going."

---

## 3. China Mainland vs. International Lookup Tips

- **Mainland China POIs**: Query `search_places` using the exact Chinese place name plus city (e.g., `苏州博物馆 苏州`, not an ambiguous English translation). Double-check official WeChat mini-program reservation lead times for major museums and scenic areas.
- **Japan / Korea / Europe / Americas**: Pair the well-known name with the city or district (e.g., `Fushimi Inari Taisha Kyoto`, `Tsukiji Outer Market Tokyo`) so `search_places` returns the exact venue on the first try.
- **Avoid duplicate searches**: If you already know the exact venue name from research, make one clean `search_places` query instead of running broad category searches like `"best ramen Tokyo"` (do broad discovery via open web search or `search_public_trips` for 0 Credits).

---

## 4. Quick Credit Estimation Math

| Action | Credits | Notes |
| --- | --- | --- |
| `read_membership`, `list_trips`, `read_trip`, `read_budget`, `set_budget` | 0 | Always free (never log budget estimates via `add_expense`) |
| `search_public_trips`, `read_public_trip`, `search_hotels` | 0 | Cache/public projection or hotel inventory (supports `starRatings`, budget cap, `price_asc`) |
| `get_place_details` (1–15 IDs per call) | 0 | Cache-only; zero external calls |
| `resolve_location`, `create_trip`, `add_stops_batch`, `update_stop_details`, `create_trip_note`, `add_preparation_item`, `save_stay`, `save_transport` | 0 | Always free |
| `optimize_day` | 0 | Free single-day route optimization |
| `search_locations` | 2 | Non-empty results; 0 when empty |
| `search_places` | 2 | Non-empty results; 0 when empty |
| `plan_days` | 20 | First run on a trip; 0 on subsequent runs for that trip |

**Rule of thumb for a typical 3–5 day trip (12–20 stops)**:
- 1 destination lookup (`search_locations`): `2` Credits
- 12–20 finalized stop anchors (`search_places`): `24–40` Credits
- Free `get_place_details` + `add_stops_batch` + `optimize_day`: `0` Credits
- **Total without `plan_days`**: ~`26–42` Credits (add `20` only if `plan_days` is invoked).

**Soft Confirmation Trigger**:
- Pause and confirm before metered calls if `estimatedCredits > availableCredits / 2`, OR `availableCredits <= 30`, OR `estimatedCredits > availableCredits`.
- Otherwise, share the brief estimate and proceed cleanly.

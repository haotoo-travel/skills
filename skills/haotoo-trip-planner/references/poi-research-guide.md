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
- **Price tier & deals**: Rough per-person expectation (cross-check cached `priceLevel` when present). Only include an official/booking URL (official site, Tabelog, OpenTable, or `get_place_details().websiteUri`) when observed verbatim; for mainland China restaurants, add a concise in-app deal tip (e.g., typical Dianping/Meituan set price range) instead of pasting unstable group-buy URLs.

### Viewpoints, Parks, Temples & Natural Scenery
- **Best time of day / light**: Sunrise, morning calm, golden hour, sunset, or evening illumination.
- **Access & stamina**: Best entrance/exit to avoid uphill backtracking, shuttle/cable-car rules, footwear or weather notes.
- **Seasonal nuances**: Cherry blossoms, autumn foliage, winter closures, or tide/visibility considerations.

### Neighborhoods, Shopping Streets & Night Markets
- **Walking spine**: Where to start and end so the stroll flows naturally toward the next stop.
- **Vibe & peak hours**: When small shops actually open (many boutiques open 11:00–12:00) vs. when night stalls come alive.
- **Standout detours**: 1–2 memorable alleys, courtyards, or snack stops along the route.

### Intercity Transport (Cross-City Trips with Known Departure)
- **Primary + 1–2 backup options**: Search realistic high-speed rail (`G`/`D` trains, Shinkansen, Eurostar, etc.) or direct flights matching the traveler's arrival and departure pacing (e.g., arriving before Day 1 lunch/check-in, departing after final-day lunch with buffer to pick up luggage).
- **Save structured fields**: Pass `serviceNumber`, `departureLocalTime`, and `arrivalLocalTime` to `save_transport` (never leave them empty when a strong reference schedule is found).
- **Transfer & disclaimer**: Include station/airport-to-hotel metro or transit time and typical reference fare in `notes`, and always add a clear line that exact schedules, live seat availability, and dynamic fares must be confirmed on 12306 or the airline before booking.

---

## 1B. Concierge 1-Round Clarification Pattern (0 Credits)

When a new-trip request leaves key choices open (e.g., `"Plan 4 days in Changsha"`), ask **at most one short round of 2–4 questions** before spending Credits or creating a trip, weaving in 2–3 concrete destination highlight options:

> 正式帮你排行程前，快速确认 3 件小事（也可以直接说“你帮我定”）：
> 1. **从哪出发**：是否需要顺带推荐往返参考高铁车次/航班？
> 2. **玩法倾向与节奏**：更偏 **① 山水人文（岳麓山＋湖南博物院）**、**② 老街逛吃夜景（太平街＋冬瓜山夜市）**，还是 **③ 两者兼顾、每天轻松慢逛**？
> 3. **预算与饮食忌口**：大概预算范围、吃辣程度或忌口？

Skip this step whenever the user already provided enough detail, pasted a guide/wishlist, or asked you to generate a draft directly.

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
| `optimize_day`, `notify_trip_ready`, `grant_import_consent`, `get_travel_guide_read` | 0 | Free route optimization, iOS push handoff, consent registration, and guide status polling |
| `search_locations` | 2 | Non-empty results; 0 when empty |
| `search_places` | 2 | Non-empty results; 0 when empty |
| `plan_days` | 0 (Pro) / 20 (Free) | Always 0 Credits for HaoToo Pro; for Free accounts, 20 Credits on first run per trip and 0 on re-runs |
| `read_travel_guides` (1–5 public URLs) | App parity | `0` to quote; `10` min / guide (`5`/image up to 10 images, `10`/5k text chars, `3`/video min); `0` if unreadable/empty; no cache-hit discount |

**Rule of thumb for a typical 3–5 day trip (12–20 stops)**:
- 1 destination lookup (`search_locations`): `2` Credits
- 12–20 finalized stop anchors (`search_places`): `24–40` Credits
- Free `get_place_details` + `add_stops_batch` + `optimize_day`: `0` Credits
- **Total without `plan_days`**: ~`26–42` Credits (add `20` only if a Free user invokes `plan_days` on an unpaid trip — `0` for Pro accounts; plus `read_travel_guides` quote when reading public social/web/PDF guide links — e.g., a 6-image Xiaohongshu album is `30` Credits).

**Soft Confirmation Trigger**:
- For `read_travel_guides`: the server automatically pauses at the quote step (`0` Credits) whenever `confirmBeforeSpend` is enabled, or an unconfirmed batch exceeds `30` Credits, exceeds half of `availableCredits`, or `availableCredits <= 30`.
- For `search_locations` / `search_places` / `plan_days`: pause and confirm before metered calls if `estimatedCredits > availableCredits / 2`, OR `availableCredits <= 30`, OR `estimatedCredits > availableCredits`.
- Otherwise, share the brief estimate and proceed cleanly.

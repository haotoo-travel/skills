# HaoToo Skills

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-haotoo-travel-skills-89778ef1/badge.svg)](https://www.tensorblock.co/mcp/servers/github-haotoo-travel-skills-89778ef1)

Official open-source AI agent Skills for **[HaoToo Trip Planner (好途旅行)](https://howtoplanatrip.app)** via remote MCP.

Works with **Claude Code, Codex, Cursor, Antigravity, WorkBuddy, OpenClaw**, and any agent supporting the open [Agent Skills](https://agentskills.io) format.

---

## Quick Start

### 1. Install the Skill

```bash
npx skills add haotoo-travel/skills
```

### 2. Connect the HaoToo Remote MCP Server

**Recommended for AI Agents (OpenClaw, WorkBuddy, Cursor, Claude Code, Codex, Antigravity):**
Open **Me → Connect AI** in the HaoToo iOS App or web (`howtoplanatrip.app/connections`), tap **Connect AI assistant**, and run the bundled `scripts/pair.mjs` in your terminal (entering your 10-minute one-time code at the interactive prompt or via stdin so credentials stay out of chat history and shell argv). It silently exchanges the code for a revocable personal key, saves it locally (`~/.config/haotoo/mcp-key`, `0600`), and never echoes secrets. Immediately after pairing, agents can call `/api/mcp` right away via `scripts/mcp-call.mjs` even before the host reloads native MCP tools.

**Official MCP Registry:** Published as `io.github.haotoo-travel/haotoo` (`server.json`, Streamable HTTP `https://howtoplanatrip.app/api/mcp`).

**Upgrading later:** Re-running `npx skills add haotoo-travel/skills -g -y` updates only the Skill files and scripts — your saved `~/.config/haotoo/mcp-key` and MCP connector stay intact, so you never need to re-pair.

**For Claude / ChatGPT web & apps (OAuth Connectors):**
Add this remote HTTP MCP endpoint in Connectors / Integrations and sign in with your HaoToo account:

```text
https://howtoplanatrip.app/api/mcp
```

Full client setup instructions (Claude, ChatGPT, Cursor, Claude Code, Codex, WorkBuddy, OpenClaw): **[howtoplanatrip.app/mcp](https://howtoplanatrip.app/mcp)** · **[中文指南](https://howtoplanatrip.app/zh/mcp)**

> **Using Claude Desktop / claude.ai / ChatGPT without local Skills?**
> You do not need to install this repository locally — the HaoToo MCP server already exposes three built-in MCP Prompts (`plan_quality_trip`, `organize_guide_into_trip`, `audit_and_enrich_trip`) that follow the same workflow.

---

## Included Skills

### `haotoo-trip-planner`

Turns a connected AI agent from a basic stop writer into a thorough travel researcher and itinerary architect:

- **Tailored 1-round concierge clarification**: When key preferences (departure city, pace, dietary needs, or style) are missing, asks at most one concise round of 2–4 questions with 2–3 concrete destination highlight directions before spending Credits or creating a trip.
- **Proactive cross-city reference transport**: When departure city is known on cross-city trips, researches realistic reference outbound and return trains or flights via web search, writes recommended service numbers and times into HaoToo transport cards aligned with Day 1 arrival and final-day departure, and clearly marks fares/schedules as reference pending live 12306/airline confirmation.
- **POI-type-aware research**: Tailors web search and curation to each place type — signature exhibits, historical significance, and closed days for museums; real diner favorites, must-order dishes, and queue patterns for restaurants; best light and access tips for viewpoints and parks.
- **Constraints drive scheduling**: Respects closed days (never puts a Monday-closed museum on Monday), last-entry cutoffs, midday breaks, and neighborhood clustering before writing stops.
- **Format-A four-tier notes**: Writes scannable, experience-rich notes cleanly split across four tiers — stop notes (1 concise quick-scan opening line + vivid destination soul + 1–3 practical tips), day notes (day rhythm + narrative flow + day-level pitfalls), whole-trip overview notes (route rationale + cross-day visa/customs/payment/transit/booking toolbox), and Pro budget notes — with named vetted restaurants instead of generic placeholders.
- **Trip settings & sharing controls**: Updates dates, departure, destinations, title, or distance units via `update_trip_details` (0 Credits, with explicit confirmation before any destructive date trim) and manages trip visibility & section sharing via `update_trip_sharing` (0 Credits, strictly after explicit user consent).
- **Multi-guide multimodal reading & cross-verification**: When the user shares 1–5 public travel guide links (Xiaohongshu albums/videos, Douyin videos, YouTube, TikTok, Instagram, web articles, or PDFs), reads their full text, captions, video audio/OCR, and per-image transcriptions via `read_travel_guides` (after explicit user consent and transparent App-parity Credit quotes), audits closed days and geographic pacing, enriches hotels, transport, and stop notes, and builds a verified HaoToo itinerary.
- **Zero-Credit reference first**: Checks HaoToo's public trip references (`search_public_trips`, `read_public_trip`) and cached place details (`get_place_details`) at **0 Credits**, and only calls `search_places` once per finalized stop.
- **Clean Markdown notes & transparent Pro/privacy boundaries**: Formats trip notes, budget notes, and multi-point stop notes in scannable Markdown; checks `read_membership().proAccess` and private-trip quotas upfront, always requiring explicit user confirmation after privacy disclosure before creating a public trip when on the Free 2-private-trip limit, and keeping Free budget estimates in chat replies while politely noting Pro-only features.
- **Clean trip budgets, lodging research & live partner booking links**: For Pro accounts, writes estimated budgets into HaoToo's real trip budget (`set_budget` with category caps and a breakdown note that also shows up in Overview › All Notes — never polluting actual expenses), attaches researched stays via `save_stay`, and calls `read_trip_services` (0 Credits) to include verbatim HaoToo `servicesUrl` and live partner booking links (mainland China Fliggy direct offers + Klook search links) with a single concise disclosure line without fabricating external URLs.
- **Zero-restart fallback**: Includes `scripts/mcp-call.mjs` so freshly paired agents can start planning immediately without waiting for an MCP client restart.
- **Route-first route optimization & iOS push handoff**: Runs `optimize_day` (0 Credits for everyone) or `plan_days` (always 0 Credits for HaoToo Pro; 20 Credits first run per trip for Free) first before pinning hard-timed start times (keeping flexible visits untimed so HaoToo's in-app magic-wand optimizer stays usable), and calls `notify_trip_ready` (0 Credits) when finished so the traveler can tap an iOS push notification straight into their trip map.
- **Transparent Credit receipts**: Calls `read_membership` upfront, pauses for confirmation whenever estimated spend exceeds half of available Credits (or balance is `<= 30`), and reports exact Credits spent and remaining from tool receipts.

---

## 中文简介

**好途旅行（HaoToo）官方开源 AI Agent Skill 仓库**，配合好途远程 MCP 服务使用。

1. 在好途 App 或网页端进入 **我的 → 连接 AI 助手**，点 **一键连接 AI 助手**，把生成的 **10 分钟一次性配对指令** 复制发给你的 AI Agent（内置 `scripts/pair.mjs` 会静默换取永久密钥并写入本机受保护文件，不在聊天记录留下永久密钥）；
2. 若使用 Claude / ChatGPT 网页版或客户端，在连接器设置中添加 `https://howtoplanatrip.app/api/mcp` 并登录授权即可；
3. 直接说出你的旅行需求（目的地、天数、同行人、偏好，或直接贴 1–5 条小红书/抖音/YouTube/网页/PDF 攻略链接）：Agent 可在征得你明确同意与报价确认后深度读取攻略全文、视频字幕/语音和图文内容，核实路线合理性与闭馆日，补充推荐酒店、参考车次/航班、版式 A 四层实用笔记、行程服务页直达链接与预算说明，免费优化每天路线，并透明汇报实际消耗与剩余点数。

详细配置与点数说明见：[howtoplanatrip.app/zh/mcp](https://howtoplanatrip.app/zh/mcp)

---

## License

[MIT](./LICENSE)

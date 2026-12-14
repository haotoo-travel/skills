# HaoToo Skills

Official open-source AI agent Skills for **[HaoToo Trip Planner (好途旅行)](https://howtoplanatrip.app)** via remote MCP.

Works with **Claude Code, Codex, Cursor, Antigravity, WorkBuddy, OpenClaw**, and any agent supporting the open [Agent Skills](https://agentskills.io) format.

---

## Quick Start

### 1. Install the Skill

```bash
npx skills add Wayne-enyaW/haotoo-skills
```

### 2. Connect the HaoToo Remote MCP Server

Add this remote HTTP MCP endpoint in your AI app and sign in with your HaoToo account via OAuth:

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

- **POI-type-aware research**: Tailors web search and curation to each place type — signature exhibits, historical significance, and closed days for museums; real diner favorites, must-order dishes, and queue patterns for restaurants; best light and access tips for viewpoints and parks.
- **Constraints drive scheduling**: Respects closed days (never puts a Monday-closed museum on Monday), last-entry cutoffs, midday breaks, and neighborhood clustering before writing stops.
- **Rich, concise stop notes**: Writes practical, friend-style on-site notes inside each HaoToo stop instead of rigid boilerplate templates.
- **Zero-Credit reference first**: Checks HaoToo's public trip references (`search_public_trips`, `read_public_trip`) and cached place details (`get_place_details`) at **0 Credits**, and only calls `search_places` once per finalized stop.
- **Free daily route optimization**: Runs `optimize_day` (0 Credits) on every planned day to eliminate unnecessary backtracking.
- **Transparent Credit receipts**: Calls `read_membership` upfront, pauses for confirmation whenever estimated spend exceeds half of available Credits (or balance is `<= 30`), and reports exact Credits spent and remaining from tool receipts.

---

## 中文简介

**好途旅行（HaoToo）官方开源 AI Agent Skill 仓库**，配合好途远程 MCP 服务使用。

1. 安装 Skill：`npx skills add Wayne-enyaW/haotoo-skills`
2. 在你的 AI 客户端添加远程 MCP 地址：`https://howtoplanatrip.app/api/mcp` 并完成 OAuth 授权登录
3. 直接说出你的旅行需求（目的地、天数、同行人、偏好或贴入攻略笔记），Agent 会先按地点类型联网调研（如博物馆镇馆之宝与闭馆日、餐厅真实口碑与特色菜、观景点最佳光线）、结合好途公开行程与缓存地点信息排定顺路日程、把精华实用攻略写入每个地点笔记、免费优化每天路线，并透明汇报实际消耗与剩余点数。

详细配置与点数说明见：[howtoplanatrip.app/zh/mcp](https://howtoplanatrip.app/zh/mcp)

---

## License

[MIT](./LICENSE)

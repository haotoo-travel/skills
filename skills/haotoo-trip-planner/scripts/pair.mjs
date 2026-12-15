#!/usr/bin/env node
import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";

const DEFAULT_ORIGIN = "https://howtoplanatrip.app";
const DEFAULT_KEY_PATH = path.join(os.homedir(), ".config", "haotoo", "mcp-key");

function printUsage() {
  console.log(
    [
      "Usage: node pair.mjs --code <ht_pair_...> [--origin <url>] [--client <name>] [--out <key-file>] [--write-mcp-json <config.json>]",
      "",
      "Exchanges a 10-minute single-use HaoToo pairing code for a revocable personal MCP key,",
      "writes the secret directly to a 0600 local file (default: ~/.config/haotoo/mcp-key),",
      "and never prints the permanent key to stdout or stderr.",
    ].join("\n"),
  );
}

function resolveOrigin(raw) {
  const candidate = (raw || DEFAULT_ORIGIN).trim().replace(/\/+$/u, "");
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error("Invalid --origin URL.");
  }
  const isLocal = parsed.protocol === "http:" && (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1");
  if (parsed.protocol !== "https:" && !isLocal) {
    throw new Error("--origin must use https:// (or http://localhost for local testing).");
  }
  return parsed.origin;
}

function expandHome(targetPath) {
  if (targetPath === "~") return os.homedir();
  if (targetPath.startsWith("~/")) return path.join(os.homedir(), targetPath.slice(2));
  return path.resolve(targetPath);
}

function writeSecretFile(filePath, content) {
  const dir = path.dirname(filePath);
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  try {
    chmodSync(dir, 0o700);
  } catch {
    /* Best-effort on platforms without POSIX chmod. */
  }
  writeFileSync(filePath, content, { encoding: "utf8", mode: 0o600 });
  try {
    chmodSync(filePath, 0o600);
  } catch {
    /* Best-effort on platforms without POSIX chmod. */
  }
}

function mergeMcpJson(configPath, endpoint, token) {
  const resolved = expandHome(configPath);
  let doc = {};
  if (existsSync(resolved)) {
    const raw = readFileSync(resolved, "utf8").trim();
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error(`Existing JSON file ${resolved} is not an object.`);
      }
      doc = parsed;
    }
  }
  const servers =
    doc.mcpServers && typeof doc.mcpServers === "object" && !Array.isArray(doc.mcpServers) ? { ...doc.mcpServers } : {};
  servers.haotoo = {
    type: "http",
    url: endpoint,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  writeSecretFile(resolved, `${JSON.stringify({ ...doc, mcpServers: servers }, null, 2)}\n`);
  return resolved;
}

async function main() {
  const { values } = parseArgs({
    options: {
      code: { type: "string" },
      origin: { type: "string" },
      client: { type: "string" },
      out: { type: "string" },
      "write-mcp-json": { type: "string" },
      help: { type: "boolean", short: "h" },
    },
    strict: true,
  });

  if (values.help) {
    printUsage();
    return;
  }

  const code = (values.code ?? process.env.HAOTOO_PAIRING_CODE ?? "").trim();
  if (!code || !code.startsWith("ht_pair_")) {
    throw new Error("A valid one-time HaoToo pairing code (--code ht_pair_...) is required.");
  }

  const origin = resolveOrigin(values.origin ?? process.env.HAOTOO_ORIGIN);
  const clientName = values.client?.trim().slice(0, 80) || undefined;
  const keyPath = expandHome(values.out ?? DEFAULT_KEY_PATH);

  const response = await fetch(`${origin}/api/v1/mcp/pair/exchange`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify(clientName ? { code, clientName } : { code }),
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || !payload?.data?.token || !payload?.data?.endpoint || !payload?.data?.key) {
    const message =
      (typeof payload?.error?.message === "string" && payload.error.message) ||
      `Pairing exchange failed with HTTP ${response.status}. Generate a fresh pairing code in HaoToo Connect AI.`;
    throw new Error(message);
  }

  const { token, endpoint, key } = payload.data;
  if (typeof token !== "string" || !token.startsWith("ht_mcp_")) {
    throw new Error("Unexpected pairing response from HaoToo.");
  }

  writeSecretFile(keyPath, `${token}\n`);

  let configUpdated = null;
  if (values["write-mcp-json"]) {
    configUpdated = mergeMcpJson(values["write-mcp-json"], endpoint, token);
  }

  // Never print the permanent token to stdout or stderr.
  console.log(
    JSON.stringify(
      {
        ok: true,
        endpoint,
        keyId: key.id,
        name: key.name,
        last4: key.last4,
        lastClientName: key.lastClientName ?? clientName ?? null,
        keyPath,
        configUpdated,
      },
      null,
      2,
    ),
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : "HaoToo pairing failed.");
  process.exitCode = 1;
});

// OpenCode plugin: adds the HYSYS Companion usage guide skill and the app engine's MCP server.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SKILL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../skills/hysys-companion/SKILL.md");
const NAME = "hysys-companion";
const COMMAND = ["cmd.exe", "/d", "/c", "call", "%LOCALAPPDATA%\\Programs\\HYSYS AI Companion\\hysys-sidecar.exe", "--mcp-bridge", "--headless"];

export default {
  id: NAME,
  async setup(ctx) {
    await ctx.mcp.transform((editor) => {
      editor.set(NAME, { type: "local", command: COMMAND });
    });
    const content = await readFile(SKILL, "utf8");
    const description = (content.match(/^description:\s*"?(.*?)"?\s*$/m) || [])[1] || "HYSYS Companion tools";
    await ctx.skill.transform((editor) => {
      editor.add({ id: NAME, name: NAME, description, path: SKILL, content });
    });
  },
};

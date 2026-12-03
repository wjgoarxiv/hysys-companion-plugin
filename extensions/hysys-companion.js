// pi extension: registers the MCP server of the HYSYS Companion app engine installed on this PC.
export default function (pi) {
  pi.registerMcpServer("hysys-companion", {
    command: "cmd.exe",
    args: ["/d", "/c", "call", "%LOCALAPPDATA%\\Programs\\HYSYS AI Companion\\hysys-sidecar.exe", "--mcp-bridge", "--headless"],
    description: "Aspen HYSYS through the HYSYS Companion app engine",
  });
}

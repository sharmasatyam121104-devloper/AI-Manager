import { MCPAdapter } from "@langchain/mcp-adapters";
import path from "node:path";


const tsxPath = path.join(process.cwd(), "node_modules", "tsx", "dist", "cli.mjs");

const serverFilePath = path.join(process.cwd(), "src", "mcp", "server.ts");


const cleanEnv: Record<string, string> = {};
for (const [key, value] of Object.entries(process.env)) {
  if (value !== undefined) {
    cleanEnv[key] = value;
  }
}


const mcpAdapter = new MCPAdapter({
    servers: {
        autoMata: {
            transport: "stdio",
            command: process.execPath, // jo node chal raha hai, wahi node use karo
            args: [tsxPath, serverFilePath],
            env: {
                ...cleanEnv,
            }
        }
    }
});


export const getMcpTools = async () => {
    const tools = await mcpAdapter.listTools();
    console.log("Available tools:", tools.map(tool => tool.name).join(", "));
    return tools;
}
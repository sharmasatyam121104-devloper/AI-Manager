import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";

import dotenv from "dotenv";
dotenv.config({
    path: ".env",
});


import { TavilySearch } from "@langchain/tavily";


const tavilySearchTool = new TavilySearch({
  maxResults: 5, // kitne result chahiye
  topic: "general", // general, news, finance bhi kar sakta hai
  tavilyApiKey: process.env.TAVILY_API_KEY || "",
});


const server = new McpServer({
    name: "AutoMate AI",
    version: "1.0.0",
    description: "AutoMate AI is a personal assistant that can help you with various tasks.",
})


server.registerTool(
    "web_search",
    {
        description: "Search the web for information.",
        inputSchema: z.object({
            query: z.string().describe("The search query."),
        }),
    },
    async ({ query }) => {
        try {
            const result = await tavilySearchTool.invoke({ query });
            return { 
                content: [
                    {
                        type: "text",
                        text: JSON.stringify(result, null, 2),
                    },
                ]
             };
        } 
        catch (error) {
            console.error("Error occurred while searching the web:", error instanceof Error ? error.message : "Unknown error");
           return { 
                content: [
                    {
                        type: "text",
                        text: `Error occurred while searching the web: ${error instanceof Error ? error.message : "Unknown error"}`,
                    },
                ]
             }; 
        }
    }
)



const main = async () => {
    const transport = new StdioServerTransport()
    await server.connect(transport);
    console.log("MCP server started and listening for connections...");
}

main().catch((err) => {
    console.error("Error starting MCP server:", err);
    process.exit(1);
})   


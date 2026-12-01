export interface ToolInfo {
  id: string;
  name: string;
  description: string;
}

export const availableTools: ToolInfo[] = [
  {
    id: "calculator",
    name: "Calculator",
    description: "Perform mathematical calculations",
  },
  {
    id: "web.search",
    name: "Web Search",
    description: "Search for information on the web",
  },
  {
    id: "gmail.read",
    name: "Read Emails",
    description: "Read and summarize emails",
  },
  {
    id: "gmail.send",
    name: "Send Emails",
    description: "Draft and send emails",
  },
];

export const toolLabel = (toolId: string) =>
  availableTools.find((tool) => tool.id === toolId)?.name ?? toolId;

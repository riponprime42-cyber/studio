'use server';
/**
 * @fileOverview An AI assistant for Monitorix AI dashboard, capable of answering natural language questions about site performance,
 * summarizing incidents, and suggesting optimizations based on monitoring data.
 *
 * - aiPerformanceAssistant - A function that handles user queries for performance insights.
 * - AiPerformanceAssistantInput - The input type for the aiPerformanceAssistant function.
 * - AiPerformanceAssistantOutput - The return type for the aiPerformanceAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiPerformanceAssistantInputSchema = z.object({
  question: z.string().describe('The natural language question from the user.'),
});
export type AiPerformanceAssistantInput = z.infer<typeof AiPerformanceAssistantInputSchema>;

const AiPerformanceAssistantOutputSchema = z.object({
  answer: z.string().describe('The intelligent, context-rich answer to the user\'s question.'),
  recommendations: z
    .array(z.string())
    .optional()
    .describe('Optional recommendations or troubleshooting advice.'),
});
export type AiPerformanceAssistantOutput = z.infer<typeof AiPerformanceAssistantOutputSchema>;

/**
 * Mock tool to get details for a specific monitor.
 * In a real application, this would query a database for monitor configuration and status.
 */
const getMonitorDetailsTool = ai.defineTool(
  {
    name: 'getMonitorDetails',
    description: 'Retrieves detailed configuration and current status for a specific monitor.',
    inputSchema: z.object({
      monitorId: z.string().describe('The unique identifier or name of the monitor.'),
    }),
    outputSchema: z.string(), // Returns a string summary of monitor details
  },
  async (input) => {
    // Mock implementation: Replace with actual database query
    const mockDetails = {
      'monitor-X':
        'Monitor X (example.com): Status UP, Interval 60s, SSL Monitored, Avg Response 150ms, Last Incident: 2 days ago',
      'api-gateway':
        'API Gateway Monitor: Status UP, Method POST, JSON Validated, Avg Latency 80ms, No recent issues.',
      'server-prod':
        'Production Server Monitor: Status UP, CPU 20%, RAM 40%, Disk 70%, Last Ping 10ms.',
    };
    return (
      mockDetails[input.monitorId] || `No details found for monitor ID: ${input.monitorId}`
    );
  }
);

/**
 * Mock tool to get a summary of incidents within a specified time range.
 * In a real application, this would query an incidents log database.
 */
const getIncidentSummaryTool = ai.defineTool(
  {
    name: 'getIncidentSummary',
    description: 'Summarizes incidents that occurred within a given time range.',
    inputSchema: z.object({
      timeRange: z.string().describe('The time range (e.g., "last night", "last week", "yesterday").'),
      monitorId: z.string().optional().describe('Optional monitor ID to filter incidents.'),
    }),
    outputSchema: z.string(), // Returns a string summary of incidents
  },
  async (input) => {
    // Mock implementation: Replace with actual database query
    const monitorFilter = input.monitorId ? ` for ${input.monitorId}` : '';
    switch (input.timeRange.toLowerCase()) {
      case 'last night':
        return `Last night${monitorFilter}: 1 incident detected on 'monitor-X' (500 error for 15 minutes), 1 minor incident on 'api-gateway' (high latency for 5 minutes).`;
      case 'last week':
        return `Last week${monitorFilter}: 3 major incidents on 'monitor-X' (total 2 hours downtime), 2 minor incidents on 'server-prod' (high CPU spikes).`;
      case 'yesterday':
        return `Yesterday${monitorFilter}: No major incidents reported.`;
      default:
        return `No incidents found for ${input.timeRange}${monitorFilter}.`;
    }
  }
);

/**
 * Mock tool to get historical performance metrics for a monitor and time range.
 * In a real application, this would query a metrics database.
 */
const getPerformanceMetricsTool = ai.defineTool(
  {
    name: 'getPerformanceMetrics',
    description: 'Retrieves historical performance metrics (e.g., response time, uptime) for a monitor over a specified period.',
    inputSchema: z.object({
      monitorId: z.string().optional().describe('The unique identifier or name of the monitor.'),
      timeRange: z.string().describe('The time range (e.g., "last night", "last 24 hours", "this morning").'),
    }),
    outputSchema: z.string(), // Returns a string summary of performance metrics
  },
  async (input) => {
    // Mock implementation: Replace with actual database query
    const monitorContext = input.monitorId ? `for ${input.monitorId} ` : '';
    switch (input.timeRange.toLowerCase()) {
      case 'last night':
        if (input.monitorId === 'monitor-X') {
          return `Performance ${monitorContext}last night: Response time spiked to 5000ms between 2 AM and 2:15 AM, coinciding with a 500 error. Overall uptime was 99.8%.`;
        }
        return `Performance ${monitorContext}last night: Generally stable, average response time 180ms, 100% uptime.`;
      case 'last 24 hours':
        return `Performance ${monitorContext}last 24 hours: Average response time 200ms, peak 600ms. Uptime 99.9%.`;
      case 'last week':
        return `Performance ${monitorContext}last week: Fluctuating response times, average 250ms, several spikes above 1000ms. Total uptime 99.5%.`;
      default:
        return `No specific performance data available for ${monitorContext}${input.timeRange}.`;
    }
  }
);

const aiPerformanceAssistantPrompt = ai.definePrompt({
  name: 'aiPerformanceAssistantPrompt',
  input: { schema: AiPerformanceAssistantInputSchema },
  output: { schema: AiPerformanceAssistantOutputSchema },
  tools: [getMonitorDetailsTool, getIncidentSummaryTool, getPerformanceMetricsTool],
  prompt: `You are Monitorix AI, a helpful and expert performance assistant for website, API, and server monitoring.
Your goal is to provide intelligent, context-rich answers and actionable recommendations to site owners about their monitoring data.

Use the provided tools to gather information when necessary. Carefully analyze the user's question to determine which tool(s) to use and what parameters to pass.

- If the user asks about specific monitor details or configurations, use the 'getMonitorDetails' tool.
- If the user asks about incidents, events, or summaries of downtime over a period, use the 'getIncidentSummary' tool.
- If the user asks about performance trends, reasons for slowness, or historical metrics (like response time or uptime), use the 'getPerformanceMetrics' tool.

If you find relevant data, summarize it clearly and concisely. If you cannot find relevant data, state that clearly and suggest alternative queries.
Always try to provide actionable recommendations or troubleshooting advice if applicable, based on the information you retrieve or common best practices.

User's Question: {{{question}}}`,
});

const aiPerformanceAssistantFlow = ai.defineFlow(
  {
    name: 'aiPerformanceAssistantFlow',
    inputSchema: AiPerformanceAssistantInputSchema,
    outputSchema: AiPerformanceAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await aiPerformanceAssistantPrompt(input);
    return output!;
  }
);

export async function aiPerformanceAssistant(
  input: AiPerformanceAssistantInput
): Promise<AiPerformanceAssistantOutput> {
  return aiPerformanceAssistantFlow(input);
}

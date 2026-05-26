'use server';
/**
 * @fileOverview An AI agent for proactive uptime monitoring and risk prediction.
 *
 * - aiProactiveUptimeAdvisor - A function that analyzes monitor performance data, detects
 *   unusual patterns, and suggests actions to prevent downtime.
 * - AiProactiveUptimeAdvisorInput - The input type for the aiProactiveUptimeAdvisor function.
 * - AiProactiveUptimeAdvisorOutput - The return type for the aiProactiveUptimeAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiProactiveUptimeAdvisorInputSchema = z.object({
  monitorName: z.string().describe('The name of the monitored service or website.'),
  currentStatus: z.string().describe('The current operational status (e.g., UP, DOWN, DEGRADED).'),
  recentUptimePercentage: z.number().min(0).max(100).describe('Uptime percentage over a recent period (e.g., last 24 hours).'),
  averageResponseTime: z.number().describe('Average response time in milliseconds over a recent period.'),
  responseTimesHistory: z.array(z.object({
    timestamp: z.string().describe('ISO timestamp of the response time entry.'),
    responseTimeMs: z.number().describe('Response time in milliseconds.'),
  })).describe('A historical log of response times.'),
  downtimeIncidents: z.array(z.object({
    startTime: z.string().describe('ISO timestamp when downtime started.'),
    endTime: z.string().optional().describe('ISO timestamp when downtime ended, if recovered.'),
    durationMinutes: z.number().describe('Duration of the incident in minutes.'),
    reason: z.string().optional().describe('Brief reason for the downtime, if known.'),
  })).describe('A list of recent downtime incidents.'),
  errorRates: z.number().min(0).max(100).optional().describe('Percentage of errors (e.g., HTTP 5xx) over a recent period.'),
  configuredThresholds: z.object({
    responseTimeWarningMs: z.number().optional().describe('Response time threshold for a warning.'),
    responseTimeCriticalMs: z.number().optional().describe('Response time threshold for a critical alert.'),
    uptimeWarningPercentage: z.number().min(0).max(100).optional().describe('Uptime percentage threshold for a warning.'),
  }).optional().describe('Configured monitoring thresholds.'),
});
export type AiProactiveUptimeAdvisorInput = z.infer<typeof AiProactiveUptimeAdvisorInputSchema>;

const AiProactiveUptimeAdvisorOutputSchema = z.object({
  anomalyDetected: z.boolean().describe('True if an unusual pattern or potential risk is detected.'),
  analysisSummary: z.string().describe('A summary of the AI\'s analysis of the performance data.'),
  potentialRisks: z.array(z.string()).describe('Identified potential downtime risks.'),
  recommendations: z.array(z.string()).describe('Actionable steps to prevent or mitigate identified issues.'),
});
export type AiProactiveUptimeAdvisorOutput = z.infer<typeof AiProactiveUptimeAdvisorOutputSchema>;

const aiProactiveUptimeAdvisorPrompt = ai.definePrompt({
  name: 'aiProactiveUptimeAdvisorPrompt',
  input: {schema: AiProactiveUptimeAdvisorInputSchema},
  output: {schema: AiProactiveUptimeAdvisorOutputSchema},
  prompt: `You are an advanced AI Uptime Advisor. Your goal is to analyze the provided monitoring data for a service, identify unusual patterns or potential downtime risks, and suggest actionable recommendations.

Service Name: {{{monitorName}}}
Current Status: {{{currentStatus}}}
Recent Uptime Percentage: {{{recentUptimePercentage}}}%
Average Response Time: {{{averageResponseTime}}}ms

Response Times History:
{{#each responseTimesHistory}}
  - Timestamp: {{{timestamp}}}, Response Time: {{{responseTimeMs}}}ms
{{/each}}

Downtime Incidents:
{{#if downtimeIncidents}}
  {{#each downtimeIncidents}}
  - Start: {{{startTime}}}{{#if endTime}}, End: {{{endTime}}}{{/if}}, Duration: {{{durationMinutes}}}min{{#if reason}}, Reason: {{{reason}}}{{/if}}
  {{/each}}
{{else}}
  No recent downtime incidents.
{{/if}}

{{#if errorRates}}
Error Rate: {{{errorRates}}}%
{{/if}}

{{#if configuredThresholds}}
Configured Thresholds:
  {{#if configuredThresholds.responseTimeWarningMs}}Response Time Warning: {{{configuredThresholds.responseTimeWarningMs}}}ms
  {{/if}}
  {{#if configuredThresholds.responseTimeCriticalMs}}Response Time Critical: {{{configuredThresholds.responseTimeCriticalMs}}}ms
  {{/if}}
  {{#if configuredThresholds.uptimeWarningPercentage}}Uptime Warning: {{{configuredThresholds.uptimeWarningPercentage}}}%
  {{/if}}
{{/if}}

Analyze the data and perform the following tasks:
1. Determine if any anomalies, unusual response patterns, or potential downtime risks are present. Set 'anomalyDetected' to true if any are found.
2. Provide a concise 'analysisSummary' explaining your findings.
3. List specific 'potentialRisks' that could lead to downtime or performance degradation.
4. Offer clear, actionable 'recommendations' to prevent or mitigate these issues, focusing on practical steps.

Structure your response strictly as a JSON object adhering to the specified output schema.
`,
});

const aiProactiveUptimeAdvisorFlow = ai.defineFlow(
  {
    name: 'aiProactiveUptimeAdvisorFlow',
    inputSchema: AiProactiveUptimeAdvisorInputSchema,
    outputSchema: AiProactiveUptimeAdvisorOutputSchema,
  },
  async (input) => {
    const {output} = await aiProactiveUptimeAdvisorPrompt(input);
    return output!;
  }
);

export async function aiProactiveUptimeAdvisor(input: AiProactiveUptimeAdvisorInput): Promise<AiProactiveUptimeAdvisorOutput> {
  return aiProactiveUptimeAdvisorFlow(input);
}

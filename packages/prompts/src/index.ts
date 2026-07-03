export const generatePlaywrightPrompt = (workflowName: string): string =>
  `Generate a production-ready Playwright automation script for the workflow: ${workflowName}. Return only valid TypeScript code.`;

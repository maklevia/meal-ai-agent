import { AgentRunStatus } from 'src/agent/constants';

export type AgentGenerationSnapshot = {
  requestId: string;
  messageId: number | null;
  status: AgentRunStatus;
  contentSoFar: string;
  startedAt: string;
};

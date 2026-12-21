import { ThreadUseCase } from "src/core/useCases/ThreadUseCase.base";
import { getAgentGenerationRegistry } from "src/modules/agent/AgentGenerationRegistry";
import type { ThreadRef } from "@meal/contracts";

type CancelAgentReplyResult = {
  cancelled: boolean;
};

export class CancelAgentReplyUseCase extends ThreadUseCase<
  ThreadRef,
  CancelAgentReplyResult
> {
  private readonly registry = getAgentGenerationRegistry();

  async executeThread(
    options: ThreadRef,
  ): Promise<CancelAgentReplyResult> {
    return { cancelled: this.registry.cancel(options.threadId) };
  }
}

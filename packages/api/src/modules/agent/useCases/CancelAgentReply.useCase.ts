import { ThreadUseCase } from "src/core/useCases/ThreadUseCase.base";
import { getAgentGenerationRegistry } from "src/modules/agent/AgentGenerationRegistry";

type CancelAgentReplyOptions = {
  threadId: number;
};

type CancelAgentReplyResult = {
  cancelled: boolean;
};

export class CancelAgentReplyUseCase extends ThreadUseCase<
  CancelAgentReplyOptions,
  CancelAgentReplyResult
> {
  private readonly registry = getAgentGenerationRegistry();

  async executeThread(
    options: CancelAgentReplyOptions,
  ): Promise<CancelAgentReplyResult> {
    return { cancelled: this.registry.cancel(options.threadId) };
  }
}

import { ThreadUseCase } from "src/core/useCases/ThreadUseCase.base";
import { getAgentGenerationRegistry } from "src/modules/agent/AgentGenerationRegistry";
import { AgentGenerationSnapshot, ChatThreadDto } from "@meal/contracts";
import { toChatThreadDto } from "src/modules/chat/serializers";

type GetThreadOptions = {
  threadId: number;
};

type GetThreadResult = {
  thread: ChatThreadDto;
  generation: AgentGenerationSnapshot | null;
};

export class GetThreadUseCase extends ThreadUseCase<
  GetThreadOptions,
  GetThreadResult
> {
  constructor(private readonly registry = getAgentGenerationRegistry()) {
    super();
  }
  async executeThread(): Promise<GetThreadResult> {
    return {
      thread: toChatThreadDto(this.thread),
      generation: this.registry.getByThread(this.thread.id),
    };
  }
}

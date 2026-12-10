import { AuthUseCase } from "src/core/useCases/AuthUseCase.base";
import { ChatThreadDto } from "@meal/contracts";
import { toChatThreadDto } from "src/modules/chat/serializers";
import { ChatThreadRepository } from "src/modules/chat/repositories/ChatThread.repository";

type ListThreadsResult = {
  threads: ChatThreadDto[];
};

export class ListThreadsUseCase extends AuthUseCase<void, ListThreadsResult> {
  private readonly threadRepository: ChatThreadRepository =
    new ChatThreadRepository();

  async executeAuth(): Promise<ListThreadsResult> {
    const threads = await this.threadRepository.findVisibleThreads({
      userId: this.user.id,
      familyId: this.user.family?.id ?? null,
    });

    return { threads: threads.map(toChatThreadDto) };
  }
}

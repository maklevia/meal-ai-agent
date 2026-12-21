import { ThreadUseCase } from "src/core/useCases/ThreadUseCase.base";
import { ChatMessageDto } from "@meal/contracts";
import { toChatMessageDto } from "src/modules/chat/serializers";
import { ChatMessageRepository } from "src/modules/chat/repositories/ChatMessage.repository";
import type { ThreadRef, ThreadHistoryQuery } from "@meal/contracts";

type GetThreadHistoryResult = {
  messages: ChatMessageDto[];
  nextCursor: number | null;
};

export class GetThreadHistoryUseCase extends ThreadUseCase<
  ThreadRef & ThreadHistoryQuery,
  GetThreadHistoryResult
> {
  private readonly messageRepository: ChatMessageRepository =
    new ChatMessageRepository();

  async executeThread(
    options: ThreadRef & ThreadHistoryQuery,
  ): Promise<GetThreadHistoryResult> {
    const { threadId, beforeId, limit } = options;

    const rows = await this.messageRepository.getThreadMessages({
      threadId,
      beforeId,
      limit: limit + 1,
    });

    const hasMore = rows.length > limit;
    const page = hasMore ? rows.slice(0, limit) : rows;
    const oldest = page[page.length - 1];

    return {
      messages: [...page].reverse().map(toChatMessageDto),
      nextCursor: hasMore && oldest ? oldest.id : null,
    };
  }
}

import type { ChatMessageDto, ChatThreadDto } from "@meal/contracts";
import type { ChatMessage } from "src/modules/chat/entities/ChatMessage.entity";
import type { ChatThread } from "src/modules/chat/entities/ChatThread.entity";

export function toChatMessageDto(message: ChatMessage): ChatMessageDto {
  return {
    id: message.id,
    role: message.role,
    content: message.content,
    clientMessageId: message.clientMessageId,
    senderName: message.sender?.name ?? null,
    createdAt: message.createdAt.toISOString(),
  };
}

export function toChatThreadDto(thread: ChatThread): ChatThreadDto {
  return {
    id: thread.id,
    title: thread.title,
    status: thread.status,
    createdAt: thread.createdAt.toISOString(),
    updatedAt: thread.updatedAt.toISOString(),
  };
}

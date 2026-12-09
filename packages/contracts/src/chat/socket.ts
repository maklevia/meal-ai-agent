import type { AgentGenerationSnapshot } from "src/agent/types";
import type { ChatMessageDto, ChatThreadDto } from "src/chat/types";
import type { SocketAck } from "src/shared";

export interface ClientToServerEvents {
  "health:ping": (
    ack: (response: SocketAck<{ pong: true; at: string }>) => void,
  ) => void;
  "thread:join": (
    payload: { threadId: number },
    ack: (
      response: SocketAck<{
        thread: ChatThreadDto;
        generation: AgentGenerationSnapshot | null;
      }>,
    ) => void,
  ) => void;
  "thread:leave": (
    payload: { threadId: number },
    ack: (response: SocketAck<null>) => void,
  ) => void;
  "message:send": (
    payload: { threadId: number; content: string; clientMessageId: string },
    ack: (
      response: SocketAck<{
        message: ChatMessageDto;
        clientMessageId: string;
        requestId: string | null;
        inserted: boolean;
      }>,
    ) => void,
  ) => void;
  "agent:cancel": (
    payload: { threadId: number },
    ack: (response: SocketAck<null>) => void,
  ) => void;
}

export interface ServerToClientEvents {
  "auth:session": (payload: { expiresAt: number | null }) => void;
  "message:created": (payload: { message: ChatMessageDto }) => void;
  "thread:notify": (payload: {
    threadId: number;
    messageId: number;
    preview: string;
    createdAt: string;
  }) => void;
  "agent:started": (payload: {
    threadId: number;
    requestId: string;
    messageId: number;
  }) => void;
  "agent:toolStart": (payload: {
    threadId: number;
    requestId: string;
    toolCallId: string;
    toolLabel: string;
  }) => void;
  "agent:delta": (payload: {
    threadId: number;
    requestId: string;
    delta: string;
  }) => void;
  "agent:completed": (payload: {
    threadId: number;
    requestId: string;
    message: ChatMessageDto;
  }) => void;
  "agent:interrupted": (payload: {
    threadId: number;
    requestId: string;
    reason: string;
    message: ChatMessageDto;
  }) => void;
  "agent:failed": (payload: {
    threadId: number;
    requestId: string;
    reason: string;
  }) => void;
}

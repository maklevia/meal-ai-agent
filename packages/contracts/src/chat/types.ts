import { ChatMessageRole, ChatThreadStatus } from "src/chat/constants";

export interface ChatMessageDto {
  id: number;
  role: ChatMessageRole;
  content: string;
  clientMessageId: string | null;
  senderName: string;
  createdAt: string;
}

export interface ChatThreadDto {
  id: number;
  title: string;
  status: ChatThreadStatus;
  createdAt: string;
  updatedAt: string;
}

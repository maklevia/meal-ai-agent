import { ThreadUseCase } from "src/core/useCases/ThreadUseCase.base";
import { ChatMessageDto } from "@meal/contracts";
import { AgentService } from "src/modules/agent/Agent.service";
import { toChatMessageDto } from "src/modules/chat/serializers";
import { getChatRealtimeNotifier } from "src/modules/chat/realtime/chatNotifier";
import {
  ChatRealtimeNotifier,
  toThreadRef,
} from "src/modules/chat/realtime/ChatRealtimeNotifier";
import { ChatMessageRepository } from "src/modules/chat/repositories/ChatMessage.repository";

type ReceiveUserMessageOptions = {
  threadId: number;
  content: string;
  clientMessageId: string;
};

type ReceiveUserMessageResult = {
  message: ChatMessageDto;
  clientMessageId: string;
  requestId: string | null;
  inserted: boolean;
};

export class ReceiveUserMessageUseCase extends ThreadUseCase<
  ReceiveUserMessageOptions,
  ReceiveUserMessageResult
> {
  private readonly notifier: ChatRealtimeNotifier = getChatRealtimeNotifier();
  private readonly messageRepository: ChatMessageRepository =
    new ChatMessageRepository();
  private readonly agentService: AgentService = new AgentService();
  async executeThread(
    options: ReceiveUserMessageOptions,
  ): Promise<ReceiveUserMessageResult> {
    const { content, clientMessageId } = options;
    const threadId = this.thread.id;

    const requestId = this.agentService.tryReserveAgent(threadId);

    try {
      const { message, inserted } =
      await this.messageRepository.insertUserMessageIfAbsent({
        threadId,
        content,
        clientMessageId,
        senderId: this.user.id,
      });
    const messageDto = toChatMessageDto(message);

    if (!inserted) {
      this.agentService.releaseAgent(requestId);
      return {
        message: messageDto,
        clientMessageId,
        requestId: null,
        inserted: false,
      };
    }

    const thread = toThreadRef(this.thread);
    await this.threadRepository.touchThread(threadId).catch((error) => console.error(`Failed to touch thread ${threadId}:`, error));

    try {
      this.notifier.notifyNewMessage({message: messageDto, thread})
    } catch (error) {                                                                                    
     console.error(`Failed to notify new message for thread ${threadId}:`, error);                      
   }                                                                                                    
      
    this.agentService.startAgentGeneration({
      user: this.user,
      messageId: message.id,
      requestId,
      threadId,
    });

    return {
      message: messageDto,
      clientMessageId,
      requestId,
      inserted: true,
    };
    } catch (error){
      this.agentService.releaseAgent(requestId);
      throw error;
    }
  }
}

import { CancelAgentReplyUseCase } from "src/modules/agent/useCases/CancelAgentReply.useCase";
import { threadIdPayloadSchema } from "src/modules/chat/validators";
import { defineSocketEvent } from "src/sockets/SocketBuilder";

export const agentCancelSocket = defineSocketEvent({
  event: "agent:cancel",
  auth: true,
  schema: threadIdPayloadSchema,
  useCase: () => new CancelAgentReplyUseCase(),
  map: (payload) => ({ threadId: payload.threadId }),
});

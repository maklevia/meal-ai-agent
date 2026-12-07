import { defineRoute } from "src/core/RouteBuilder";
import { HttpMethod } from "src/core/HttpMethod";
import { ListThreadsUseCase } from "src/modules/chat/useCases/ListThreads.useCase";

export const listThreadsRoute = defineRoute({
  method: HttpMethod.Get,
  path: "/threads",
  auth: true,
  useCase: () => new ListThreadsUseCase(),
});

import { HttpMethod } from "src/core/HttpMethod";
import { defineRoute } from "src/core/RouteBuilder";
import { GetMeUseCase } from "src/modules/auth/useCases/GetMe.useCase";

export const meRoute = defineRoute({
  method: HttpMethod.Get,
  path: "/me",
  auth: true,
  useCase: () => new GetMeUseCase(),
});

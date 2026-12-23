import { HttpMethod } from 'src/core/HttpMethod';
import { defineRoute } from 'src/core/RouteBuilder';
import { GetFamilyUseCase } from 'src/modules/family/useCases/GetFamily.useCase';

export const GetFamilyRoute = defineRoute({
  method: HttpMethod.Get,
  path: '/',
  auth: true,
  family: true,
  useCase: () => new GetFamilyUseCase(),
});

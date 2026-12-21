import { HttpMethod } from "src/core/HttpMethod";
import { defineRoute } from "src/core/RouteBuilder";
import { GetFinishedFamilyProductsUseCase } from "src/modules/product/useCases/GetFinishedFamilyProducts.useCase";

export const getFinishedProductsRoute = defineRoute({
    method: HttpMethod.Get,
    path: '/finished',
    auth: true,
    family: true,
    useCase: () => new GetFinishedFamilyProductsUseCase(),
})

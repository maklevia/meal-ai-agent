import { Router } from "express";
import { registerRoutes } from "src/core/RouteBuilder";
import { addProductsRoute } from "src/modules/product/routes/addProducts.route";
import { deleteProductRoute } from "src/modules/product/routes/deleteProduct.route";
import { editProductRoute } from "src/modules/product/routes/editProduct.route";
import { getFinishedProductsRoute } from "src/modules/product/routes/getFinishedProducts.route";
import { getProductsRoute } from "src/modules/product/routes/getProducts.route";
import { markProductFinishedRoute } from "src/modules/product/routes/markProductFinished.route";

const router = Router();

registerRoutes(router, [
  addProductsRoute,
  deleteProductRoute,
  editProductRoute,
  getFinishedProductsRoute,
  getProductsRoute,
  markProductFinishedRoute,
]);

export { router as productRouter };

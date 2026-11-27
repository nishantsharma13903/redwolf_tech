import { Router } from "express";
import validate from "../../../middlewares/validate.middleware.js";
import asyncHandler from "../../../utils/asyncHandler.js";
// import * as productController from "../controllers/product.js";
import * as productController from "../controllers/product.controller.js";
import { productSchema } from "../validation/product.validation.js";

const router = Router();

router.get("/", asyncHandler(productController.getProducts));
router.get("/:id", asyncHandler(productController.getProduct));
router.post("/", validate(productSchema), asyncHandler(productController.createProduct));
router.put("/:id", validate(productSchema), asyncHandler(productController.updateProduct));
router.delete("/:id", asyncHandler(productController.deleteProduct));

export default router;

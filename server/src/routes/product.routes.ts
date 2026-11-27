import { Router } from "express";
import { z } from "zod";

import prisma from "../config/database.js";
import validate from "../middlewares/validate.middleware.js";
import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";

const router = Router();

const productSchema = z.object({
  name: z.string().trim().min(1, "Product name is required").max(150),
  description: z.string().max(2000).optional(),
  price: z.number().finite().gt(0, "Price must be greater than 0").max(99_999_999.99)
    .refine((value) => Number(value.toFixed(2)) === value, "Price can have at most 2 decimal places"),
  quantity: z.number().int().gt(0, "Quantity must be greater than 0").max(2_147_483_647),
  category: z.string().trim().min(1, "Category is required")
    .regex(/^[A-Za-z]+(?: [A-Za-z]+)*$/, "Category can contain letters and spaces only")
    .max(100),
});

type ProductInput = z.infer<typeof productSchema>;

const formatProduct = (product: {
  id: number;
  name: string;
  description: string;
  price: { toNumber: () => number };
  quantity: number;
  category: string;
  createdAt: Date;
}) => ({
  id: product.id,
  name: product.name,
  description: product.description,
  price: product.price.toNumber(),
  quantity: product.quantity,
  category: product.category,
  createdAt: product.createdAt,
});

const getProductId = (value: string | string[]): number => {
  if (Array.isArray(value)) throw new AppError("Invalid product ID", 400);

  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid product ID", 400);
  }
  return id;
};

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const products = await prisma.product.findMany({
      orderBy: { id: "desc" },
    });
    res.json(products.map(formatProduct));
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const id = getProductId(req.params.id);
    const product = await prisma.product.findUnique({ where: { id } });

    if (!product) throw new AppError("Product not found", 404);
    res.json(formatProduct(product));
  })
);

router.post(
  "/",
  validate(productSchema),
  asyncHandler(async (req, res) => {
    const product = req.body as ProductInput;
    const createdProduct = await prisma.product.create({
      data: {
        name: product.name,
        description: product.description ?? "",
        price: product.price,
        quantity: product.quantity,
        category: product.category ?? "",
      },
    });

    res.status(201).json(formatProduct(createdProduct));
  })
);

router.put(
  "/:id",
  validate(productSchema),
  asyncHandler(async (req, res) => {
    const id = getProductId(req.params.id);
    const product = req.body as ProductInput;
    const exists = await prisma.product.findUnique({ where: { id } });

    if (!exists) throw new AppError("Product not found", 404);

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        name: product.name,
        description: product.description ?? "",
        price: product.price,
        quantity: product.quantity,
        category: product.category ?? "",
      },
    });

    res.json(formatProduct(updatedProduct));
  })
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const id = getProductId(req.params.id);
    const result = await prisma.product.deleteMany({ where: { id } });

    if (result.count === 0) throw new AppError("Product not found", 404);
    res.status(204).send();
  })
);

export default router;

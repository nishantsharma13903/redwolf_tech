import { z } from "zod";

export const productSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Product name is required"),

  description: z
    .string()
    .optional(),

  price: z
    .number({
      error: "Price is required",
    })
    .min(0, "Price cannot be negative"),

  quantity: z
    .number({
      error: "Quantity is required",
    })
    .int("Quantity must be a whole number")
    .min(0, "Quantity cannot be negative"),

  category: z
    .string()
    .optional(),
});

export type ProductFormValues = z.infer<typeof productSchema>;
import { z } from "zod";

export const productSchema = z.object({
  name: z.string()
    .trim()
    .min(1, "Product name is required")
    .max(150, "Product name must be 150 characters or fewer"),

  description: z.string()
    .max(2000, "Description must be 2,000 characters or fewer")
    .optional(),

  price: z.number({
      error: "Price is required",
    })
    .gt(0, "Price must be greater than 0")
    .max(99_999_999.99, "Price is too large")
    .refine((value) => Number.isFinite(value), "Enter a valid price")
    .refine((value) => Number(value.toFixed(2)) === value, "Price can have at most 2 decimal places"),

  quantity: z.number({
      error: "Quantity is required",
    })
    .int("Quantity must be a whole number")
    .gt(0, "Quantity must be greater than 0")
    .max(2_147_483_647, "Quantity is too large"),

  category: z.string()
    .trim()
    .min(1, "Category is required")
    .regex(/^[A-Za-z]+(?:[ &-]*[A-Za-z]+)*$/, "Category can contain letters, spaces, ampersands, and hyphens only")
    .max(100, "Category must be 100 characters or fewer"),
});

export type ProductFormValues = z.infer<typeof productSchema>;

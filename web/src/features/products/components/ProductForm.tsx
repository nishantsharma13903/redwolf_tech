import { useState, type FormEvent } from "react";
import { productSchema, type ProductFormValues } from "../schemas/productSchema";

interface ProductFormProps {
  initialValues: ProductFormValues;
  isEditing: boolean;
  loading: boolean;
  onSubmit: (data: ProductFormValues) => void;
}

function ProductForm({
  initialValues,
  isEditing,
  loading,
  onSubmit,
}: ProductFormProps) {
  const [errors, setErrors] = useState<Partial<Record<keyof ProductFormValues, string>>>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const price = String(formData.get("price") ?? "");
    const quantity = String(formData.get("quantity") ?? "");

    const result = productSchema.safeParse({
      name: String(formData.get("name") ?? ""),
      description: String(formData.get("description") ?? ""),
      price: price === "" ? Number.NaN : Number(price),
      quantity: quantity === "" ? Number.NaN : Number(quantity),
      category: String(formData.get("category") ?? ""),
    });

    if (!result.success) {
      const nextErrors: Partial<Record<keyof ProductFormValues, string>> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ProductFormValues | undefined;
        if (field && !nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSubmit(result.data);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">
          Product Name *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          aria-invalid={Boolean(errors.name)}
          defaultValue={initialValues.name}
          placeholder="Enter product name"
          className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
        />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="description" className="mb-1 block text-sm font-medium">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          defaultValue={initialValues.description}
          placeholder="Enter product description"
          rows={4}
          className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="price" className="mb-1 block text-sm font-medium">
            Price *
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            required
            aria-invalid={Boolean(errors.price)}
            defaultValue={initialValues.price}
            className="w-full rounded-lg border border-gray-300 p-3"
          />
          {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price}</p>}
        </div>

        <div>
          <label htmlFor="quantity" className="mb-1 block text-sm font-medium">
            Quantity *
          </label>
          <input
            id="quantity"
            name="quantity"
            type="number"
            min="0"
            step="1"
            required
            aria-invalid={Boolean(errors.quantity)}
            defaultValue={initialValues.quantity}
            className="w-full rounded-lg border border-gray-300 p-3"
          />
          {errors.quantity && <p className="mt-1 text-sm text-red-600">{errors.quantity}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="category" className="mb-1 block text-sm font-medium">
          Category
        </label>
        <input
          id="category"
          name="category"
          defaultValue={initialValues.category}
          placeholder="Enter category"
          className="w-full rounded-lg border border-gray-300 p-3"
        />
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="rounded-lg border px-5 py-2.5"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Saving..." : isEditing ? "Update Product" : "Create Product"}
        </button>
      </div>
    </form>
  );
}

export default ProductForm;

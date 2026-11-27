// import { useState} from "react";
import { useState, type FormEvent } from "react";
import { productSchema, type ProductFormValues } from "../schemas/productSchema";

interface ProductFormProps {
  initialValues: ProductFormValues;
  isEditing: boolean;
  loading: boolean;
  // lazy: boolean;
  onSubmit: (data: ProductFormValues) => void;
}

function ProductForm({
  initialValues,
  isEditing,
  loading,
  // lazy,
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
        <label htmlFor="name" className="field-label">
          Product Name *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={150}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          defaultValue={initialValues.name}
          placeholder="Enter product name"
          className="form-input"
        />
        {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
        <p className="field-hint">Up to 150 characters.</p>
      </div>

      <div>
        <label htmlFor="description" className="field-label">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          defaultValue={initialValues.description}
          placeholder="Enter product description"
          rows={4}
          maxLength={2000}
          className="form-textarea"
          aria-invalid={Boolean(errors.description)}
        />
        {/* Bottom Error line */}
        {errors.description && <p className="field-error">{errors.description}</p>}
        <p className="field-hint">Up to 2,000 characters.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="price" className="field-label">
            Price *
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min="0.01"
            max="99999999.99"
            step="0.01"
            required
            aria-invalid={Boolean(errors.price)}
            aria-describedby={errors.price ? "price-error" : undefined}
            defaultValue={initialValues.price || ""}
            onBlur={(event) => {
              if (event.currentTarget.value) {
                event.currentTarget.value = String(Number(event.currentTarget.value));
              }
            }}
            className="form-input"
          />
          {errors.price && <p id="price-error" className="field-error">{errors.price}</p>}
        </div>

        <div>
          <label htmlFor="quantity" className="field-label">
            Quantity *
          </label>
          <input
            id="quantity"
            name="quantity"
            type="number"
            min="1"
            max="2147483647"
            step="1"
            required
            aria-invalid={Boolean(errors.quantity)}
            aria-describedby={errors.quantity ? "quantity-error" : undefined}
            defaultValue={initialValues.quantity || ""}
            onBlur={(event) => {
              if (event.currentTarget.value) {
                event.currentTarget.value = String(Number(event.currentTarget.value));
              }
            }}
            className="form-input"
          />
          {errors.quantity && <p id="quantity-error" className="field-error">{errors.quantity}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="category" className="field-label">
          Category *
        </label>
        <input
          id="category"
          name="category"
          type="text"
          required
          minLength={1}
          maxLength={100}
          pattern="[A-Za-z]+([ &-]*[A-Za-z]+)*"
          defaultValue={initialValues.category}
          placeholder="e.g. Home Appliances"
          className="form-input"
          aria-invalid={Boolean(errors.category)}
        />
        {errors.category && <p className="field-error">{errors.category}</p>}
        <p className="field-hint">Use letters, spaces, &amp; or hyphens (up to 100 characters).</p>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="secondary-button"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="primary-button disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Saving..." : isEditing ? "Update Product" : "Create Product"}
        </button>
      </div>
    </form>
  );
}

export default ProductForm;

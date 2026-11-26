
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

import ProductForm from "../components/ProductForm";
import productService from "../services/product.services";
import type { ProductFormValues } from "../schemas/productSchema";

const initialValues: ProductFormValues = {
  name: "",
  description: "",
  price: 0,
  quantity: 0,
  category: "",
};

function ProductFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditing = Boolean(id);

  const [values, setValues] = useState(initialValues);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const product = await productService.getProductById(Number(id));

        setValues({
          name: product.name,
          description: product.description ?? "",
          price: product.price,
          quantity: product.quantity,
          category: product.category ?? "",
        });
      } catch {
        setError("Unable to fetch product.");
      } finally {
        setFetching(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleSubmit = async (data: ProductFormValues) => {
    try {
      setLoading(true);

      if (id) {
        await productService.updateProduct(Number(id), data);
        toast.success("Product updated successfully!");
      } else {
        await productService.createProduct(data);
        toast.success("Product created successfully!");
      }

      navigate("/products");
    } catch {
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <p>Loading product...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">

      <div>
        <h1 className="text-2xl font-bold">
          {isEditing ? "Edit Product" : "Add Product"}
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          {isEditing
            ? "Update product information."
            : "Enter details to create a new product."}
        </p>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <ProductForm
          initialValues={values}
          isEditing={isEditing}
          loading={loading}
          onSubmit={handleSubmit}
        />
      </div>

    </div>
  );
}

export default ProductFormPage;

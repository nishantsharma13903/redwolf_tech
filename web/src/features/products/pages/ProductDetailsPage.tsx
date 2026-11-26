
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Pencil } from "lucide-react";

import productService from "../services/product.services";
import type { Product } from "../types/product.types";

function ProductDetailsPage() {
  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const invalidId = !id || !/^\d+$/.test(id);

  useEffect(() => {
    if (!id || !/^\d+$/.test(id)) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await productService.getProductById(Number(id));

        setProduct(data);
      } catch {
        setError("Unable to fetch product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="py-20 text-center text-gray-500">
        Loading product details...
      </div>
    );
  }

  if (invalidId || error || !product) {
    return (
      <div className="py-20 text-center">
        <p className="text-red-600">
          {invalidId ? "Invalid product ID." : error || "Product not found."}
        </p>

        <Link
          to="/products"
          className="mt-4 inline-block text-blue-600 hover:underline"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">

      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600"
      >
        <ArrowLeft size={18} />
        Back to Products
      </Link>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Product Details
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View complete product information.
          </p>
        </div>

        <Link
          to={`/products/${product.id}/edit`}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          <Pencil size={16} />
          Edit Product
        </Link>
      </div>

      <div className="rounded-xl border bg-white p-6">

        <div className="border-b pb-5">
          <p className="text-sm text-gray-500">
            Product ID: {product.id}
          </p>

          <h2 className="mt-2 text-xl font-semibold">
            {product.name}
          </h2>

          <p className="mt-2 text-gray-500">
            {product.description || "No description available."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 py-6 sm:grid-cols-2">

          <div>
            <p className="text-sm text-gray-500">Price</p>
            <p className="mt-1 text-lg font-semibold">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Quantity</p>
            <p className="mt-1 text-lg font-semibold">
              {product.quantity}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Category</p>
            <p className="mt-1 font-medium">
              {product.category || "-"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Created Date</p>
            <p className="mt-1 font-medium">
              {new Date(product.createdAt).toLocaleDateString("en-IN")}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default ProductDetailsPage;

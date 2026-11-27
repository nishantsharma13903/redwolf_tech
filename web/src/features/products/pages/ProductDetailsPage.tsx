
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

  if (loading && !invalidId) {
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
          className="back-link mt-4 inline-block"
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
        className="back-link inline-flex items-center gap-2 text-sm"
      >
        <ArrowLeft size={18} />
        Back to Products
      </Link>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">
            Product Details
          </h1>

          <p className="page-subtitle">
            View complete product information.
          </p>
        </div>

        <Link
          to={`/products/${product.id}/edit`}
          className="primary-button"
        >
          <Pencil size={16} />
          Edit Product
        </Link>
      </div>

      <div className="panel p-6 sm:p-8">

        <div className="border-b pb-5">
          <p className="detail-label">
            Product ID: {product.id}
          </p>

          <h2 className="mt-2 break-words text-2xl font-semibold tracking-tight text-[#332d28]">
            {product.name}
          </h2>

          <p className="description-block mt-3">
            {product.description || "No description available."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 py-6 sm:grid-cols-2">

          <div>
            <p className="detail-label">Price</p>
            <p className="detail-value">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
          </div>

          <div>
            <p className="detail-label">Quantity</p>
            <p className="detail-value">
              {product.quantity}
            </p>
          </div>

          <div>
            <p className="detail-label">Category</p>
            <p className="detail-value">
              {product.category || "-"}
            </p>
          </div>

          <div>
            <p className="detail-label">Created Date</p>
            <p className="detail-value">
              {new Date(product.createdAt).toLocaleDateString("en-IN")}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default ProductDetailsPage;


import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

import ProductSearch from "../components/ProductSearch";
import ProductTable from "../components/ProductTable";
import productService from "../services/product.services";
import ConfirmDialog from "../../../components/common/ConfirmDialog";

import type { Product } from "../types/product.types";

function ProductListPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
const [deleting, setDeleting] = useState(false);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await productService.getProducts();
        setProducts(data);
      } catch {
        setError("Failed to fetch products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
    );
  }, [products, searchTerm]);

  // Delete product
  const handleDelete = async () => {
  if (selectedProductId === null) return;

  try {
    setDeleting(true);

    await productService.deleteProduct(selectedProductId);

    setProducts((previousProducts) =>
      previousProducts.filter(
        (product) => product.id !== selectedProductId
      )
    );

    setSelectedProductId(null);
  } catch {
    window.alert("Failed to delete product.");
  } finally {
    setDeleting(false);
  }
};

  if (loading) {
    return (
      <div className="py-20 text-center text-gray-500">
        Loading products...
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Products
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your products here.
          </p>
        </div>

        <Link
          to="/products/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Product
        </Link>

      </div>

      {/* Product Count */}
      <div className="rounded-lg border bg-white p-4">
        <p className="text-sm text-gray-500">Total Products</p>

        <h2 className="mt-1 text-2xl font-bold">
          {products.length}
        </h2>
      </div>

      {/* Search */}
      <ProductSearch
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      {/* Product Table */}
     <ProductTable
  products={filteredProducts}
  onDelete={(id) => setSelectedProductId(id)}
/>

<ConfirmDialog
  isOpen={selectedProductId !== null}
  title="Delete Product"
  message="Are you sure you want to delete this product? This action cannot be undone."
  loading={deleting}
  onConfirm={handleDelete}
  onCancel={() => setSelectedProductId(null)}
/>

    </div>
  );
}

export default ProductListPage;

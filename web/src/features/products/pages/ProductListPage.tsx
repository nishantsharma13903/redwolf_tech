
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { toast } from "sonner";

import ProductSearch from "../components/ProductSearch";
import ProductTable from "../components/ProductTable";
import productService from "../services/product.services";
import ConfirmDialog from "../../../components/common/ConfirmDialog";

import type { Product } from "../types/product.types";

function ProductListPage() {
  const pageSize = 10;
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [page, setPage] = useState(1);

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

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(normalizedSearch),
  );

  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageProducts = filteredProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const rangeStart = filteredProducts.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const rangeEnd = Math.min(currentPage * pageSize, filteredProducts.length);

  const handleDelete = async () => {
    if (selectedProductId === null) return;

    try {
      setDeleting(true);
      await productService.deleteProduct(selectedProductId);

      setProducts((previousProducts) =>
        previousProducts.filter((product) => product.id !== selectedProductId),
      );

      setSelectedProductId(null);
    } catch {
      toast.error("Unable to delete product. Please try again.");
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

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h1 className="page-title">
            Products
          </h1>

          <p className="page-subtitle">
            Manage your products here.
          </p>
        </div>

        <Link
          to="/products/new"
          className="primary-button"
        >
          <Plus size={18} />
          Add Product
        </Link>

      </div>

      <div className="panel stat-card">
        <p className="stat-label">Total Products</p>

        <h2 className="stat-value">
          {products.length}
        </h2>
      </div>

      <ProductSearch
        searchTerm={searchTerm}
        onSearchChange={(value) => {
          setSearchTerm(value);
          setPage(1);
        }}
      />

      <div>
        <ProductTable products={pageProducts} onDelete={(id) => setSelectedProductId(id)} />
        {filteredProducts.length > 0 && (
          <div className="panel pagination-bar">
            <span>Showing {rangeStart}–{rangeEnd} of {filteredProducts.length} products</span>
            <div className="pagination-controls" aria-label="Product list pages">
              <button type="button" className="pagination-button" aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}><ChevronLeft size={16} /></button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
                <button key={pageNumber} type="button" aria-current={pageNumber === currentPage ? "page" : undefined} className={`pagination-button${pageNumber === currentPage ? " active" : ""}`} onClick={() => setPage(pageNumber)}>{pageNumber}</button>
              ))}
              <button type="button" className="pagination-button" aria-label="Next page" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}><ChevronRight size={16} /></button>
            </div>
          </div>
        )}
      </div>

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


import ProductRow from "./ProductRow";
import type { Product } from "../types/product.types";

interface ProductTableProps {
  products: Product[];
  onDelete: (id: number) => void;
}

function ProductTable({ products, onDelete }: ProductTableProps) {
  if (products.length === 0) {
    return (
      <div className="panel p-10 text-center">
        <p className="text-[#81776e]">No products found.</p>
      </div>
    );
  }

  return (
    <div className="panel table-shell">
      <div className="table-scroll">
        {/* table for PRODUCTS */}
      <table className="product-table">
        <colgroup>
          <col className="product-col" /><col className="price-col" /><col className="quantity-col" />
          <col className="category-col" /><col className="date-col" /><col className="actions-col" />
        </colgroup>

        <thead>
          <tr>
            <th className="px-6 py-4">Product</th>
            <th className="px-6 py-4">Price</th>
            <th className="px-6 py-4">Quantity</th>
            <th className="px-6 py-4">Category</th>
            <th className="px-6 py-4">Created Date</th>
            <th className="px-4 py-4 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              onDelete={onDelete}
            />
          ))}
        </tbody>

      </table>
      </div>
    </div>
  );
}

export default ProductTable;

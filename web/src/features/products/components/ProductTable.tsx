
import ProductRow from "./ProductRow";
import type { Product } from "../types/product.types";

interface ProductTableProps {
  products: Product[];
  onDelete: (id: number) => void;
}

function ProductTable({ products, onDelete }: ProductTableProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-lg border bg-white p-10 text-center">
        <p className="text-gray-500">No products found.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border bg-white">
      <table className="w-full text-left text-sm">

        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="px-6 py-4">Product</th>
            <th className="px-6 py-4">Price</th>
            <th className="px-6 py-4">Quantity</th>
            <th className="px-6 py-4">Category</th>
            <th className="px-6 py-4">Created Date</th>
            <th className="px-6 py-4">Actions</th>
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
  );
}

export default ProductTable;

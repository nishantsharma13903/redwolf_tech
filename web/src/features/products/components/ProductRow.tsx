
import { Link } from "react-router-dom";
import { Eye, Pencil, Trash2 } from "lucide-react";

import type { Product } from "../types/product.types";

interface ProductRowProps {
  product: Product;
  onDelete: (id: number) => void;
}

function ProductRow({ product, onDelete }: ProductRowProps) {
  return (
    <tr className="border-b hover:bg-gray-50">

      <td className="px-6 py-4">
        <p className="font-medium text-gray-900">
          {product.name}
        </p>
        <p className="text-sm text-gray-500">
          {product.description || "No description"}
        </p>
      </td>

      <td className="px-6 py-4">
        ?{product.price.toLocaleString("en-IN")}
      </td>

      <td className="px-6 py-4">
        {product.quantity}
      </td>

      <td className="px-6 py-4">
        {product.category || "-"}
      </td>

      <td className="px-6 py-4 text-sm">
        {new Date(product.createdAt).toLocaleDateString("en-IN")}
      </td>

      <td className="px-6 py-4">
        <div className="flex items-center gap-3">

          <Link to={`/products/${product.id}`} title="View">
            <Eye size={18} className="text-gray-600 hover:text-blue-600" />
          </Link>

          <Link to={`/products/${product.id}/edit`} title="Edit">
            <Pencil size={18} className="text-gray-600 hover:text-blue-600" />
          </Link>

          <button
            type="button"
            onClick={() => onDelete(product.id)}
            title="Delete"
          >
            <Trash2 size={18} className="text-red-500 hover:text-red-700" />
          </button>

        </div>
      </td>

    </tr>
  );
}

export default ProductRow;

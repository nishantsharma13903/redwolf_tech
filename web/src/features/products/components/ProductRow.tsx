
import { Link } from "react-router-dom";
import { Eye, Pencil, Trash2 } from "lucide-react";

import type { Product } from "../types/product.types";

interface ProductRowProps {
  product: Product;
  onDelete: (id: number) => void;
}

function ProductRow({ product, onDelete }: ProductRowProps) {
  return (
    <tr>

      <td className="px-6 py-4">
        <p className="product-name" title={product.name}>
          {product.name}
        </p>
        <p className="product-description" title={product.description || undefined}>
          {product.description || "No description"}
        </p>
      </td>

      <td className="px-6 py-4">
        ₹{product.price.toLocaleString("en-IN")}
      </td>

      <td className="px-6 py-4">
        {product.quantity}
      </td>

      <td className="px-6 py-4">
        {product.category ? <span className="category-chip">{product.category}</span> : "—"}
      </td>

      <td className="px-6 py-4 text-sm">
        {new Date(product.createdAt).toLocaleDateString("en-IN")}
      </td>

      <td className="px-4 py-3 text-right">
        <div className="flex items-center justify-end gap-2">

          <Link to={`/products/${product.id}`} title="View product" aria-label={`View ${product.name}`} className="icon-button">
            <Eye size={17} strokeWidth={1.5} fill="none" />
          </Link>

          <Link to={`/products/${product.id}/edit`} title="Edit product" aria-label={`Edit ${product.name}`} className="icon-button">
            <Pencil size={17} strokeWidth={1.5} fill="none" />
          </Link>

          <button
            type="button"
            onClick={() => onDelete(product.id)}
            title="Delete product"
            aria-label={`Delete ${product.name}`}
            className="icon-button danger"
          >
            <Trash2 size={17} strokeWidth={1.5} fill="none" />
          </button>

        </div>
      </td>

    </tr>
  );
}

export default ProductRow;

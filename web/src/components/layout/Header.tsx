
import { Link, NavLink } from "react-router-dom";
import { Package } from "lucide-react";

function Header() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <Link to="/products" className="flex items-center gap-2">
          <Package className="text-blue-600" size={24} />
          <span className="text-xl font-bold">ProductHub</span>
        </Link>

        <NavLink
          to="/products"
          className="font-medium text-gray-600 hover:text-blue-600"
        >
          Products
        </NavLink>

      </div>
    </header>
  );
}

export default Header;

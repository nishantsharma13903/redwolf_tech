
import { Link } from "react-router-dom";
import { Package } from "lucide-react";

function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">

        <Link to="/products" className="brand">
          <span className="brand-mark"><Package size={17} strokeWidth={2} /></span>
          <span>Product Management</span>
        </Link>

      </div>
    </header>
  );
}

export default Header;

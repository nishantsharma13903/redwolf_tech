
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";

import MainLayout from "../components/layout/MainLayout";
// import ProductListPage from "../features/products/pages/ProductListPage.tsx";
import ProductListPage from "../features/products/pages/ProductListPage";
import ProductFormPage from "../features/products/pages/ProductFormPage";
import ProductDetailsPage from "../features/products/pages/ProductDetailsPage";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={<Navigate to="/products" replace />}
          />

          <Route path="/products" element={<ProductListPage />} />

          <Route path="/products/new" element={<ProductFormPage />} />

          <Route path="/products/:id" element={<ProductDetailsPage />} />

          <Route path="/products/:id/edit" element={<ProductFormPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;

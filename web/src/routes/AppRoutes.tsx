
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";

import ProductListPage from "../features/products/pages/ProductListPage";
import ProductFormPage from "../features/products/pages/ProductFormPage";
import ProductDetailsPage from "../features/products/pages/ProductDetailsPage";

function AppRoutes() {
  return (
    <BrowserRouter>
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

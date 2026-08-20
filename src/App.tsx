import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ContainerProvider } from "./context/ContainerContext";
import { AuthGuard } from "./components/AuthGuard";
import { MainLayout } from "./layouts/MainLayout";

// Pages
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { Dashboard } from "./pages/Dashboard";
import { ContainersPage } from "./pages/ContainersPage";
import { ContainerDetailsPage } from "./pages/ContainerDetailsPage";
import { DigitalYardPage } from "./pages/DigitalYardPage";
import { AddContainerPage } from "./pages/AddContainerPage";
import { ActivityPage } from "./pages/ActivityPage";

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <ContainerProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Protected Routes inside Main Dashboard Layout */}
            <Route
              path="/"
              element={
                <AuthGuard>
                  <MainLayout />
                </AuthGuard>
              }
            >
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="containers" element={<ContainersPage />} />
              <Route path="containers/:id" element={<ContainerDetailsPage />} />
              <Route path="digital-yard" element={<DigitalYardPage />} />
              <Route path="add-container" element={<AddContainerPage />} />
              <Route path="activity" element={<ActivityPage />} />
            </Route>

            {/* Fallback Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ContainerProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;

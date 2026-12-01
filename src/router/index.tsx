import { Routes, Route, Navigate } from "react-router-dom";
import OverviewPage from "../pages/Overview";
import ModelConfigPage from "../pages/ModelConfig";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/overview" replace />} />
      <Route path="/overview" element={<OverviewPage />} />
      <Route path="/model" element={<ModelConfigPage />} />
      <Route path="*" element={<Navigate to="/overview" replace />} />
    </Routes>
  );
}

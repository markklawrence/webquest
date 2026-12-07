import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import AdventurePage from "./pages/AdventurePage";
import KingdomPage from "./pages/KingdomPage";
import LessonPage from "./pages/LessonPage";
import AuthModal from "./components/AuthModal";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <AuthModal />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/adventure" element={<AdventurePage />} />
        <Route path="/kingdom" element={<Navigate to="/adventure" replace />} />
        <Route path="/kingdom/:id" element={<KingdomPage />} />
        <Route path="/lesson/:kingdom/:lesson" element={<LessonPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
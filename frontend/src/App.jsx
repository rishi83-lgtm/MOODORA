import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import Auth from "./pages/Auth.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import MoodExperience from "./pages/MoodExperience.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import Loader from "./components/Loader.jsx";
import { MoodProvider } from "./context/MoodContext.jsx";
import { useAuth } from "./hooks/useAuth.js";

function ProtectedMoodArea() {
  return (
    <ProtectedRoute>
      <MoodProvider><Outlet /></MoodProvider>
    </ProtectedRoute>
  );
}

function App() {
  const { user, loading } = useAuth();

  if (loading) return <Loader label="Opening your sanctuary..." fullScreen />;

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <Auth />} />
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Auth />} />
      <Route element={<ProtectedMoodArea />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/experience/" element={<MoodExperience />} />
      </Route>
      <Route path="*" element={<Navigate to={user ? "/dashboard" : "/"} replace />} />
    </Routes>
  );
}

export default App;

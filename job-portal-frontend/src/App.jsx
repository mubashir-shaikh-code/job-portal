import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Jobs from "./Components/Jobs";
import Home from "./Components/Home";
import Login from "./Components/Login";
import AdminPanel from "./Components/AdminPanel";

function AppContent() {
  const location = useLocation();

  const hideNavbar = location.pathname.startsWith("/admin");

  //Get logged-in user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Admin Route */}
        <Route
          path="/admin"
          element={
            user?.role === "admin" ? <AdminPanel /> : <Navigate to="/login" />
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

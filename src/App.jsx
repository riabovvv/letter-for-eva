import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./components/Stationery";
import Welcome from "./pages/Welcome";
import Activities from "./pages/Activities";
import Restaurants from "./pages/Restaurants";
import Confirmation from "./pages/Confirmation";
import Success from "./pages/Success";

export default function App() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector("main")?.focus({ preventScroll: true });
  }, [location.key]);
  return (
    <div className="site">
      <Header />
      <main key={location.key} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/restaurants" element={<Restaurants />} />
          <Route path="/confirm/:id" element={<Confirmation />} />
          <Route path="/success" element={<Success />} />
          <Route
            path="*"
            element={<Navigate to="/" replace state={{ open: true }} />}
          />
        </Routes>
      </main>
      <footer>Саша ♡ Ева</footer>
    </div>
  );
}

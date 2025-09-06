import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AuthPage from "../Authpage"; // Import the login/signup component
import HomePage from "./HomePage"; // Example home page

function App() {
  return (
    <Router>
      <nav className="bg-gray-800 text-white p-4 flex justify-between">
        <h1 className="text-xl font-bold">Desert =&gt; Delivery.Lv</h1>
        <Link to="/auth" className="hover:underline">
          Login / Sign Up
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
    </Router>
  );
}

export default App;

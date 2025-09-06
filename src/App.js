import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import AgreementForm from './container/AgreementForm/AgreementForm';
import CenteredImage from "./components/CenteredImage/CenteredImage";
import { Header, AboutUs, AnyList, SpecialMenu, ServicesFee, FindUs, Footer } from "./container";
import { Navbar, AuthPage } from "./components";
// import ProtectedRoute from "./components/ProtectedRoute"; // if needed
import "./App.scss";
import './assets/styles/main.scss';

import ProfileSetup from './container/ProfileSetup/ProfileSetup';

// ✅ Import the Delivery Calculator component
import DeliveryCalculator from './components/Calculator/DeliveryCalculator';

const App = () => (
  <Router>
    <Navbar />
    <Routes>
      {/* Home Page */}
      <Route
        path="/"
        element={
          <>
            <Header />
            <AboutUs />
            <AnyList />
            <SpecialMenu />
            <ServicesFee />
            <FindUs />
            <Footer />
          </>
        }
      />

      {/* Auth Page */}
      <Route path="/auth" element={<AuthPage />} />

      {/* Agreement Form */}
      <Route path="/agreement" element={<AgreementForm />} />

      {/* Profile Setup */}
      <Route path="/profile-setup" element={<ProfileSetup />} />

      {/* ✅ Delivery Fee Calculator */}
      <Route path="/calculator" element={<DeliveryCalculator />} />
    </Routes>
  </Router>
);

export default App;

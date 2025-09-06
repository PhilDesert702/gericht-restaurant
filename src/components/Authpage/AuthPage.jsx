import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import "./AuthPage.scss";

const AuthPage = () => {
  const navigate = useNavigate();
  const {
    loginWithRedirect,
    logout,
    isAuthenticated,
    user,
    isLoading,
  } = useAuth0();

  const didRedirect = useRef(false); // prevent double redirect

  // Disable background scroll when modal is open
  useEffect(() => {
    document.body.classList.add("no-scroll");
    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, []);

  // Redirect to profile setup if not completed (localStorage check)
  useEffect(() => {
    if (!isLoading && isAuthenticated && !didRedirect.current) {
      const alreadyCompleted = localStorage.getItem("profileCompleted");

      if (!alreadyCompleted) {
        didRedirect.current = true;
        navigate("/profile-setup");
      } else {
        didRedirect.current = true;
        navigate("/");
      }
    }
  }, [isLoading, isAuthenticated, navigate]);

  return (
    <>
      <div className="auth-backdrop" onClick={() => navigate("/")}></div>

      <div className="auth-modal">
        <h2>{isAuthenticated ? "Welcome" : "Login / Register"}</h2>

        {isLoading ? (
          <p>Loading...</p>
        ) : isAuthenticated ? (
          <>
            <p>
              You're logged in as: <strong>{user?.email}</strong>
            </p>
            <button onClick={() => logout({ returnTo: window.location.origin })}>
              Logout
            </button>
          </>
        ) : (
          <>
            <button onClick={() => loginWithRedirect()}>
              <span role="img" aria-label="user">👤</span>&nbsp;Login / Register
            </button>
          </>
        )}

        <button className="back-home-btn" onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    </>
  );
};

export default AuthPage;

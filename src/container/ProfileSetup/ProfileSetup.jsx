import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import "./ProfileSetup.scss";

const ProfileSetup = () => {
  const { user } = useAuth0();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    referral: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("https://formspree.io/f/xrbeknza", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user.email,
          name: form.name,
          referral: form.referral,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      localStorage.setItem("profileCompleted", "true");
      navigate("/");
    } catch (err) {
      setError("Failed to submit. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="profile-setup-container">
      <h2>Complete Your Registration</h2>

      <form onSubmit={handleSubmit} className="profile-form">
        <label>
          Email (read-only)
          <input type="email" value={user.email} readOnly />
        </label>

        <label>
          Name
          <input
            type="text"
            name="name"
            placeholder="Your full name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          How did you find us?
          <select
            name="referral"
            value={form.referral}
            onChange={handleChange}
            required
          >
            <option value="">Select an option</option>
            <option value="Google">Google</option>
            <option value="Friend">Friend</option>
            <option value="Social Media">Social Media</option>
            <option value="Other">Other</option>
          </select>
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default ProfileSetup;

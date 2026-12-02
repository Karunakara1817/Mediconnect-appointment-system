
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  BellRing,
  CalendarCheck2,
  Eye,
  EyeOff,
  HeartPulse,
  Lock,
  Mail,
  ShieldCheck,
  Stethoscope,
  User,
} from "lucide-react";

import axiosClient from "../api/axiosClient";
import { useAuth } from "../context/AuthContext";

const PORTAL_THEMES = {
  PATIENT: {
    label: "Patient",
    headline: "Care that connects patients & doctors seamlessly.",
    subtitle:
      "Book verified specialists in real time, track live consultation slots, and receive instant appointment alerts.",
    badge: "Patient Portal Ready",
    icon: User,
  },
  DOCTOR: {
    label: "Doctor",
    headline: "Manage consultations & weekly schedules effortlessly.",
    subtitle:
      "Publish live availability slots, review incoming patient bookings, and confirm appointments in one click.",
    badge: "Verified Specialist Access",
    icon: Stethoscope,
  },
  ADMIN: {
    label: "Admin",
    headline: "Full oversight across doctors, patients & bookings.",
    subtitle:
      "Approve newly registered doctors, monitor real-time platform KPIs, and control user access securely.",
    badge: "Control Center Security",
    icon: ShieldCheck,
  },
};

function extractErrorMessage(err) {
  const data = err.response?.data;

  if (!data) {
    return "Unable to reach MediConnect server. Make sure Spring Boot is running on port 8080.";
  }

  if (data.errors && typeof data.errors === "object") {
    return Object.values(data.errors).join(" • ");
  }

  return data.message || data.error || "Invalid email or password.";
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { loginSession } = useAuth();

  const [portalTheme, setPortalTheme] = useState("PATIENT");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const activePortal = PORTAL_THEMES[portalTheme];

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axiosClient.post("/api/auth/login", {
        email: formData.email.trim(),
        password: formData.password,
      });

      const authData = response.data;
      loginSession(authData);

      if (authData.role === "ADMIN") {
        navigate("/admin/dashboard", { replace: true });
      } else if (authData.role === "DOCTOR") {
        navigate("/doctor/dashboard", { replace: true });
      } else {
        navigate("/patient/dashboard", { replace: true });
      }
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const ActiveIcon = activePortal.icon;

  return (
    <div className="mc-login-page">

      <style>{`
        .mc-login-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #f0f9ff 0%, #f8fbff 50%, #ecfdf9 100%);
          color: #15345b;
          font-family: Inter, system-ui, -apple-system, sans-serif;
          overflow-x: hidden;
        }

        .mc-login-page * {
          box-sizing: border-box;
        }

        .mc-navbar {
          height: 76px;
          background: rgba(255,255,255,0.94);
          border-bottom: 1px solid #e5edf5;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 7%;
        }

        .mc-brand {
          display: flex;
          align-items: center;
          gap: 11px;
          font-size: 23px;
          font-weight: 800;
          color: #12345b;
          letter-spacing: -0.7px;
        }

        .mc-brand-icon {
          width: 43px;
          height: 43px;
          border-radius: 13px;
          background: #e0f7f4;
          color: #079d94;
          display: grid;
          place-items: center;
        }

        .mc-nav-note {
          font-size: 13px;
          color: #71869f;
          font-weight: 500;
        }

        .mc-login-container {
          max-width: 1240px;
          margin: 0 auto;
          min-height: calc(100vh - 76px);
          padding: 55px 30px;
          display: grid;
          grid-template-columns: 1fr 0.95fr;
          align-items: center;
          gap: 75px;
        }

        .mc-hero {
          padding: 15px 0;
          animation: mcFadeIn 0.7s ease;
        }

        .mc-hero-brand {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 30px;
          color: #079d94;
        }

        .mc-hero-brand span {
          font-size: 30px;
          font-weight: 800;
          color: #12345b;
        }

        .mc-hero h1 {
          font-size: clamp(32px, 4vw, 49px);
          line-height: 1.16;
          letter-spacing: -1.8px;
          color: #123c69;
          margin: 0 0 19px;
          max-width: 540px;
          font-weight: 800;
        }

        .mc-hero-description {
          font-size: 16px;
          color: #637c98;
          line-height: 1.8;
          max-width: 510px;
          margin-bottom: 34px;
        }

        .mc-feature-list {
          display: flex;
          flex-direction: column;
          gap: 23px;
        }

        .mc-feature {
          display: flex;
          align-items: center;
          gap: 17px;
        }

        .mc-feature-icon {
          width: 52px;
          height: 52px;
          flex-shrink: 0;
          border-radius: 16px;
          display: grid;
          place-items: center;
          color: #079d94;
          background: #dff7f3;
        }

        .mc-feature:nth-child(2) .mc-feature-icon {
          color: #3576d8;
          background: #e7f0ff;
        }

        .mc-feature:nth-child(3) .mc-feature-icon {
          color: #8a61d5;
          background: #f1eaff;
        }

        .mc-feature h4 {
          font-size: 15px;
          font-weight: 750;
          margin: 0 0 5px;
          color: #183d66;
        }

        .mc-feature p {
          font-size: 13px;
          color: #71869f;
          line-height: 1.6;
          margin: 0;
          max-width: 360px;
        }

        .mc-login-card {
          background: #ffffff;
          padding: 42px;
          border-radius: 22px;
          border: 1px solid #e6eef7;
          box-shadow: 0 18px 55px rgba(36, 82, 125, 0.09);
          animation: mcFadeIn 0.8s ease;
        }

        .mc-status {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #e1f8f3;
          color: #078d80;
          padding: 9px 15px;
          border-radius: 30px;
          font-size: 12px;
          font-weight: 750;
          margin-bottom: 22px;
        }

        .mc-status-dot {
          width: 8px;
          height: 8px;
          background: #0ca58e;
          border-radius: 50%;
        }

        .mc-login-title {
          font-size: 34px;
          font-weight: 800;
          letter-spacing: -1px;
          color: #17365c;
          margin: 0 0 9px;
        }

        .mc-login-subtitle {
          color: #758ba4;
          font-size: 14px;
          line-height: 1.7;
          margin: 0 0 27px;
        }

        .mc-role-selector {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          background: #f5f8fc;
          border: 1px solid #e5edf5;
          border-radius: 12px;
          padding: 4px;
          margin-bottom: 27px;
          gap: 3px;
        }

        .mc-role-button {
          border: none;
          background: transparent;
          padding: 12px 5px;
          border-radius: 9px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 7px;
          color: #607894;
          font-size: 13px;
          font-weight: 650;
          cursor: pointer;
          transition: 0.2s ease;
        }

        .mc-role-button:hover {
          background: #e9f2f8;
        }

        .mc-role-button.active {
          background: #079f96;
          color: white;
          box-shadow: 0 4px 12px rgba(7,159,150,0.2);
        }

        .mc-field-group {
          margin-bottom: 21px;
        }

        .mc-field-label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #294969;
          margin-bottom: 9px;
        }

        .mc-input-wrapper {
          height: 53px;
          border: 1.5px solid #dce7f1;
          background: #fbfdff;
          border-radius: 10px;
          display: flex;
          align-items: center;
          padding: 0 15px;
          gap: 12px;
          transition: 0.2s ease;
        }

        .mc-input-wrapper:focus-within {
          border-color: #079f96;
          background: white;
          box-shadow: 0 0 0 4px rgba(7,159,150,0.09);
        }

        .mc-input-icon {
          color: #718ba7;
          display: flex;
          align-items: center;
        }

        .mc-input {
          width: 100%;
          height: 100%;
          border: none;
          outline: none;
          background: transparent;
          color: #193b5f;
          font-size: 14px;
          font-family: inherit;
        }

        .mc-input::placeholder {
          color: #a2b1c2;
        }

        .mc-password-toggle {
          background: transparent;
          border: none;
          color: #8295a9;
          cursor: pointer;
          display: flex;
          padding: 5px;
        }

        .mc-password-toggle:hover {
          color: #079f96;
        }

        .mc-submit-button {
          width: 100%;
          height: 54px;
          margin-top: 7px;
          background: linear-gradient(110deg, #079f96, #08b3a6);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 750;
          font-family: inherit;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          cursor: pointer;
          transition: 0.25s ease;
        }

        .mc-submit-button:hover:not(:disabled) {
          background: linear-gradient(110deg, #07877f, #079f96);
          box-shadow: 0 7px 18px rgba(7,159,150,0.23);
          transform: translateY(-2px);
        }

        .mc-submit-button:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .mc-error {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          background: #fff1f1;
          color: #c03939;
          border: 1px solid #ffd6d6;
          padding: 12px;
          border-radius: 9px;
          font-size: 13px;
          margin-bottom: 20px;
          line-height: 1.5;
        }

        .mc-register {
          border-top: 1px solid #edf1f5;
          margin-top: 29px;
          padding-top: 23px;
          text-align: center;
          font-size: 13px;
          color: #8495a9;
        }

        .mc-register a {
          color: #079f96;
          text-decoration: none;
          font-weight: 750;
          margin-left: 4px;
        }

        .mc-register a:hover {
          text-decoration: underline;
        }

        .mc-footer {
          text-align: center;
          padding: 0 15px 20px;
          color: #91a1b3;
          font-size: 12px;
        }

        @keyframes mcFadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 900px) {
          .mc-login-container {
            grid-template-columns: 1fr;
            max-width: 570px;
            gap: 35px;
            padding-top: 40px;
          }

          .mc-hero {
            text-align: center;
          }

          .mc-hero-brand {
            justify-content: center;
          }

          .mc-hero h1,
          .mc-hero-description {
            margin-left: auto;
            margin-right: auto;
          }

          .mc-feature {
            text-align: left;
          }
        }

        @media (max-width: 520px) {
          .mc-navbar {
            padding: 0 18px;
            height: 65px;
          }

          .mc-brand {
            font-size: 19px;
          }

          .mc-nav-note {
            display: none;
          }

          .mc-login-container {
            padding: 28px 16px;
          }

          .mc-hero h1 {
            font-size: 32px;
          }

          .mc-hero-brand span {
            font-size: 25px;
          }

          .mc-login-card {
            padding: 25px 19px;
            border-radius: 17px;
          }

          .mc-login-title {
            font-size: 29px;
          }

          .mc-role-button {
            font-size: 11px;
            gap: 4px;
            padding: 11px 2px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mc-login-page *,
          .mc-login-page *::before,
          .mc-login-page *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* Navigation */}
      <header className="mc-navbar">
        <div className="mc-brand">
          <div className="mc-brand-icon">
            <HeartPulse size={25} />
          </div>
          MediConnect
        </div>

        <div className="mc-nav-note">
          Better Health &nbsp; • &nbsp; Brighter Tomorrow
        </div>
      </header>

      <main className="mc-login-container">

        {/* Left Hero Section */}
        <section className="mc-hero">

          <div className="mc-hero-brand">
            <HeartPulse size={48} strokeWidth={2.2} />
            <span>MediConnect</span>
          </div>

          <h1>{activePortal.headline}</h1>

          <p className="mc-hero-description">
            {activePortal.subtitle}
          </p>

          <div className="mc-feature-list">

            <div className="mc-feature">
              <div className="mc-feature-icon">
                <CalendarCheck2 size={24} />
              </div>
              <div>
                <h4>Real-Time Slot Engine</h4>
                <p>
                  Live doctor schedules with automatic
                  double-booking prevention.
                </p>
              </div>
            </div>

            <div className="mc-feature">
              <div className="mc-feature-icon">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4>Role-Based JWT Security</h4>
                <p>
                  Dedicated portals for Patients,
                  Verified Doctors, and Administrators.
                </p>
              </div>
            </div>

            <div className="mc-feature">
              <div className="mc-feature-icon">
                <BellRing size={24} />
              </div>
              <div>
                <h4>Instant Status Alerts</h4>
                <p>
                  Synchronized in-app and email notifications
                  on every appointment update.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Right Login Section */}
        <section className="mc-login-card">

          <div className="mc-status">
            <span className="mc-status-dot"></span>
            <ActiveIcon size={15} />
            {activePortal.badge}
          </div>

          <h2 className="mc-login-title">Welcome back</h2>

          <p className="mc-login-subtitle">
            Sign in with your Patient, Doctor, or Admin
            credentials to continue.
          </p>

          {/* Role Selection */}
          <div className="mc-role-selector" role="tablist" aria-label="Portal selection">

            {Object.entries(PORTAL_THEMES).map(([key, item]) => {
              const Icon = item.icon;

              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={portalTheme === key}
                  className={`mc-role-button ${
                    portalTheme === key ? "active" : ""
                  }`}
                  onClick={() => {
                    setPortalTheme(key);
                    setError("");
                  }}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              );
            })}

          </div>

          {/* Error Message */}
          {error && (
            <div className="mc-error" role="alert">
              <AlertCircle size={19} />
              <span>{error}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit}>

            <div className="mc-field-group">
              <label className="mc-field-label" htmlFor="login-email">
                Email Address
              </label>

              <div className="mc-input-wrapper">
                <span className="mc-input-icon">
                  <Mail size={19} />
                </span>

                <input
                  id="login-email"
                  name="email"
                  type="email"
                  className="mc-input"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="mc-field-group">
              <label className="mc-field-label" htmlFor="login-password">
                Password
              </label>

              <div className="mc-input-wrapper">
                <span className="mc-input-icon">
                  <Lock size={19} />
                </span>

                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="mc-input"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="mc-password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mc-submit-button"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In to MediConnect"}

              {!loading && <ArrowRight size={19} />}
            </button>

          </form>

          {/* Registration */}
          <div className="mc-register">
            New to MediConnect?
            <Link to="/register">Create an account</Link>
          </div>

        </section>

      </main>

      <footer className="mc-footer">
        © {new Date().getFullYear()} MediConnect Healthcare Platform.
        All rights reserved.
      </footer>

    </div>
  );
}

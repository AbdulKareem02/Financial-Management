import React, { useState } from "react";
import {
  LayoutDashboard,
  CreditCard,
  Shield,
  Eye,
  Menu,
  X,
} from "lucide-react";
import "./Header.css";

const Header = ({ userRole, setUserRole, activeTab, setActiveTab }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <div className="logo-icon">$</div>
          <div className="logo-text">
            <h1>FinanceTracker</h1>
            <p>Smart Financial Management</p>
          </div>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`desktop-nav ${mobileMenuOpen ? "mobile-open" : ""}`}>
          <nav className="navigation">
            <button
              className={`nav-btn ${activeTab === "dashboard" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("dashboard");
                setMobileMenuOpen(false);
              }}
            >
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </button>
            <button
              className={`nav-btn ${activeTab === "transactions" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("transactions");
                setMobileMenuOpen(false);
              }}
            >
              <CreditCard size={18} />
              <span>Transactions</span>
            </button>
          </nav>

          <div className="role-selector">
            <span className="role-label">Access Level</span>
            <div className="role-buttons">
              <button
                className={`role-btn ${userRole === "viewer" ? "active" : ""}`}
                onClick={() => setUserRole("viewer")}
              >
                <Eye size={16} />
                Viewer
              </button>
              <button
                className={`role-btn ${userRole === "admin" ? "active" : ""}`}
                onClick={() => setUserRole("admin")}
              >
                <Shield size={16} />
                Admin
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

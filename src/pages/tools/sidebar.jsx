import React, { Component } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../../../stylings/styles.css";

class Sidebar extends Component {
  state = {
    openDropdown: null, // 'gobd' or 'fleet'
  };

  componentDidMount() {
    this.updateDropdownFromPath();
  }

  componentDidUpdate(prevProps) {
    // Update dropdown when location changes
    if (prevProps.location.pathname !== this.props.location.pathname) {
      this.updateDropdownFromPath();
    }
  }

  updateDropdownFromPath = () => {
    const { location } = this.props;

    // Determine which dropdown should be open based on current path
    if (location.pathname.startsWith("/fleet")) {
      if (this.state.openDropdown !== "fleet") {
        this.setState({ openDropdown: "fleet" });
      }
    } else {
      // All other paths are GOBD paths
      if (this.state.openDropdown !== "gobd") {
        this.setState({ openDropdown: "gobd" });
      }
    }
  };

  toggleDropdown = (section) => {
    // If clicking the same section that's already open, close it
    if (this.state.openDropdown === section) {
      this.setState({ openDropdown: null });
    } else {
      // Open the selected section only
      this.setState({ openDropdown: section });
    }
  };

  render() {
    const { visible, navigate, location, mobileOpen, onNavigate, onClose } =
      this.props;
    const { openDropdown } = this.state;

    if (!visible) {
      return null;
    }

    const closeSidebar = () => {
      if (typeof onClose === "function") {
        onClose();
        return;
      }

      if (typeof onNavigate === "function") {
        onNavigate();
      }
    };

    const handleLogout = () => {
      closeSidebar();
      navigate("/login");
    };

    const handleLinkClick = () => {
      closeSidebar();
    };

    // GOBD links (from screenshot)
    const gobdLinks = [
      { path: "/dashboard", label: "Dashboard" },
      { path: "/individuals", label: "GOBD Users" },
      { path: "/individuals_ChatUsers", label: "Site users" },
      { path: "/car_diagnoses", label: "Car Diagnoses" },
      { path: "/messages", label: "Messages" },
    ];

    // Fleet managers links (from screenshot)
    const fleetLinks = [
      { path: "/fleet/dashboard", label: "Dashboard" },
      { path: "/fleet/individuals", label: "GOBD Users" },
      { path: "/fleet/car_diagnoses", label: "Car Diagnoses" },
    ];

    return (
      <div className={`sideBar${mobileOpen ? " openUp" : ""}`}>
        <button
          type="button"
          className="close"
          onClick={closeSidebar}
          aria-label="Close sidebar"
        >
          &times;
        </button>

        <div className="header-logo">
          <Link to="/dashboard" onClick={handleLinkClick}>
            <img
              src="/LOGO.png"
              alt="G-OBD Logo"
              style={{ maxWidth: "70px", height: "auto" }}
            />
          </Link>
        </div>

        <ul>
          {/* GOBD Dropdown - FIRST */}
          <li>
            <button
              onClick={() => this.toggleDropdown("gobd")}
              className="dropdown-toggle"
              style={{
                width: "100%",
                textAlign: "left",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "10px",
                color: "rgb(6, 6, 124)",
                fontSize: "12px",
                letterSpacing: "2px",
              }}
            >
              G-OBD Users
            </button>

            {openDropdown === "gobd" && (
              <ul style={{ paddingLeft: "20px", marginTop: "5px" }}>
                {gobdLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      onClick={handleLinkClick}
                      style={{
                        backgroundColor:
                          location.pathname === link.path
                            ? "#e8f0fe"
                            : "transparent",
                        borderLeft:
                          location.pathname === link.path
                            ? "3px solid rgb(6, 6, 124)"
                            : "none",
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* Fleet Managers Dropdown - SECOND */}
          <li>
            <button
              onClick={() => this.toggleDropdown("fleet")}
              className="dropdown-toggle"
              style={{
                width: "100%",
                textAlign: "left",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "10px",
                color: "rgb(6, 6, 124)",
                fontSize: "12px",
                letterSpacing: "2px",
              }}
            >
              Fleet Managers
            </button>

            {openDropdown === "fleet" && (
              <ul style={{ paddingLeft: "20px", marginTop: "5px" }}>
                {fleetLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      onClick={handleLinkClick}
                      style={{
                        backgroundColor:
                          location.pathname === link.path
                            ? "#e8f0fe"
                            : "transparent",
                        borderLeft:
                          location.pathname === link.path
                            ? "3px solid rgb(6, 6, 124)"
                            : "none",
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        </ul>

        <div className="logout" onClick={handleLogout}>
          Logout
        </div>
      </div>
    );
  }
}

// Wrapper component to use hooks
export default function SidebarWrapper(props) {
  const navigate = useNavigate();
  const location = useLocation();
  const { visible = true, ...restProps } = props;

  return (
    <Sidebar
      {...restProps}
      navigate={navigate}
      location={location}
      visible={visible}
    />
  );
}

import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { useTranslation } from "react-i18next";

import {
    Dropdown,
    Collapse,
    Ripple,
    initMDB
} from "mdb-ui-kit";

// Styles & assets
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "mdb-ui-kit/css/mdb.min.css";
import "../Styles/Register.css";
import "../Styles/Navbar.css";
import "../Styles/dark.css";

import { CartInfo } from "../cart/CartInfo";
import { logout } from "../../store/Action";

// Initialize MDB once
initMDB({ Dropdown, Collapse, Ripple });

/**
 * Navbar component (fixed‑top)
 */
const Navbar = () => {
    /* ─────────────────────────────────── React Router & Redux */
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const currentUser = useSelector((state) => state.currentUser);

    /* ─────────────────────────────────── State */
    const [query, setQuery] = useState("");
    const [showSearch, setShowSearch] = useState(false);
    const [isDark, setIsDark] = useState(false);

    /* ─────────────────────────────────── i18n */
    const { t, i18n } = useTranslation();

    /* ─────────────────────────────────── Handlers */
    const scrollTop = () => window.scrollTo(0, 0);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        navigate(`/search?query=${encodeURIComponent(query)}`);
        setShowSearch(false);
    };

    const handleLogout = async () => {
        try {
            const user = JSON.parse(sessionStorage.getItem("currentUser"));
            if (user?.username) {
                await axios.post(
                    `http://localhost:8080/api/auth/logout?username=${user.username}`
                );
            }
            dispatch(logout());
            navigate("/");
        } catch (err) {
            console.error("Logout error:", err);
            alert("Đăng xuất thất bại");
        }
    };

    const toggleDarkMode = () => {
        document.body.classList.toggle("dark-mode", !isDark);
        setIsDark(!isDark);
    };

    /* ─────────────────────────────────── Render */
    return (
        <header className="shadow-1-secondary mb-5">
            <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top py-3">
                <div className="container">
                    {/* Brand */}
                    <Link to="/" className="navbar-brand d-flex align-items-center" onClick={scrollTop}>
                        <img
                            src="https://bizweb.dktcdn.net/100/485/982/collections/image-1244.png?v=1695028302150"
                            alt="logo"
                            width="100"
                            height="80"
                            className="me-2"
                        />
                        <span className="fw-bold text-uppercase">Shop&nbsp;Sneaker</span>
                    </Link>

                    {/* Language Switch */}
                    <div className="d-flex align-items-center me-2">
                        <button
                            type="button"
                            className="btn btn-link p-0 me-1"
                            onClick={() => i18n.changeLanguage("vi")}
                            title="Tiếng Việt"
                        >
                            🇻🇳
                        </button>
                        <button
                            type="button"
                            className="btn btn-link p-0"
                            onClick={() => i18n.changeLanguage("en")}
                            title="English"
                        >
                            🇺🇸
                        </button>
                    </div>

                    {/* Hamburger */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>

                    {/* Navbar Content */}
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        {/* ── Center Nav links */}
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0" onClick={scrollTop}>
                            <li className="nav-item">
                                <Link
                                    className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
                                    to="/"
                                >
                                    {t("home")}
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link
                                    className={`nav-link ${location.pathname.includes("list-product") ? "active" : ""}`}
                                    to="/list-product"
                                >
                                    {t("product")}
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link
                                    className={`nav-link ${location.pathname.includes("promotion") ? "active" : ""}`}
                                    to="/promotion"
                                >
                                    {t("promotion")}
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className={`nav-link ${location.pathname === "/cart" ? "active" : ""}`} to="/cart">
                                    <i className="fa fa-cart-plus me-1" />
                                    <CartInfo />
                                </Link>
                            </li>
                        </ul>

                        {/* ── Right controls */}
                        <div className="d-flex ms-auto align-items-center gap-3">
                            {/* Search button / overlay */}
                            {showSearch ? (
                                <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-flex justify-content-center align-items-start pt-5" style={{ zIndex: 1050 }}>
                                    <form className="d-flex bg-white p-3 rounded shadow w-50" onSubmit={handleSearchSubmit}>
                                        <input
                                            type="search"
                                            className="form-control"
                                            placeholder="Search"
                                            value={query}
                                            onChange={(e) => setQuery(e.target.value)}
                                            autoFocus
                                        />
                                        <button className="btn btn-primary ms-2" type="submit">
                                            <i className="fa fa-search" />
                                        </button>
                                        <button className="btn btn-secondary ms-2" type="button" onClick={() => setShowSearch(false)}>
                                            <i className="fa fa-times" />
                                        </button>
                                    </form>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    className="btn btn-link text-reset"
                                    onClick={() => setShowSearch(true)}
                                >
                                    <i className="fa fa-search fa-lg" />
                                </button>
                            )}

                            {/* Wishlist icon */}
                            <div className="position-relative">
                                <i className="fa fa-heart fa-lg text-danger" />
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-light text-dark">
                  1
                </span>
                            </div>

                            {/* Dark‑mode toggle */}
                            <div className="form-check form-switch m-0">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    id="darkModeSwitch"
                                    checked={isDark}
                                    onChange={toggleDarkMode}
                                />
                            </div>

                            {/* Account dropdown */}
                            <li className="nav-item dropdown list-unstyled m-0">
                                <a
                                    className="nav-link dropdown-toggle d-flex align-items-center"
                                    href="#"
                                    id="accountDropdown"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    <i className="fa fa-user fa-lg" />
                                    {currentUser && <span className="ms-1">{currentUser.username}</span>}
                                </a>
                                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="accountDropdown">
                                    {currentUser ? (
                                        <>
                                            <li>
                                                <Link className="dropdown-item" to="#">
                                                    {t("myAccount")}
                                                </Link>
                                            </li>
                                            <li>
                                                <Link className="dropdown-item" to="/reset-password/:username">
                                                    {t("changePassword")}
                                                </Link>
                                            </li>
                                            <li>
                                                <button className="dropdown-item" onClick={handleLogout} type="button">
                                                    {t("logout")}
                                                </button>
                                            </li>
                                        </>
                                    ) : (
                                        <>
                                            <li>
                                                <Link className="dropdown-item" to="/login">
                                                    {t("login")}
                                                </Link>
                                            </li>
                                            <li>
                                                <Link className="dropdown-item" to="/register">
                                                    {t("register")}
                                                </Link>
                                            </li>
                                        </>
                                    )}
                                </ul>
                            </li>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;

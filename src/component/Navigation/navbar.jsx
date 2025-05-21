import React, {useState} from 'react';
import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import * as mdb from 'mdb-ui-kit'; // lib
import {Dropdown, Collapse, initMDB, Ripple} from "mdb-ui-kit";
import {Link, useLocation, useNavigate} from "react-router-dom";
import {CartInfo} from "../cart/CartInfo";
import {AccountInfo} from "../account/AccountInfo";
import "../Styles/Register.css";
import "../Styles/Navbar.css";
import {useDispatch, useSelector} from "react-redux";
import {loginSuccess, logout} from "../../store/Action";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'mdb-ui-kit/css/mdb.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import dark from "../Styles/dark.css"
import Search from "../search/search";
import {useTranslation} from "react-i18next";
import axios from "axios";


initMDB({Dropdown, Ripple});
initMDB({Dropdown, Collapse});
window.mdb = mdb;

const Navbar = () => {
    const location = useLocation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [query, setQuery] = useState('');
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showSearch, setShowSearch] = useState(false);
    const { t, i18n } = useTranslation();
    const scrollTop = () => window.scrollTo(0, 0);
    const [isDark, setIsDark] = useState(false);

    const currentUser = useSelector(state => state.currentUser);
    const logoutFunction = () => {
        dispatch(logout());
        navigate('/');
        window.location.reload();
    }
    // eslint-disable-next-line no-undef
    const [isChecked, setIsChecked] = useState(false);

    const handleToggle = () => {
        setIsChecked(!isChecked);
    };
    document.body.className = isChecked ? 'dark-mode' : '';

    // // Xử lý khi thay đổi nội dung ô tìm kiếm

    const handleSubmit = async (e) => {
        e.preventDefault();
        navigate(`/search?query=${query}`);
    };

    const handleInputChange = (e) => {
        setQuery(e.target.value);
    };
    const toggleSearch = () => {
        setShowSearch(true);
    };
    const handleClose = () => {
        setShowSearch(false);
        setQuery("");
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




    return (
        <div className="shadow-1-secondary" style={{marginBottom: '89px'}}>
            {/*<nav className="navbar navbar-expand-md navbar-expand-lg navbar-light bg-white py-3 shadow-sm">*/}
            <nav className="navbar navbar-expand-md navbar-expand-lg py-3 shadow-lg fixed-top bg-white">
                <div className="container ">
                    <div className="d-flex" style={{marginLeft: '-30px'}}>
                        <img src="https://bizweb.dktcdn.net/100/485/982/collections/image-1244.png?v=1695028302150"
                             alt="logo" style={{width: '100px', height: '80px', marginTop: '-10px'}}/>
                        <a className="navbar-brand fw-bold fs-4 text-uppercase fw-bold" style={{marginTop: '-14px'}}
                           href="#">Shop Sneaker</a>
                    </div>

                    <div>
                        <button className="navbar-toggler bg-primary" type="button" data-bs-toggle="collapse"
                                data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                                aria-expanded="false" aria-label="Toggle navigation">
                            <i className="navbar-toggler-icon"></i>
                        </button>

                    </div>


                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        {/*<Search></Search>*/}
                        <div className="d-flex flex-column order-1 order-md-2 mt-2 mt-md-0 ">
                            <div className="d-flex w-100">
                                <>
                                    {showSearch && (
                                        <div
                                            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-start"
                                            style={{
                                                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                                                zIndex: 1050,
                                                paddingTop: '100px',
                                            }}
                                        >
                                            <form className="d-flex position-relative w-50 mt-3"
                                                  role="search"
                                                  onSubmit={handleSubmit}
                                                  style={{
                                                      backgroundColor: '#fff',
                                                      padding: '20px',
                                                      borderRadius: '10px',
                                                      boxShadow: '5px 15px 30px'
                                                  }}>
                                                <input className="form-control"
                                                       type="search"
                                                       placeholder="Search"
                                                       aria-label="Search"
                                                       value={query}
                                                       onChange={handleInputChange}
                                                       autoFocus
                                                       style={{transition: 'width 0.3s ease-in-out'}}/>
                                                <button className="btn btn-primary" type="submit"
                                                        style={{width: '40px', marginLeft: '10px'}}>
                                                    <i className="fa fa-search fa-lg d-flex justify-content-center"></i>
                                                </button>
                                                <button type="button"
                                                        className="btn btn-secondary"
                                                        onClick={handleClose}
                                                        style={{width: '40px', marginLeft: '10px'}}>
                                                    <i className="fa fa-times fa-lg d-flex justify-content-center"></i>
                                                </button>
                                            </form>
                                        </div>
                                    )}
                                    {!showSearch && (
                                        <button type="button"
                                                className="bg-white"
                                                onClick={toggleSearch}
                                                style={{width: '40px', border: 'none'}}>
                                            <i className="fa fa-search fa-lg d-flex justify-content-center mb-3 "></i>
                                        </button>
                                    )}
                                </>


                                <li className="nav-item dropdown d-none d-md-block text-black"
                                    style={{listStyle: 'none'}}>
                                    <a
                                        data-mdb-dropdown-init=""
                                        className="nav-link dropdown-toggle d-flex align-items-center"
                                        href="#"
                                        id="navbarDropdownMenuLink"
                                        role="button"
                                        data-bs-toggle="dropdown"
                                        // data-mdb-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        <i className="fa fa-user fa-lg mt-3 text-black"></i>
                                        <span className="ms-2">{currentUser ? currentUser.username : ''}</span>
                                    </a>
                                    <ul className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                        {currentUser ? (
                                            <>
                                                <li>
                                                    <a className="dropdown-item" href="#"> {t("myAccount")}</a>
                                                </li>
                                                <li className="dropdown-item">
                                                    <Link to="/reset-password/:username"
                                                          className="text-reset"> {t("changePassword")} </Link>
                                                </li>
                                                <li>
                                                    <a className="dropdown-item"
                                                       onClick={handleLogout}> {t("logout")}</a>
                                                </li>
                                            </>
                                        ) : (
                                            <>
                                                <li>
                                                    <a className="dropdown-item">
                                                        <Link to="/login"
                                                              className="text-reset fs-6"> {t("login")}</Link>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a className="dropdown-item">
                                                        <Link to="/register"
                                                              className="text-reset fs-6">{t("register")}</Link>
                                                    </a>
                                                </li>
                                            </>
                                        )}
                                    </ul>
                                </li>
                                <li style={{listStyle: 'none'}}>
                                    <div className="position-relative d-inline-block, me-3">
                                        <i className="fa fa-heart fa-lg  mt-3 ms-2 d-inline-flex"
                                           style={{color: 'red'}}></i>
                                        <p style={{
                                            position: "absolute",
                                            top: '0',
                                            left: '50%',
                                            transform: 'translate(-50%, -50%)',
                                            margin: '10px 0 0 20px',
                                            fontWeight: 'bold',
                                            color: "black",
                                            fontSize: '16px',
                                        }}>
                                            1
                                        </p>

                                    </div>

                                </li>


                                <div className="d-flex align-items-center" style={{marginRight: '-65px'}}>
                                    <button
                                        type="button"
                                        className="btn btn-link p-0 me-1"
                                        onClick={() => i18n.changeLanguage("vi")}
                                        title="Tiếng Việt"
                                    >
                                        <img
                                            src="https://flagcdn.com/w40/vn.png"
                                            alt="Vietnam Flag"
                                            width="30"
                                            height="22"
                                        />
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-link p-0"
                                        onClick={() => i18n.changeLanguage("en")}
                                        title="English"
                                    >
                                        <img
                                            src="https://flagcdn.com/w40/us.png"
                                            alt="English Flag"
                                            width="30"
                                            height="22"
                                        />
                                    </button>
                                </div>


                                <div className="wrapper ms-4" style={{marginTop: '-10px'}}>
                                    <div className="toggle">
                                        <input className="toggle-input" type="checkbox" checked={isChecked}
                                               onChange={handleToggle}/>
                                        <div className="toggle-bg" title="dark mode"></div>
                                        <div className="toggle-switch" title="dark mode"></div>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0" onClick={() => window.scrollTo(0, 0)}>
                            <li className="nav-item">
                                <Link className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                                      aria-current="page" to="/"
                                      onClick={() => window.scrollTo(0, 0)}>{t("home")}</Link>
                            </li>


                            <li className="nav-item dropdown">
                                <Link
                                    className={`nav-link ${location.pathname.includes("list-product") ? 'active' : ''}`}
                                    to="/list-product">{t("product")}
                                </Link>
                            </li>


                            <li className="nav-item">
                                <Link
                                    className={`nav-link ${location.pathname === '/cart' ? 'active' : ''}`}
                                    to="/cart"
                                >
                                    <div className="d-flex">
                                        <i className="fa fa-cart-plus d-inline-flex"></i>
                                        <CartInfo/>
                                    </div>
                                </Link>
                            </li>


                            <li className="nav-item dropdown">
                                <Link
                                    className={`nav-link ${location.pathname.includes("about") ? "active" : ""}`}
                                    to="/about">{t("about")}
                                </Link>
                            </li>



                        </ul>
                    </div>
                </div>
            </nav>
        </div>

    );
}
export default Navbar;


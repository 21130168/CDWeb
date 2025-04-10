import React, { useState } from 'react';
import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import * as mdb from 'mdb-ui-kit'; // lib
import { Dropdown, Collapse, initMDB, Ripple } from "mdb-ui-kit";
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
// import Search from "../search/search";


initMDB({ Dropdown, Ripple });
initMDB({ Dropdown, Collapse });
window.mdb = mdb;

const Navbar = () => {
    const location = useLocation();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const currentUser = useSelector(state => state.currentUser);
    const logoutFunction  = ()=>{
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


    // const [query, setQuery] = useState('');
    // // const [products, setProducts] = useState([]);
    // // const [loading, setLoading] = useState(false);
    // // const [error, setError] = useState(null);
    //
    // // Xử lý khi thay đổi nội dung ô tìm kiếm
    // const handleInputChange = (e) => {
    //     setQuery(e.target.value);
    // };
    //
    // // Xử lý khi người dùng gửi biểu mẫu
    //
    const handleSubmit = (e) => {
        e.preventDefault();
        navigate(`/search?query=${query}`);
    };

    const [showSearch, setShowSearch] = useState(false);
    const [query, setQuery] = useState("");

    const handleInputChange = (e) => {
        setQuery(e.target.value);
    };

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     // Xử lý khi gửi form ở đây
    // };

    const toggleSearch = () => {
        setShowSearch(true);
    };
    const handleClose = () => {
        setShowSearch(false);
        setQuery("");
    };



    return (
        <div className="shadow-1-secondary" style={{marginBottom:'89px'}}>
            {/*<nav className="navbar navbar-expand-md navbar-expand-lg navbar-light bg-white py-3 shadow-sm">*/}
            <nav className="navbar navbar-expand-md navbar-expand-lg py-3 shadow-lg fixed-top bg-white">
                <div className="container ">
                    <div className="d-flex" style={{marginLeft:'-30px'}}>
                        <img src="https://bizweb.dktcdn.net/100/485/982/collections/image-1244.png?v=1695028302150"
                             alt="logo" style={{width: '100px', height: '80px', marginTop:'-10px'}}/>
                        <a className="navbar-brand fw-bold fs-4" style={{marginTop:'-14px'}} href="#">Shop Shoes</a>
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
                                <form
                                    className={`d-flex mb-2 mb-md-0 position-relative ${showSearch ? 'w-100 h-50' : 'w-auto h-auto'}`}
                                    style={{marginTop: '-14px'}}
                                    role="search"
                                    onSubmit={handleSubmit}>
                                    <>
                                        {showSearch && (
                                            <div
                                                className="search-popup position-fixed top-5 start-50 w-50 h-25 d-flex justify-content-center align-items-center"
                                                style={{}}>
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
                                                <i className="fa fa-search fa-lg d-flex justify-content-center "></i>
                                            </button>
                                        )}
                                    </>
                                </form>

                                <li className="nav-item dropdown d-none d-md-block text-black" style={{listStyle: 'none'}}>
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
                                        <span className="d-block d-md-none">Tài khoản</span>
                                    </a>
                                    <ul className="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                                        {currentUser ? (
                                            <>
                                                <li>
                                                    <a className="dropdown-item" href="#">Tài khoản</a>
                                                </li>
                                                <li className="dropdown-item">
                                                    <Link to="/reset-password/:username" className="text-reset"> Đổi mật
                                                        khẩu </Link>
                                                </li>
                                                <li>
                                                    <a className="dropdown-item" onClick={logoutFunction}>
                                                        Đăng xuất
                                                    </a>
                                                </li>
                                            </>
                                        ) : (
                                            <>
                                                <li>
                                                    <a className="dropdown-item">
                                                        <Link to="/login" className="text-reset fs-6">Đăng nhập</Link>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a className="dropdown-item">
                                                        <Link to="/register" className="text-reset fs-6">Đăng ký</Link>
                                                    </a>
                                                </li>
                                            </>
                                        )}
                                    </ul>
                                </li>
                                <li style={{listStyle: 'none'}}>
                                    <div className="position-relative d-inline-block">
                                        <i className="fa fa-heart fa-lg  mt-3 ms-2 d-inline-flex"
                                           style={{color: 'red'}}></i>
                                        <p  style={{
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


                                <div className="wrapper">
                                    <div className="toggle">
                                        <input className="toggle-input" type="checkbox" checked={isChecked}
                                               onChange={handleToggle}/>
                                        <div className="toggle-bg" title="dark mode"></div>
                                        <div className="toggle-switch" title="dark mode"></div>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                            <li className="nav-item ">
                                <Link className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                                      aria-current="page" to="/">Trang chủ</Link>
                            </li>

                            <li className="nav-item dropdown">
                                <Link
                                    className={`nav-link ${location.pathname.includes("list-product") ? 'active' : ''}`}
                                    to="/list-product">Sản Phẩm</Link>
                            </li>

                            <li className="nav-item dropdown">
                                <Link
                                    className={`nav-link ${location.pathname.includes("list-product") ? 'active' : ''}`}
                                    to="/list-product">Khuyến Mãi</Link>
                            </li>

                            <li className="nav-item">
                                <Link className={`nav-link ${location.pathname === '/cart' ? 'active' : ''}`}
                                      to="/cart">
                                    <div className="d-flex">
                                        <i className="fa fa-cart-plus d-inline-flex"></i>
                                        <CartInfo></CartInfo>
                                    </div>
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

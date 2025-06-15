import React from 'react';
import {Link, useNavigate} from "react-router-dom";
import axios from "axios";
import {logout} from "../../store/Action";
import {useDispatch} from "react-redux";
import {t} from "i18next";

const SidebarAdmin = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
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
    return (
        <div className="bg-primary text-white" style={{ minHeight: '100vh', width: '100%', maxWidth: '230px' }} >
            <h5 className="mt-3 mb-4 text-center">Admin</h5>
            <ul className="nav flex-column">
                <li className="nav-item">
                    <Link className="nav-link text-white" to="/useradmin">Quản lý người dùng </Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link text-white" to="/categoryadmin">Quản lý danh mục</Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link text-white" to="/productadmin">Quản lý sản phẩm</Link>
                </li>
                {/*<li className="nav-item">*/}
                {/*    <Link className="nav-link text-white" to="/">Quản lý đơn hàng</Link>*/}
                {/*</li>*/}
                <li className="nav-item">
                    <a className="nav-item text-white ms-3 cursor-pointer" onClick={handleLogout} >
                        {t("logout")}
                    </a>
                </li>
            </ul>
        </div>
    );
};

export default SidebarAdmin;

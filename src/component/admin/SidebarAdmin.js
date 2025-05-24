import React from 'react';
import {Link} from "react-router-dom";

const SidebarAdmin = () => {
    return (
        <div className="bg-primary text-white" style={{width: '230px'}} >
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
                <li className="nav-item">
                    <Link className="nav-link text-white" to="/productadmin">Quản lý đơn hàng</Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link text-white" to="/productadmin">Đăng xuất</Link>
                </li>
            </ul>
        </div>
    );
};

export default SidebarAdmin;

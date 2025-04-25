import React from 'react';
import {Link} from "react-router-dom";

const SidebarAdmin = () => {
    return (
        <div className="bg-primary text-white p-3 vh-100" style={{ width: '200px' }}>
            <h5 className="mb-4">Admin</h5>
            <ul className="nav flex-column">
                <li className="nav-item">
                    <Link className="nav-link text-white" to="/useradmin">Users</Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link text-white" to="/products">Products</Link>
                </li>
            </ul>
        </div>
    );
};

export default SidebarAdmin;

import React, {useEffect, useState} from 'react';
import SidebarAdmin from "./SidebarAdmin";

const UsersAdmin = () => {
    const [users, setUsers] = useState([]);
    const user = JSON.parse(sessionStorage.getItem("currentUser")); // chứa userId
    const token = localStorage.getItem("jwtToken"); // hoặc từ redux store nếu có

    useEffect(() => {
        fetch('http://localhost:8080/api/user', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Không thể truy cập API, có thể token sai hoặc hết hạn");
                }
                return response.json();
            })
            .then(data => {
                setUsers(data); // Cập nhật danh sách user
            })
            .catch(error => {
                console.error("Lỗi khi fetch người dùng:", error);
            });
    }, []);

    return (
        <div className="d-flex">
            <SidebarAdmin/>
            <div className="flex-grow-1 p-4 bg-light w-100" style={{minHeight: '100vh'}}>
                <h3 className="mb-2">Users Management</h3>
                <button className="btn btn-sm btn-success me-2 mb-2">Thêm người dùng</button>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Password</th>
                        <th>Email</th>
                        <th>Số Điện Thoại</th>
                        <th>Địa chỉ</th>
                        <th>Chức năng</th>
                    </tr>
                    </thead>
                    <tbody>
                    {users.map((user, index) => (
                        <tr key={index}>
                            <td>{user.id}</td>
                            <td>{user.username}</td>
                            <td>{user.password}</td>
                            <td>{user.email}</td>
                            <td>{user.numberphone}</td>
                            <td>{user.roles}</td>
                            <td>
                                <button className="btn btn-sm btn-warning me-2">Sửa</button>
                                <button className="btn btn-sm btn-danger">Xóa</button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default UsersAdmin;

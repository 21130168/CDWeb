import React, { useEffect, useState } from "react";
import SidebarAdmin from "./SidebarAdmin";

const UsersAdmin = () => {
    const [users, setUsers] = useState([]);
    const [showAddPopup, setShowAddPopup] = useState(false);
    const [showEditPopup, setShowEditPopup] = useState(false);
    const [showDeletePopup, setShowDeletePopup] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [formUser, setFormUser] = useState({
        username: "",
        email: "",
        password: "",
        numberphone: "",
        address: "",
        roles: [] // đây là mảng chuỗi, ví dụ: ["USER"]
    });
    const token = localStorage.getItem("jwtToken");

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = () => {
        fetch("http://localhost:8080/api/user", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((res) => res.json())
            .then((data) => setUsers(data))
            .catch((err) => console.error("Lỗi khi fetch:", err));
    };

    const handleAddClick = () => {
        setFormUser({
            id: "",
            username: "",
            email: "",
            numberphone: "",
            roles: "",
        });
        setShowAddPopup(true);
    };

    const handleEditClick = (user) => {
        setSelectedUser(user);
        setFormUser(user);
        setShowEditPopup(true);
    };

    const handleDeleteClick = (user) => {
        setSelectedUser(user);
        setShowDeletePopup(true);
    };

    const submitAdd = async () => {
        const token = localStorage.getItem("jwtToken");

        try {
            const response = await fetch("http://localhost:8080/api/user/add2", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(formUser)
            });

            if (response.ok) {
                const data = await response.json();
               // alert("Tạo user thành công");
                setShowAddPopup(false);
                fetchUsers();
            } else if (response.status === 409) {
                const error = await response.text();
                alert("Lỗi: " + error); // sẽ hiện "register.email" hoặc "register.username"
            } else {
                alert("Có lỗi xảy ra!");
            }
        } catch (error) {
            console.error("Lỗi khi gửi request:", error);
            alert("Lỗi khi gửi request");
        }
    };

    const submitEdit = () => {
        fetch(`http://localhost:8080/api/user/update/${selectedUser.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(formUser),
        }).then(() => {
            setShowEditPopup(false);
            fetchUsers();
        });
    };

    const submitDelete = () => {
        fetch(`http://localhost:8080/api/user/${selectedUser.id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }).then(() => {
            setShowDeletePopup(false);
            fetchUsers();
        });
    };

    return (
        <div className="d-flex">
            <SidebarAdmin />
            <div className="flex-grow-1 p-4 bg-light w-100" style={{ minHeight: "100vh" }}>
                <h3 className="mb-3">Quản lý người dùng</h3>
                <button className="btn btn-success mb-3" onClick={handleAddClick}>
                    Thêm người dùng
                </button>

                <table className="table table-bordered">
                    <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Tên</th>
                        <th>Email</th>
                        <th>Số điện thoại</th>
                        <th>Địa chỉ</th>
                        <th>Vai trò</th>
                        <th>Chức năng</th>
                    </tr>
                    </thead>
                    <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>{user.numberphone}</td>
                            <td>{user.address}</td>
                            <td>{user.roles}</td>
                            <td>
                                <button className="btn btn-warning btn-sm me-2" onClick={() => handleEditClick(user)}>
                                    Sửa
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={() => handleDeleteClick(user)}>
                                    Xóa
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {/* Popup Thêm */}
            {showAddPopup && (
                <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5>Thêm người dùng</h5>
                            </div>
                            <div className="modal-body">
                                <UserForm formUser={formUser} setFormUser={setFormUser} />
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={() => setShowAddPopup(false)}>Hủy</button>
                                <button className="btn btn-success" onClick={submitAdd}>Thêm</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Popup Sửa */}
            {showEditPopup && (
                <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5>Sửa người dùng</h5>
                            </div>
                            <div className="modal-body">
                                <UserForm formUser={formUser} setFormUser={setFormUser} />
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={() => setShowEditPopup(false)}>Hủy</button>
                                <button className="btn btn-warning" onClick={submitEdit}>Lưu</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Popup Xóa */}
            {showDeletePopup && (
                <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5>Xác nhận xóa</h5>
                            </div>
                            <div className="modal-body">
                                Bạn có chắc chắn muốn xóa người dùng <strong>{selectedUser?.username}</strong>?
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={() => setShowDeletePopup(false)}>Hủy</button>
                                <button className="btn btn-danger" onClick={submitDelete}>Xóa</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const UserForm = ({ formUser, setFormUser }) => (
    <>
        <div className="mb-2">
            <label className="form-label">Tên</label>
            <input
                type="text"
                className="form-control"
                value={formUser.username}
                onChange={(e) => setFormUser({ ...formUser, username: e.target.value })}
            />
        </div>
        <div className="mb-2">
            <label className="form-label">Email</label>
            <input
                type="email"
                className="form-control"
                value={formUser.email}
                onChange={(e) => setFormUser({ ...formUser, email: e.target.value })}
            />
        </div>
        <div className="mb-2">
            <label className="form-label">Số điện thoại</label>
            <input
                type="text"
                className="form-control"
                value={formUser.numberphone}
                onChange={(e) => setFormUser({ ...formUser, numberphone: e.target.value })}
            />
        </div>
        <div className="mb-2">
            <label className="form-label">Mật khẩu</label>
            <input
                type="password"
                className="form-control"
                value={formUser.password}
                onChange={(e) => setFormUser({ ...formUser, password: e.target.value })}
            />
        </div>
        <div className="mb-2">
            <label className="form-label">Địa chỉ</label>
            <input
                type="text"
                className="form-control"
                value={formUser.address}
                onChange={(e) => setFormUser({ ...formUser, address: e.target.value })}
            />
        </div>
        <div className="mb-2">
            <label className="form-label">Vai trò</label>
            <select
                className="form-control"
                value={formUser.roles[0] || ""}
                onChange={(e) => setFormUser({ ...formUser, roles: [e.target.value] })}
            >
                <option value="">-- Chọn vai trò --</option>
                <option value="USER">USER</option>
                <option value="ADMIN">ADMIN</option>
            </select>
        </div>
    </>
);

export default UsersAdmin;

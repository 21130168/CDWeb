import React, { useEffect, useState } from "react";
import SidebarAdmin from "./SidebarAdmin";

const UsersAdmin = () => {
    const [users, setUsers] = useState([]);
    const [showAddPopup, setShowAddPopup] = useState(false);
    const [showEditPopup, setShowEditPopup] = useState(false);
    const [showDeletePopup, setShowDeletePopup] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [formUser, setFormUser] = useState({ id: "", username: "", email: "", numberphone: "", roles: "" });

    const token = localStorage.getItem("jwtToken");

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = () => {
        fetch("http://localhost:8080/api/user", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(error => console.error("Lỗi khi fetch:", error));
    };

    const handleAdd = () => {
        setFormUser({ id: "", username: "", email: "", numberphone: "", roles: "" });
        setShowAddPopup(true);
    };

    const handleEdit = (user) => {
        setSelectedUser(user);
        setFormUser(user);
        setShowEditPopup(true);
    };

    const handleDelete = (user) => {
        setSelectedUser(user);
        setShowDeletePopup(true);
    };

    const submitAdd = () => {
        fetch("http://localhost:8080/api/user", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(formUser)
        })
            .then(() => {
                setShowAddPopup(false);
                fetchUsers();
            });
    };

    const submitEdit = () => {
        fetch(`http://localhost:8080/api/user/${selectedUser.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(formUser)
        })
            .then(() => {
                setShowEditPopup(false);
                fetchUsers();
            });
    };

    const submitDelete = () => {
        fetch(`http://localhost:8080/api/user/${selectedUser.id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(() => {
                setShowDeletePopup(false);
                fetchUsers();
            });
    }, []);
    const handleDelete = async (id) => {
        if (!window.confirm("Bạn có chắc muốn xóa user này không?")) return;

        try {
            const response = await fetch(`http://localhost:8080/api/user/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                alert("Xóa thành công!");
                setUsers(users.filter(user => user.id !== id)); // cập nhật danh sách
            } else {
                alert("Xóa thất bại!");
            }
        } catch (error) {
            console.error("Lỗi khi xóa user:", error);
        }
    };

    return (
        <div className="d-flex">
            <SidebarAdmin />
            <div className="flex-grow-1 p-4 bg-light w-100" style={{ minHeight: "100vh" }}>
                <h3 className="mb-2">Users Management</h3>
                <button className="btn btn-success mb-3" onClick={handleAdd}>Thêm người dùng</button>

                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Tên</th>
                        <th>Email</th>
                        <th>Số điện thoại</th>
                        <th>Vai trò</th>
                        <th>Chức năng</th>
                    </tr>
                    </thead>
                    <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>{user.numberphone}</td>
                            <td>{user.roles}</td>
                            <td>
                                <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(user)}>Sửa</button>
                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(user)}>Xóa</button>
                                <button className="btn btn-sm btn-warning me-2">Sửa</button>
                                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(user.id)}>Xóa</button>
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
                            <div className="modal-header"><h5>Thêm người dùng</h5></div>
                            <div className="modal-body">
                                <FormUser formUser={formUser} setFormUser={setFormUser} />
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
                            <div className="modal-header"><h5>Sửa người dùng</h5></div>
                            <div className="modal-body">
                                <FormUser formUser={formUser} setFormUser={setFormUser} />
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
                            <div className="modal-header"><h5>Xác nhận xóa</h5></div>
                            <div className="modal-body">
                                Bạn có chắc chắn muốn xóa người dùng <strong>{selectedUser?.username}</strong> không?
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

const FormUser = ({ formUser, setFormUser }) => (
    <>
        <div className="mb-2">
            <label className="form-label">Tên</label>
            <input type="text" className="form-control" value={formUser.username}
                   onChange={(e) => setFormUser({ ...formUser, username: e.target.value })} />
        </div>
        <div className="mb-2">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={formUser.email}
                   onChange={(e) => setFormUser({ ...formUser, email: e.target.value })} />
        </div>
        <div className="mb-2">
            <label className="form-label">Số điện thoại</label>
            <input type="text" className="form-control" value={formUser.numberphone}
                   onChange={(e) => setFormUser({ ...formUser, numberphone: e.target.value })} />
        </div>
        <div className="mb-2">
            <label className="form-label">Vai trò</label>
            <input type="text" className="form-control" value={formUser.roles}
                   onChange={(e) => setFormUser({ ...formUser, roles: e.target.value })} />
        </div>
    </>
);

export default UsersAdmin;

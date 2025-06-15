import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Navbar from "../Navigation/navbar";
import Footers from "../Footer/Footers";

const AccountInfo = () => {
    const token = useSelector(state => state.token);
    const currentUser = useSelector(state => state.currentUser);

    const [error, setError] = useState(null);
    const [formUser, setFormUser] = useState({
        id: "",
        username: "",
        email: "",
        numberphone: "",
        address: "",
    });

    useEffect(() => {
        if (currentUser) {
            setFormUser({
                id: currentUser.id || "",
                username: currentUser.username || "",
                email: currentUser.email || "",
                numberphone: currentUser.numberphone || "",
                address: currentUser.address || "",
            });
        }
    }, [currentUser]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormUser(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`http://localhost:8080/api/user/update/${formUser.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(formUser),
            });

            if (response.ok) {
                alert("Cập nhật thành công!");
            } else {
                const message = await response.text();
                setError("Lỗi khi cập nhật: " + message);
            }
        } catch (err) {
            console.error("Lỗi kết nối:", err);
            setError("Không thể kết nối tới máy chủ.");
        }
    };

    return (
        <div>
            <Navbar/>
            <div className="container d-flex justify-content-center align-items-center" style={{minHeight: "100vh"}}>
                <form onSubmit={handleSubmit} className="p-4 border rounded shadow w-100 bg-white" style={{maxWidth: "500px"}}>
                    <h4 className="mb-3 text-center text-dark">Thông tin tài khoản</h4>

                    {error && <div className="alert alert-danger">{error}</div>}

                    <div className="mb-3">
                        <label className="form-label">Tên tài khoản</label>
                        <input
                            type="text"
                            name="username"
                            value={formUser.username}
                            onChange={handleChange}
                            className="form-control"
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formUser.email}
                            onChange={handleChange}
                            className="form-control"
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Số điện thoại</label>
                        <input
                            type="tel"
                            name="numberphone"
                            value={formUser.numberphone}
                            onChange={handleChange}
                            className="form-control"
                            maxLength={10}
                            pattern="[0-9]{10}"
                            title="Số điện thoại phải gồm 10 chữ số"
                            required
                        />
                    </div>


                    <div className="mb-3">
                        <label className="form-label">Nơi ở</label>
                        <input
                            type="text"
                            name="address"
                            value={formUser.address}
                            onChange={handleChange}
                            className="form-control"
                        />
                    </div>


                    <button type="submit" className="btn btn-primary w-100">Cập nhật</button>
                </form>
            </div>
            <hr/>
            <Footers/>
        </div>


    );
};

export default AccountInfo;

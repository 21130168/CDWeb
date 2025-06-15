import React, { useEffect, useState } from 'react';
import SidebarAdmin from "./SidebarAdmin";
import RealTimeClock from "../RealTimeClock/RealTimeClock";

const CategoryAdmin = () => {
    const [categories, setCategories] = useState([]);
    const [showAddPopup, setShowAddPopup] = useState(false);
    const [showEditPopup, setShowEditPopup] = useState(false);
    const [showDeletePopup, setShowDeletePopup] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [newCategory, setNewCategory] = useState('');
    const [editCategoryName, setEditCategoryName] = useState('');
    const [product, setProduct] = useState([]);
    const token = localStorage.getItem("jwtToken");

    useEffect(() => {
        fetchCategories();
    }, []);
    const fetchCategories = () => {
        fetch('http://localhost:8080/api/category')
            .then(res => res.json())
            .then(data => setCategories(data))
            .catch(err => console.error("Lỗi khi fetch danh mục:", err));
    };



    const handleAddCategory = async () => {
        if (!newCategory.trim()) {
            alert("Vui lòng nhập tên danh mục.");
            return;
        }
        try{
            const response = await   fetch('http://localhost:8080/api/category/add', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({category: newCategory})
            })
            if (response.ok) {
                const data = await response.json();
                // alert("Tạo user thành công");

                setShowAddPopup(false);
                fetchCategories();
            } else  {
                const error = await response.text();
                alert( error);
            }
        }catch (error) {
            console.error("Lỗi khi gửi request:", error);
            alert("Lỗi khi gửi request");
        }

    };

    const handleEdit = (category) => {
        setSelectedCategory(category);
        setEditCategoryName(category.category);
        setShowEditPopup(true);
    };

    const handleSaveEdit = () => {
        fetch(`http://localhost:8080/api/category/update/${selectedCategory.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ category: editCategoryName })
        })
            .then(res => res.json())
            .then(data => {
                alert("Cập nhật thành công!");
                setShowEditPopup(false);
                fetchCategories();
            })
            .catch(err => {
                console.error("Lỗi khi sửa:", err);
                alert("Sửa thất bại: " + err.message);
            });
    };

    const handleDelete = (category) => {
        setSelectedCategory(category);
        setShowDeletePopup(true);
    };
    // const fetchCategorie = () => {
    //     fetch('http://localhost:8080/api/category')
    //         .then(response => response.json())
    //         .then(data => setProduct(data))
    //         .catch(error => {
    //             console.error("Lỗi khi fetch danh mục:", error);
    //         });
    // };
    // useEffect(() => {
    //     fetchCategorie();
    // }, []);



    const confirmDelete = () => {
        fetch(`http://localhost:8080/api/category/delete/${selectedCategory.category}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then(() => {
                alert("Xóa thành công!");
                setShowDeletePopup(false);
                fetchCategories(); // Đã cập nhật danh sách mới
            })
            .catch(err => {
                console.error("Lỗi khi xóa:", err);
                alert("Xóa thất bại: " + err.message);
            });
    };


    return (
        <div className="d-flex">
            <SidebarAdmin />
            <div className="flex-grow-1 p-4 bg-light w-100" style={{ minHeight: '100vh' }}>
                <h3 className="text-center text-black">Category Management</h3>
                <div className="d-flex justify-content-between align-items-center">
                    <button className="btn btn-sm btn-success mb-2" onClick={() => setShowAddPopup(true)}>Thêm danh mục</button>
                    <RealTimeClock />
                </div>

                <table className="table table-striped table-bordered w-50">
                    <thead className="table-dark">
                    <tr>
                        <th>Danh mục</th>
                        <th style={{ width: '180px' }}>Chức năng</th>
                    </tr>
                    </thead>
                    <tbody>
                    {categories.map((cat, index) => (
                        <tr key={index}>
                            <td>{cat.category || 'Không có danh mục'}</td>
                            <td>
                                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(cat)}>Sửa</button>
                                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(cat)}>Xóa</button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

                {/* Add Popup */}
                {showAddPopup && (
                    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Thêm danh mục</h5>
                                    <button className="btn-close" onClick={() => setShowAddPopup(false)}></button>
                                </div>
                                <div className="modal-body">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Tên danh mục mới"
                                        value={newCategory}
                                        onChange={(e) => setNewCategory(e.target.value)}
                                    />
                                </div>
                                <div className="modal-footer">
                                    <button className="btn btn-secondary" onClick={() => setShowAddPopup(false)}>Hủy</button>
                                    <button className="btn btn-primary" onClick={handleAddCategory}>Xác nhận</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Edit Popup */}
                {showEditPopup && (
                    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Sửa danh mục</h5>
                                    <button className="btn-close" onClick={() => setShowEditPopup(false)}></button>
                                </div>
                                <div className="modal-body">
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={editCategoryName}
                                        onChange={(e) => setEditCategoryName(e.target.value)}
                                    />
                                </div>
                                <div className="modal-footer">
                                    <button className="btn btn-secondary" onClick={() => setShowEditPopup(false)}>Hủy</button>
                                    <button className="btn btn-warning" onClick={handleSaveEdit}>Lưu</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Delete Popup */}
                {showDeletePopup && (
                    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Xóa danh mục</h5>
                                    <button className="btn-close" onClick={() => setShowDeletePopup(false)}></button>
                                </div>
                                <div className="modal-body">
                                    Bạn có chắc chắn muốn xóa danh mục <strong>{selectedCategory?.category}</strong>?
                                </div>
                                <div className="modal-footer">
                                    <button className="btn btn-secondary" onClick={() => setShowDeletePopup(false)}>Hủy</button>
                                    <button className="btn btn-danger" onClick={confirmDelete}>Xóa</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CategoryAdmin;

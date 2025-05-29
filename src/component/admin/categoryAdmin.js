import React, {useEffect, useState} from 'react';
import SidebarAdmin from "./SidebarAdmin";
import RealTimeClock from "../RealTimeClock/RealTimeClock";
const CategoryAdmin = () => {
    const [product, setProduct] = useState([]);
    const [showAddPopup, setShowAddPopup] = useState(false);
    const [showEditPopup, setShowEditPopup] = useState(false);
    const [showDeletePopup, setShowDeletePopup] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [newCategory, setNewCategory] = useState('');


    const handleEdit = (category) => {
        setSelectedCategory(category);
        setShowEditPopup(true);
    };

    const handleDelete = (category) => {
        setSelectedCategory(category);
        setShowDeletePopup(true);
    };

    const handleAddCategory = () => {
        if (!newCategory.trim()) {
            alert("Vui lòng nhập tên danh mục.");
            return;
        }

        fetch('http://localhost:8080/api/category', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ category: newCategory })
        })
            .then(res => {
                if (!res.ok) {
                    return res.text().then(text => {
                        throw new Error(`Lỗi từ server: ${text}`);
                    });
                }
                return res.json();
            })
            .then(data => {
                alert("Thêm thành công!");
                setProduct(prev => [...prev, data]);
                setShowAddPopup(false);
                setNewCategory('');
            })
            .catch(err => {
                console.error("Lỗi khi thêm:", err);
                alert("Thêm thất bại: " + err.message);
            });
    };





    useEffect(() => {
        // Gọi API lấy danh sách người dùng
        fetch('http://localhost:8080/api/category')
            .then(response => response.json())
            .then(data => {
                setProduct(data); // Cập nhật danh sách user
            })
            .catch(error => {
                console.error("Lỗi khi fetch người dùng:", error);
            });
    }, []);


    return (
        <div className="d-flex">
            <SidebarAdmin/>
            <div className="flex-grow-1 p-4 bg-light w-100" style={{minHeight: '100vh'}}>
                <h3 className="mb-2 text-center text-black">Category Management</h3>
                <div className="d-flex justify-content-between align-items-center">
                    {/*<button className="btn btn-sm btn-success me-2 mb-2" >Thêm danh mục</button>*/}
                    <button className="btn btn-sm btn-success me-2 mb-2" onClick={() => setShowAddPopup(true)}>
                        Thêm danh mục
                    </button>


                    <RealTimeClock></RealTimeClock>
                </div>
                <table className="table table-striped table-bordered w-25 ">
                    <thead className="table-dark">
                    <tr>
                        <th>Danh mục</th>
                        <th style={{width: '180px'}}>Chức năng</th>
                    </tr>
                    </thead>
                    <tbody>
                    {product.map((product, index) => (
                        <tr key={index}>
                            <td>{product.category || 'Không có danh mục'}</td>
                            <td style={{width: '180px'}}>
                                {/*<button className="btn btn-sm btn-warning me-2">Sửa</button>*/}
                                {/*<button className="btn btn-sm btn-danger">Xóa</button>*/}

                                <button className="btn btn-sm btn-warning me-2"
                                        onClick={() => handleEdit(product)}>Sửa
                                </button>
                                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(product)}>Xóa
                                </button>

                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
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

                {showEditPopup && (
                    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Sửa danh mục</h5>
                                    <button className="btn-close" onClick={() => setShowEditPopup(false)}></button>
                                </div>
                                <div className="modal-body">
                                    <input type="text" defaultValue={selectedCategory?.category} className="form-control" />
                                </div>
                                <div className="modal-footer">
                                    <button className="btn btn-secondary" onClick={() => setShowEditPopup(false)}>Hủy</button>
                                    <button className="btn btn-primary">Lưu</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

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
                                    <button className="btn btn-danger">Xóa</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}




            </div>

        </div>
    )


}
export default CategoryAdmin;
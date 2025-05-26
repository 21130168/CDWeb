import React, {useEffect, useState} from 'react';
import SidebarAdmin from "./SidebarAdmin";
import RealTimeClock from "../RealTimeClock/RealTimeClock";
const CategoryAdmin = () => {
    const [product, setProduct] = useState([]);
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
                    <button className="btn btn-sm btn-success me-2 mb-2">Thêm danh mục</button>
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
                                <button className="btn btn-sm btn-warning me-2">Sửa</button>
                                <button className="btn btn-sm btn-danger">Xóa</button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

        </div>
    )


}
export default CategoryAdmin;
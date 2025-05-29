import React, { useEffect, useState } from 'react';
import SidebarAdmin from "./SidebarAdmin";
import RealTimeClock from "../RealTimeClock/RealTimeClock";
import Paginations from "../Navigation/Paginations";

const ProductAdmin = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [products, setProducts] = useState([]);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Lọc sản phẩm theo searchQuery nếu cần
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const startIdx = (currentPage - 1) * itemsPerPage;
    const endIdx = startIdx + itemsPerPage;
    const pageProducts = filteredProducts.slice(startIdx, endIdx);

    const handleSearch = (e) => {
        e.preventDefault();
        setCurrentPage(1); // Reset về trang đầu tiên khi tìm kiếm
    };

    useEffect(() => {
        fetch('http://localhost:8080/api/product')
            .then(response => response.json())
            .then(data => {
                setProducts(data);
            })
            .catch(error => {
                console.error("Lỗi khi fetch sản phẩm:", error);
            });
    }, []);

    const handleInputChange = (e) => {
        setSearchQuery(e.target.value);
    };

    return (
        <div className="d-flex">
            <SidebarAdmin />
            <div className="flex-grow-1 p-4 bg-light w-100" style={{ minHeight: '100vh' }}>
                <h3 className="mb-2 text-center text-black">Product Management</h3>
                <div className="d-flex justify-content-between align-items-center">
                    <button className="btn btn-sm btn-success me-2 mb-2">Thêm sản phẩm</button>
                    <RealTimeClock />
                    <form onSubmit={handleSearch}>
                        <div className="d-flex" style={{ marginRight: '-20px' }}>
                            <input
                                type="text"
                                className="form-control me-2 w-50"
                                placeholder="Nhập từ khóa tìm kiếm..."
                                value={searchQuery}
                                onChange={handleInputChange}
                            />
                            <button type="submit" className="btn btn-primary">
                                <i className="fa fa-search fa-lg d-flex justify-content-center"></i>
                            </button>
                        </div>
                    </form>
                </div>
                <table className="table table-striped table-bordered ">
                    <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Tên sản phẩm</th>
                        <th>Danh mục</th>
                        <th>Hình ảnh</th>
                        <th>Giá</th>
                        <th>Size</th>
                        <th>Màu sắc</th>
                        <th>Mô tả</th>
                        <th>Chức năng</th>
                    </tr>
                    </thead>
                    <tbody>
                    {pageProducts.map((product, index) => (
                        <tr key={index}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.category?.category || 'Không có danh mục'}</td>
                            <td><img src={product.img} style={{ width: "100px", height: "100px" }} alt="product" /></td>
                            <td>{product.price}</td>
                            <td>
                                {Array.isArray(product.sizes)
                                    ? product.sizes.map(size => size.value).join(', ')
                                    : 'Không có size'}
                            </td>
                            <td>
                                {Array.isArray(product.colors)
                                    ? product.colors.map(color => color.name).join(', ')
                                    : 'Không có màu'}
                            </td>
                            <td>{product.description?.split('.')[0] || 'No description available.'}</td>
                            <td>
                                <button className="btn btn-sm btn-warning me-2 mb-2">Sửa</button>
                                <button className="btn btn-sm btn-danger">Xóa</button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
                <Paginations
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={(page) => {
                        if (page >= 1 && page <= totalPages) {
                            setCurrentPage(page);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                        }
                    }}
                />
            </div>
        </div>
    );
};

export default ProductAdmin;

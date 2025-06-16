import React, { useEffect, useState } from 'react';
import SidebarAdmin from "./SidebarAdmin";
import RealTimeClock from "../RealTimeClock/RealTimeClock";
import Paginations from "../Navigation/Paginations";
import axios from "axios";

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
    const [product, setProduct] = useState([]);
    const [showAddPopup, setShowAddPopup] = useState(false);
    const [showEditPopup, setShowEditPopup] = useState(false);
    const [showDeletePopup, setShowDeletePopup] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [newProduct, setNewProduct] = useState({
        id: '',
        name: '',
        category: '',
        imgFiles: [],
        imgPreviews: [],
        price: '',
        sizes: '',
        colors: '',
        description: ''
    });



    const handleEdit = (products) => {
        setSelectedProduct(products);
        setShowEditPopup(true);
    };

    const handleDeleteProduct = (products) => {
        setSelectedProduct(products);
        setShowDeletePopup(true);
    };
    const confirmDeleteProduct = () => {
        if (!selectedProduct || !selectedProduct.id) {
            alert("Không có sản phẩm được chọn để xóa!");
            return;
        }
        const token = localStorage.getItem("jwtToken");

        fetch(`http://localhost:8080/api/product/delete/${selectedProduct.id}`, {
            method: 'DELETE',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        })
            .then(res => {
                if (!res.ok) throw new Error('Xóa thất bại');
                alert('Xóa sản phẩm thành công!');
                setShowDeletePopup(false);
                setProducts(prev => prev.filter(p => p.id !== selectedProduct.id));
                setSelectedProduct(null);
            })
            .catch(err => {
                alert('Lỗi khi xóa sản phẩm: ' + err.message);
            });
    };


    const handleSearch = (e) => {
        e.preventDefault();
        setCurrentPage(1); // Reset về trang đầu tiên khi tìm kiếm
    };

    const handleAddProduct = () => {
        const { id, name, category, imgFile, price, sizes, colors, description } = newProduct;

        if (!id || !name || !category || !imgFile || !price) {
            alert("Vui lòng nhập đầy đủ thông tin và chọn hình ảnh.");
            return;
        }

        const formData = new FormData();
        formData.append("id", newProduct.id);
        formData.append("name", newProduct.name);
        formData.append("category", newProduct.category);
        formData.append("price", newProduct.price);
        formData.append("sizes", newProduct.sizes);
        formData.append("colors", newProduct.colors);
        formData.append("description", newProduct.description);
        formData.append("mainImage", newProduct.mainImage);

// Append ảnh phụ
        newProduct.additionalImages.forEach((file, index) => {
            formData.append(`additionalImages`, file);
        });

        axios.post('/api/product', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });


        fetch("http://localhost:8080/api/product/upload", {
            method: "POST",
            body: formData,
        })
            .then((res) => {
                if (!res.ok) {
                    return res.text().then((text) => {
                        throw new Error(`Lỗi từ server: ${text}`);
                    });
                }
                return res.json();
            })
            .then((data) => {
                alert("Thêm sản phẩm thành công!");
                setProducts(prev => [...prev, data]);
                setShowAddPopup(false);
                setNewProduct({
                    id: '',
                    name: '',
                    category: '',
                    imgFiles: [],
                    imgPreviews: [],
                    price: '',
                    sizes: '',
                    colors: '',
                    description: ''

                });
            })
            .catch((err) => {
                console.error("Lỗi khi thêm sản phẩm:", err);
                alert("Thêm thất bại: " + err.message);
            });
    };

    const handleSaveEdit = () => {

        const productData = {
            name: selectedProduct.name,
            category: selectedProduct.category.category, // hoặc category ID nếu dùng ID
            price: selectedProduct.price,
            sizes: selectedProduct.sizes.map(s => parseInt(s.value)),
            colors: selectedProduct.colors.map(c => c.name),
            description: selectedProduct.description
        };
        console.log(productData.sizes);
        // if (selectedProduct.imgFile) {
        //     formData.append('img', selectedProduct.imgFile);
        // }
        const token = localStorage.getItem("jwtToken");

        fetch(`http://localhost:8080/api/product/update/${selectedProduct.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(productData)
        })
            .then(res => {
                if (!res.ok) throw new Error("Cập nhật thất bại.");
                return res.json();
            })
            .then(() => {
                alert("Cập nhật thành công!");
                setShowEditPopup(false);
                fetchProduct()
            })
            .catch(err => alert(err.message));
    };




    const fetchProduct = () =>  {
        fetch('http://localhost:8080/api/product')
            .then(response => response.json())
            .then(data => {
                setProducts(data);
            })
            .catch(error => {
                console.error("Lỗi khi fetch sản phẩm:", error);
            });
    };
    useEffect(() => {
        fetchProduct();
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
                    <button className="btn btn-sm btn-success me-2 mb-2" onClick={() => setShowAddPopup(true)}>Thêm sản phẩm</button>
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
                <div className="table-responsive">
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
                                <td><img src={product.img} style={{width: "100px", height: "100px"}} alt="product"/>
                                </td>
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
                                <td className="">
                                    <button className="btn btn-sm btn-warning me-2 mb-2"
                                            onClick={() => handleEdit(product)}>Sửa
                                    </button>
                                    <button className="btn btn-sm btn-danger"
                                            onClick={() => handleDeleteProduct(product)}>Xóa
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>


                {showAddPopup && (
                    <div className="modal d-block" style={{backgroundColor: "rgba(0,0,0,0.5)"}}>
                        <div className="modal-dialog modal-lg">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Thêm sản phẩm</h5>
                                    <button className="btn-close" onClick={() => setShowAddPopup(false)}></button>
                                </div>
                                <div className="modal-body">
                                    <div className="row g-3">
                                        {[
                                            {label: "ID", name: "id"},
                                            {label: "Tên sản phẩm", name: "name"},
                                            {label: "Danh mục", name: "category"},
                                            {label: "Giá", name: "price"},
                                            {label: "Size (cách nhau bằng dấu phẩy)", name: "sizes"},
                                            {label: "Màu sắc (cách nhau bằng dấu phẩy)", name: "colors"},
                                        ].map(({label, name}) => (
                                            <div className="col-md-6" key={name}>
                                                <label className="form-label">{label}</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    value={newProduct[name]}
                                                    onChange={(e) =>
                                                        setNewProduct((prev) => ({...prev, [name]: e.target.value}))
                                                    }
                                                />
                                            </div>
                                        ))}

                                        {/* Ô nhập FILE (ảnh) */}
                                        <div className="col-md-6">
                                            <label className="form-label">Hình ảnh (tối đa 4)</label>
                                            <input
                                                type="file"
                                                className="form-control"
                                                accept="image/*"
                                                multiple
                                                onChange={(e) => {
                                                    const files = Array.from(e.target.files).slice(0, 4); // tối đa 4 ảnh
                                                    const previews = files.map((file) => ({
                                                        file,
                                                        preview: URL.createObjectURL(file)
                                                    }));

                                                    setNewProduct((prev) => ({
                                                        ...prev,
                                                        mainImage: previews[0]?.file || null,
                                                        mainPreview: previews[0]?.preview || null,
                                                        additionalImages: previews.slice(1).map((p) => p.file),
                                                        additionalPreviews: previews.slice(1).map((p) => p.preview)
                                                    }));
                                                }}

                                            />

                                            {/* Hiển thị ảnh xem trước */}
                                            {/* Ảnh chính */}
                                            {newProduct.mainPreview && (
                                                <div className="mt-2 mb-2">
                                                    <label>Ảnh chính</label><br />
                                                    <img src={newProduct.mainPreview} alt="Ảnh chính" style={{ width: 100, height: 100, objectFit: 'cover' }} />
                                                </div>
                                            )}

                                            {/* Ảnh phụ */}
                                            {newProduct.additionalPreviews?.length > 0 && (
                                                <div className="d-flex justify-content-start gap-2">
                                                    {newProduct.additionalPreviews.map((src, idx) => (
                                                        <div key={idx} className="text-center">
                                                            <img
                                                                src={src}
                                                                alt={`Ảnh phụ ${idx + 1}`}
                                                                style={{ width: 100, height: 100, objectFit: 'cover', border: '1px solid #ccc' }}
                                                            />
                                                            <div><small>Ảnh phụ {idx + 1}</small></div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                        </div>


                                        {/* Ô MÔ TẢ */}
                                        <div className="col-12">
                                            <label className="form-label">Mô tả</label>
                                            <textarea
                                                className="form-control"
                                                rows="3"
                                                value={newProduct.description}
                                                onChange={(e) =>
                                                    setNewProduct((prev) => ({
                                                        ...prev,
                                                        description: e.target.value,
                                                    }))
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* ---------- FOOTER ---------- */}
                                <div className="modal-footer">
                                    <button className="btn btn-secondary" onClick={() => setShowAddPopup(false)}>
                                        Hủy
                                    </button>
                                    <button className="btn btn-primary" onClick={handleAddProduct}>
                                        Xác nhận
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}


                {showEditPopup && (
                    <div className="modal d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
                        <div className="modal-dialog modal-lg">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Sửa sản phẩm</h5>
                                    <button className="btn-close" onClick={() => setShowEditPopup(false)}></button>
                                </div>
                                <div className="modal-body">
                                    <div className="row g-3">
                                        {/* Tên sản phẩm */}
                                        <div className="col-md-6">
                                            <label className="form-label">Tên sản phẩm</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={selectedProduct?.name || ''}
                                                onChange={(e) =>
                                                    setSelectedProduct((prev) => ({ ...prev, name: e.target.value }))
                                                }
                                            />
                                        </div>

                                        {/* Danh mục */}
                                        <div className="col-md-6">
                                            <label className="form-label">Danh mục</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={selectedProduct?.category?.category || ''}
                                                onChange={(e) =>
                                                    setSelectedProduct((prev) => ({
                                                        ...prev,
                                                        category: { ...prev.category, category: e.target.value }
                                                    }))
                                                }
                                            />
                                        </div>


                                        {/* Giá */}
                                        <div className="col-md-6">
                                            <label className="form-label">Giá</label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                value={selectedProduct?.price || ''}
                                                onChange={(e) =>
                                                    setSelectedProduct((prev) => ({ ...prev, price: e.target.value }))
                                                }
                                            />
                                        </div>

                                        {/* Size */}
                                        <div className="col-md-6">
                                            <label className="form-label">Size (phân cách bằng dấu phẩy)</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={selectedProduct?.sizes?.map(s => s.value).join(', ') || ''}
                                                onChange={(e) => {
                                                    const sizes = e.target.value.split(',').map(s => ({ value: s.trim() }));
                                                    setSelectedProduct((prev) => ({ ...prev, sizes }));
                                                }}
                                            />
                                        </div>

                                        {/* Màu sắc */}
                                        <div className="col-md-6">
                                            <label className="form-label">Màu sắc (phân cách bằng dấu phẩy)</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={selectedProduct?.colors?.map(c => c.name).join(', ') || ''}
                                                onChange={(e) => {
                                                    const colors = e.target.value.split(',').map(c => ({ name: c.trim() }));
                                                    setSelectedProduct((prev) => ({ ...prev, colors }));
                                                }}
                                            />
                                        </div>

                                        {/*/!* Hình ảnh *!/*/}
                                        {/*<div className="col-md-6">*/}
                                        {/*    <label className="form-label">Hình ảnh</label>*/}
                                        {/*    <input*/}
                                        {/*        type="file"*/}
                                        {/*        className="form-control"*/}
                                        {/*        accept="image/*"*/}
                                        {/*        onChange={(e) => {*/}
                                        {/*            const file = e.target.files[0];*/}
                                        {/*            if (file) {*/}
                                        {/*                const preview = URL.createObjectURL(file);*/}
                                        {/*                setSelectedProduct((prev) => ({*/}
                                        {/*                    ...prev,*/}
                                        {/*                    imgFile: file,*/}
                                        {/*                    imgPreview: preview*/}
                                        {/*                }));*/}
                                        {/*            }*/}
                                        {/*        }}*/}
                                        {/*    />*/}
                                        {/*    {selectedProduct?.imgPreview || selectedProduct?.img ? (*/}
                                        {/*        <img*/}
                                        {/*            src={selectedProduct.imgPreview || selectedProduct.img}*/}
                                        {/*            alt="Xem trước"*/}
                                        {/*            className="mt-2"*/}
                                        {/*            style={{ width: "100px", height: "100px", objectFit: "cover" }}*/}
                                        {/*        />*/}
                                        {/*    ) : null}*/}
                                        {/*</div>*/}

                                        {/* Mô tả */}
                                        <div className="col-12">
                                            <label className="form-label">Mô tả</label>
                                            <textarea
                                                className="form-control"
                                                rows="3"
                                                value={selectedProduct?.description || ''}
                                                onChange={(e) =>
                                                    setSelectedProduct((prev) => ({ ...prev, description: e.target.value }))
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="modal-footer">
                                    <button className="btn btn-secondary" onClick={() => setShowEditPopup(false)}>Hủy</button>
                                    <button className="btn btn-primary" onClick={handleSaveEdit}>Lưu</button>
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
                                    <h5 className="modal-title text-danger">Xác nhận xóa sản phẩm</h5>
                                    <button className="btn-close" onClick={() => setShowDeletePopup(false)}></button>
                                </div>
                                <div className="modal-body">
                                    Bạn có chắc chắn muốn xóa sản phẩm
                                    <strong> {selectedProduct?.name}</strong> khỏi hệ thống không?
                                </div>
                                <div className="modal-footer">
                                    <button className="btn btn-secondary" onClick={() => setShowDeletePopup(false)}>Hủy</button>
                                    <button className="btn btn-danger" onClick={confirmDeleteProduct}>Xóa</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}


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

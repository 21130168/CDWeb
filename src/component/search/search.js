import React, { useEffect, useState } from 'react';
import {useLocation, NavLink, useNavigate} from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import Navbar from '../Navigation/navbar';
import Footers from "../Footer/Footers";
import { addCart } from "../../store/Action";

const Search = () => {
    const location = useLocation();
    const query = new URLSearchParams(location.search).get('query');
    const [products, setProduct] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const cartItems = useSelector(state => (state.cart && Array.isArray(state.cart.items)) ? state.cart.items : []);
    const dispatch = useDispatch();

    const [showPopup, setShowPopup] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedQuantity, setSelectedQuantity] = useState(1);

    useEffect(() => {
        if (!query) return;
        const fetchSearchResults = async () => {
            try {
                setLoading(true);
                const response = await fetch(`http://localhost:8080/api/product/search?query=${query}`);
                const data = await response.json();
                setProduct(data);
                setLoading(false);
            } catch (err) {
                setError("Error fetching products");
                setLoading(false);
            }
        };
        fetchSearchResults();
    }, [query]);


    const isInCart = (productId) => {
        return cartItems.some(item => item.id === productId);
    };

    const handlePopUp = (product) => {
        setShowPopup(true);
        setSelectedProduct(product);
        setSelectedColor(null);
        setSelectedSize(null);
        setSelectedQuantity(1);
    };

    const handleClosePopup = () => {
        setShowPopup(false);
    };

    const handleAddToCart = () => {
        if (selectedProduct && selectedColor && selectedSize) {
            dispatch(addCart({
                ...selectedProduct,
                size: selectedSize,
                color: selectedColor,
                quantity: selectedQuantity
            }));
            alert("Đã thêm sản phẩm vào giỏ hàng");
            setShowPopup(false);
        } else {
            alert("Vui lòng chọn đầy đủ kích thước, màu sắc và số lượng");
        }
    };


    return (
        <div>
            <Navbar />
            <h5 className="fs-5 text-center" style={{ marginTop: '130px' }}>
                Kết quả tìm kiếm cho: {query}
            </h5>

            {loading && <p>Đang tải...</p>}
            {error && <p>{error}</p>}
            {!loading && products.length === 0 && <p className="text-center">Không tìm thấy sản phẩm nào.</p>}
            <div className="row">
                {products.map((product) => {
                    const formattedPrice = new Intl.NumberFormat('vi-VN', {
                        style: 'currency',
                        currency: 'VND'
                    }).format(product.price);
                    return (
                        <div key={product.id} className="col-3 col-6 col-sm-6 col-lg-3 pb-lg-2 mb-3">
                            <div className="card ms-3 h-100 border">
                                <div className="bg-image hover-overlay ripple" data-mdb-ripple-color="light">
                                    <NavLink to={`/product/${product.id}`} style={{ display: 'block', overflow: 'hidden' }}>
                                        <img
                                            src={product.img}
                                            alt={product.name}
                                            className="img-fluid w-100"
                                            style={{ transition: 'transform 0.3s ease' }}
                                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.15)'}
                                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                        />
                                    </NavLink>
                                </div>
                                <div className="card-body text-center">
                                    <h5 className="fs-6 h-50">{product.name}</h5>
                                    <div className="d-flex justify-content-center flex-column flex-md-row mt-3">
                                        <p className="fs-5 me-md-1 mb-2 mb-md-0" data-mdb-color="dark" data-mdb-ripple-init="">
                                            {formattedPrice}
                                        </p>
                                        <div className="btn-group shadow-0 flex-column flex-md-row">
                                            <button
                                                type="button"
                                                className={`btn ${isInCart(product.id) ? 'btn-danger' : 'btn-success'} d-flex align-items-center justify-content-center text-center mb-2 mb-md-0 rounded-5 w-100 w-md-auto`}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handlePopUp(product);
                                                }}>
                                                <i className="fa fa-cart-plus me-2" aria-hidden="true"></i>
                                                {isInCart(product.id) ? 'Xóa' : 'Thêm'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Popup modal */}
            {showPopup && selectedProduct && (
                <div className="popup-overlay" style={{
                    position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
                    backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center',
                    zIndex: 9999
                }}>
                    <div className="popup-content bg-white p-4 rounded" style={{ width: '400px' }}>
                        <h5>{selectedProduct.name}</h5>
                        {/* Color options */}
                        <div>
                            <p>Chọn màu sắc:</p>
                            {selectedProduct.colors && selectedProduct.colors.map(color => (
                                <button key={color}
                                        className={`btn btn-sm me-2 ${selectedColor === color ? 'btn-primary' : 'btn-outline-primary'}`}
                                        onClick={() => setSelectedColor(color)}>
                                    {color}
                                </button>
                            ))}
                        </div>
                        {/* Size options */}
                        <div className="mt-3">
                            <p>Chọn kích thước:</p>
                            {selectedProduct.sizes && selectedProduct.sizes.map(size => (
                                <button key={size}
                                        className={`btn btn-sm me-2 ${selectedSize === size ? 'btn-primary' : 'btn-outline-primary'}`}
                                        onClick={() => setSelectedSize(size)}>
                                    {size}
                                </button>
                            ))}
                        </div>
                        {/* Quantity */}
                        <div className="mt-3 d-flex align-items-center">
                            <button className="btn btn-secondary" onClick={() => setSelectedQuantity(q => Math.max(1, q - 1))}>-</button>
                            <input type="number" value={selectedQuantity} onChange={(e) => {
                                const val = Math.max(1, Math.min(9999, parseInt(e.target.value) || 1));
                                setSelectedQuantity(val);
                            }} className="form-control mx-2" style={{width: '60px'}} />
                            <button className="btn btn-secondary" onClick={() => setSelectedQuantity(q => Math.min(9999, q + 1))}>+</button>
                        </div>
                        <div className="mt-3 d-flex justify-content-between">
                            <button className="btn btn-primary" onClick={handleAddToCart}>Thêm vào giỏ</button>
                            <button className="btn btn-danger" onClick={handleClosePopup}>Đóng</button>
                        </div>
                    </div>
                </div>
            )}

            <hr />
            <Footers />
        </div>
    );
};

export default Search;

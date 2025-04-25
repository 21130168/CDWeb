import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import Navbar from '../Navigation/navbar';
import Footers from "../Footer/Footers";
import { addCart } from "../../store/Action";
import { useSelector } from "react-redux";

const Search = () => {
    const [buttonColors, setButtonColors] = useState({});
    const location = useLocation();
    const query = new URLSearchParams(location.search).get('query');
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [inCart, setInCart] = useState(false); // State to track whether the product is in the cart
    const [selectedProduct, setSelectedProduct] = useState(null);
    const currentUser = useSelector(state => state.currentUser);
    const dispatch = useDispatch();

    const [showPopup, setShowPopup] = useState(false);
    const [selectedColor, setSelectedColor] = useState(
        localStorage.getItem("selectedColor") || null
    );
    const [selectedSize, setSelectedSize] = useState(
        localStorage.getItem("selectedSize") || null
    );
    const [selectedQuantity, setQuantity] = useState(() => {
        const savedQuantity = localStorage.getItem('selectedQuantity');
        return savedQuantity ? parseInt(savedQuantity, 10) : 1;
    });

    useEffect(() => {
        localStorage.setItem("selectedColor", selectedColor);
    }, [selectedColor]);

    useEffect(() => {
        localStorage.setItem("selectedSize", selectedSize);
    }, [selectedSize]);

    useEffect(() => {
        localStorage.setItem('selectedQuantity', selectedQuantity);
    }, [selectedQuantity]);

    const handleIncrement = () => {
        setQuantity((prevQuantity) => Math.min(prevQuantity + 1, 9999));
    };

    const handleDecrement = () => {
        setQuantity((prevQuantity) => Math.max(prevQuantity - 1, 1));
    };

    const handleChange = (event) => {
        const value = Math.max(1, Math.min(parseInt(event.target.value, 10) || 1, 9999));
        setQuantity(value);
    };

    const handleColorClick = (tint) => {
        setSelectedColor(tint);
    };

    const handleSizeClick = (size) => {
        setSelectedSize(size);
    };

    const handlePopUp = (product) => {
        setShowPopup(true);
        setSelectedProduct(product);
        setSelectedSize(null);
        setSelectedColor(null);
        setQuantity(1);
    };

    const handleClosePopup = () => {
        setShowPopup(false);
    };

    const handleAddToCart = ({ id, name, img, des, price }, selectedSize, selectedColor, selectedQuantity) => {
        if (selectedColor !== null && selectedSize !== null) {
            dispatch(addCart({ id, name, img, des, price, size: selectedSize, color: selectedColor, quantity: selectedQuantity }));
            alert("Đã thêm sản phẩm vào giỏ hàng");
        } else {
            alert("Vui lòng chọn đầy đủ kích thước, màu sắc và số lượng trước khi thêm vào giỏ hàng");
        }
    };

    useEffect(() => {
        const search = new URLSearchParams(location.search);
        const q = search.get("query");

        const fetchSearchResults = async () => {
            try {
                setLoading(true);
                const response = await fetch(`http://localhost:8080/api/product?search=${q}`);
                const data = await response.json();
                setProducts(data);
                setLoading(false);
            } catch (err) {
                setError("Error fetching products");
                setLoading(false);
            }
        };

        if (q) {
            fetchSearchResults();
        }
    }, [location.search]);

    return (
        <div>
            <Navbar />
            <h5 className="fs-5 text-center " style={{ marginTop: '130px' }}>Kết quả tìm kiếm cho: {query}</h5>
            {loading && <p>Đang tải...</p>}
            {error && <p>{error}</p>}
            <ul>
                <div className="row">
                    {products.map((product) => {
                        const formattedPrice = new Intl.NumberFormat('vi-VN', {
                            style: 'currency',
                            currency: 'VND'
                        }).format(product.price);
                        const buttonColor = buttonColors[product.id] || 'btn-success';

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
                                                    className={`btn ${buttonColor} d-flex align-items-center justify-content-center text-center mb-2 mb-md-0 rounded-5 w-100 w-md-auto`}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handlePopUp(product);
                                                    }}>
                                                    <i className="fa fa-cart-plus me-2" aria-hidden="true"></i>
                                                    {inCart ? 'Xóa' : 'Thêm'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </ul>
            <hr />
            <Footers />
        </div>
    );
};

export default Search;

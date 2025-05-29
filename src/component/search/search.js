import React, { useEffect, useState } from 'react';
import {useLocation, NavLink, useNavigate} from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import Navbar from '../Navigation/navbar';
import Footers from "../Footer/Footers";
import { addCart } from "../../store/Action";
import {t} from "i18next";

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
    // const [selectedQuantity, setSelectedQuantity] = useState(1);

    const currentUser = useSelector(state => state.currentUser);
    const [message, setMessage] = useState("");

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

    const handlePopUp = (product) =>{
        setShowPopup(true);
        setSelectedProduct(product);
        setSelectedSize(null);
        setSelectedColor(null);
        setQuantity(1);
    }

    const handleClosePopup = () => {
        setShowPopup(false);
    };



    const handleAddToCart =async ({id, name, img, price}, selectedSize, selectedColor, selectedQuantity) => {

        console.log(message);
        if (selectedColor !== null && selectedSize !== null) {
            const product = {
                id,
                name,
                img,
                price,
                size: selectedSize,
                color: selectedColor,
                quantity: selectedQuantity
            };
            dispatch(addCart(product));
            const token = localStorage.getItem("jwtToken"); // hoặc từ redux store nếu có
            const user = JSON.parse(sessionStorage.getItem("currentUser")); // chứa userId

            const requestBody = {
                productId: product.id,
                sizeId: selectedSize.id,    // đảm bảo selectedSize là object { id, name }
                colorId: selectedColor.id,  // tương tự, { id, name }
                quantity: selectedQuantity,
                userId: user.id             // hoặc user.userId tuỳ backend
            };
            console.log(selectedSize, product, selectedColor, selectedQuantity);

            try {
                const response = await fetch("http://localhost:8080/api/cart/add", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify(requestBody)
                });

                if (response.ok) {
                    alert("Đã thêm sản phẩm vào giỏ hàng!");
                } else {
                    alert("Không thể thêm sản phẩm vào giỏ hàng!");
                }
            } catch (error) {
                console.error("Lỗi khi thêm vào giỏ hàng:", error);
                alert("Đã xảy ra lỗi.");
            }


            alert("Đã thêm sản phẩm vào giỏ hàng");


        } else {


        }

    };


    useEffect(() => {
        if (selectedSize) {
            localStorage.setItem("selectedSize", JSON.stringify(selectedSize));
        }
    }, [selectedSize]);
    const handleColorClick = (colorObj) => {
        setSelectedColor(colorObj);
    };
    const handleColorClickSize = (sizeObj) => {
        setSelectedSize(sizeObj);
    };


    const [selectedQuantity, setQuantity] = useState(() => {
        const savedQuantity = localStorage.getItem('selectedQuantity');
        return savedQuantity ? parseInt(savedQuantity, 10) : 1;
    });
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

    useEffect(() => {
        if (selectedColor && selectedSize) {
            setMessage("");
        }
    }, [selectedColor, selectedSize]);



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

            {showPopup && selectedProduct && (
                <div id="popup" className="text-center shadow ">
                    <div className="popup-content">
                        <button
                            onClick={() => setShowPopup(false)}
                            style={{
                                position: "absolute",
                                top: "10px",
                                right: "10px",
                                background: "transparent",
                                border: "none",
                                fontSize: "24px",
                                fontWeight: "bold",
                                cursor: "pointer",
                                lineHeight: "1",
                            }}
                            aria-label="Close popup"
                        >
                            &times;
                        </button>
                        <div className="d-flex align-items-center mb-3">
                            <p className="fw-bold mb-0">{t('size')}:</p>
                            <div className="ms-3 d-flex flex-wrap" role="group"
                                 aria-label="Chọn kích thước">
                                {selectedProduct.sizes.map((size) => (
                                    <button
                                        key={size.id}
                                        onClick={() => handleColorClickSize(size)}
                                        className={`btn me-2 mb-2 ${selectedSize?.id === size.id ? "btn-primary" : "btn-outline-dark"}`}
                                    >
                                        {size.value}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Chọn Màu sắc */}
                        <div className="d-flex align-items-center mb-3">
                            <p className="fw-bold mb-0">{t('color')}</p>
                            <div className="ms-3 d-flex flex-wrap" role="group"
                                 aria-label="Chọn màu sắc">
                                {selectedProduct.colors.map((color) => (
                                    <button
                                        key={color.id}
                                        type="button"
                                        className={`btn me-2 mb-2 ${selectedColor?.id === color.id ? "btn-primary" : "btn-outline-dark"}`}
                                        onClick={() => handleColorClick(color)}
                                    >
                                        {color.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="d-flex align-items-center mb-4">
                            <p className="fw-bold mb-0">{t('quantity')}</p>
                            <div className="ms-3 quantity buttons_added">
                                <input type="button" value="-"
                                       className="minus button is-form"
                                       style={{width: '20px', marginRight: '-8px'}}
                                       onClick={handleDecrement}/>
                                <input
                                    type="number"
                                    id="quantity"
                                    className="input-text qty text mx-2"
                                    step="1"
                                    min="1"
                                    max="9999"
                                    name="quantity"
                                    value={selectedQuantity}
                                    title="Số lượng"
                                    inputMode="numeric"
                                    onChange={handleChange}
                                    style={{width: '60px', textAlign: 'center'}}
                                />
                                <input type="button" value="+"
                                       className="plus button is-form"
                                       style={{
                                           width: '20px',
                                           textAlign: 'center',
                                           padding: 0,
                                           marginLeft: '-8px'
                                       }}
                                       onClick={handleIncrement}/>
                            </div>

                        </div>


                        <div className="card-footer d-flex flex-column align-items-center">
                            {message && (
                                <span className="error-mess text-danger mb-2 text-center">
                                                    {message}
                                                </span>
                            )}
                            <button className="custom-button-pl" onClick={(e) => {
                                e.stopPropagation();
                                if (currentUser != null) {
                                    if (selectedSize != null && selectedColor != null) {

                                        handleAddToCart(selectedProduct, selectedSize, selectedColor, selectedQuantity);
                                    } else {
                                        setMessage("Bạn phải chọn màu sắc và kích thước !");
                                    }
                                } else {
                                    setMessage("Bạn phải đăng nhập !");
                                }
                            }}>
                                {t('add')}
                            </button>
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

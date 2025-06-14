import React, { useState, useEffect } from 'react';
import {Link, NavLink} from "react-router-dom";
import {useDispatch} from "react-redux";
import {useSelector } from 'react-redux';
import {addCart, delCart} from "../../store/Action";
import {MDBContainer} from "mdb-react-ui-kit";
import Navbar from "./navbar";
import Footers from "../Footer/Footers";
import flicker from "../Styles/flicker.css";
import axios from "axios";
import {useTranslation} from "react-i18next";
import Paginations from "./Paginations";
import {t} from "i18next";


const Products = ({product}) => {
    const [productList, setProductList] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [productsPerPage] = useState(12); // Số sản phẩm mỗi trang
    const dispatch = useDispatch();

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [currentProducts, setCurrentProducts] = useState([]);
    const totalPages = Math.ceil(productList.length / productsPerPage);

    const cart = useSelector(state => state.cart);
    const currentUser = useSelector(state => state.currentUser);
    const [buttonColors, setButtonColors] = useState({});
    const [message, setMessage] = useState("");

    const { t } = useTranslation();

    useEffect(() => {
        axios.get("http://localhost:8080/api/product")
            .then(response => {
                setProductList(response.data); // Gán dữ liệu vào state
            })
            .catch(error => {
                console.error("Lỗi khi gọi API sản phẩm:", error);
            });
    }, []);

    if(currentUser != null){

        const productsOfCart = cart.products;
    }

    useEffect(() => {
        // Lấy màu sắc từ localStorage khi component được render
        const storedColors = JSON.parse(localStorage.getItem('buttonColors')) || {};
        setButtonColors(storedColors);
    }, []);



    // Lấy dữ liệu từ API
    useEffect(() => {
        axios.get("http://localhost:8080/api/product")
            .then(response => {
                setProductList(response.data);
            })
            .catch(error => {
                console.error("Lỗi khi gọi API sản phẩm:", error);
            });
    }, []);

    // Cập nhật danh sách sản phẩm của trang hiện tại
    useEffect(() => {
        const startIndex = (currentPage - 1) * productsPerPage;
        const endIndex = startIndex + productsPerPage;
        setCurrentProducts(productList.slice(startIndex, endIndex));
    }, [currentPage, productList]);

    const handlePageChange = (page) => {
        if (page < 1 || page > totalPages) return;  // tránh vượt quá giới hạn trang
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };



    //thay doi mau btn


    const [isAddedToCart, setIsAddedToCart] = useState(false);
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
                    alert(t('added'));
                } else {
                    alert("Không thể thêm sản phẩm vào giỏ hàng!");
                }
            } catch (error) {
                console.error("Lỗi khi thêm vào giỏ hàng:", error);
                alert("Đã xảy ra lỗi.");
            }


            //alert("Đã thêm sản phẩm vào giỏ hàng");


        } else {


        }

    };

    const handleRemoveFromCart = (productId) => {
        // Logic để xóa sản phẩm khỏi giỏ hàng
        console.log('Xóa sản phẩm khỏi giỏ hàng', productId);
        alert('Xóa sản phẩm khỏi giỏ hàng');

        // Cập nhật lại trạng thái và localStorage khi sản phẩm bị xóa
        const newColors = { ...buttonColors };
        delete newColors[productId];
        setButtonColors(newColors);
        localStorage.setItem('buttonColors', JSON.stringify(newColors));
    };
    // const [color, setColor] = useState('btn-success');
    // const handleRemoveFromCart = (product) => {
    //     dispatch(delCart(product));
    //     setColor('btn-primary');
    //
    // };



    const changeButtonColor = (productId) => {
        if (buttonColors[productId]) {
            // Nếu nút đã được nhấn, hiển thị thông báo
          //  alert('Sản phẩm này đã có trong giỏ hàng bạn có muốn thêm vào không!');
        } else {
            // Nếu nút chưa được nhấn, thay đổi màu sắc và lưu vào localStorage
            const newColors = {
                ...buttonColors,
                [productId]: 'btn-danger' // Thay đổi màu sắc thành màu
            };
            setButtonColors(newColors);
            localStorage.setItem('buttonColors', JSON.stringify(newColors));
        }
    };
    const [inCart, setInCart] = useState(false); // State để theo dõi sản phẩm có trong giỏ hàng hay không

    const handleToggleCart = () => {
        setInCart(!inCart); // Đảo ngược trạng thái giỏ hàng khi nhấn vào button
    };


    const [showPopup, setShowPopup] = useState(false);
    const handleClosePopup = () => {
        setShowPopup(false);

    };
    const handlePopUp = (product) =>{
        setShowPopup(true);
        setSelectedProduct(product);
        setSelectedSize(null);
        setSelectedColor(null);
        setQuantity(1);
    }
    const [selectedColor, setSelectedColor] = useState(null);

    useEffect(() => {
        if (selectedColor) {
            localStorage.setItem("selectedColor", JSON.stringify(selectedColor));
        }
    }, [selectedColor]);

    const [selectedSize, setSelectedSize] = useState(null);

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
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3">
                {currentProducts.map((product) => {
                    const formattedPrice = new Intl.NumberFormat('vi-VN', {
                        style: 'currency',
                        currency: 'VND'
                    }).format(product.price);
                    const buttonColor = buttonColors[product.id] || 'btn-success'; // Lấy màu sắc từ state hoặc màu mặc định
                    const buttonColor1 = buttonColors[product.id] || 'btn-primary'; // Lấy màu sắc từ state hoặc màu mặc định
                    return (
                        <div key={product.id} className="col-3 col-6 col-sm-6 col-lg-3 pb-lg-2 mb-3">
                            <div className="card ms-3 h-100 border col pb-lg-2 mb-3 product-card w-100">
                                <div className="bg-image hover-overlay ripple" data-mdb-ripple-color="light">
                                    <NavLink to={`/product/${product.id}`}
                                             style={{display: 'block', overflow: 'hidden'}}>
                                        <img
                                            src={product.img}
                                            alt={product.title}
                                            className="img-fluid w-100"
                                            style={{transition: 'transform 0.3s ease'}}
                                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.15)'}
                                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                        />
                                    </NavLink>
                                </div>
                                <div className="text-center">
                                    <h5 className="fs-6 h-50 w-100 mt-lg-1">{product.name}</h5>
                                    <div className="d-flex justify-content-center flex-column flex-md-row mt-3">
                                        <p className="fs-5 me-md-1 mb-2 mb-md-0 "
                                           data-mdb-color="dark" data-mdb-ripple-init="">
                                            {formattedPrice}
                                        </p>
                                        <div className="btn-group shadow-0  flex-column flex-md-row">
                                            <button
                                                type="button"
                                                className={`btn ${buttonColor} d-flex align-items-center justify-content-center text-center mb-2 mb-md-0 rounded-5 w-100 w-md-auto`}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handlePopUp(product);
                                                    // changeButtonColor(product.id); // Đổi màu khi nhấp chuột
                                                    // handleToggleCart(product.id);
                                                    // handleRemoveFromCart(product.id);
                                                }}>
                                                <i className="fa fa-cart-plus me-1" style={{marginLeft:'-10px'}} aria-hidden="true"></i>
                                                <span style={{fontSize: '10px'}}>{inCart ? 'Xóa' : t('add')}</span>
                                                {/*{inCart ? 'Xóa' : t('add')}*/}
                                            </button>
                                        </div>
                                    </div>
                                </div>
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
                                                        setMessage(t('mustSelectColorSize'));
                                                    }
                                                } else {
                                                    setMessage(t('mustLogin'));
                                                }
                                            }}>
                                                {t('add')}
                                            </button>
                                        </div>


                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
            {/*<Paginations></Paginations>*/}

            <div className="d-flex justify-content-center mt-4">
                <nav aria-label="Page navigation example">
                    <ul className="pagination">
                        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                            <button className="page-link"
                                    onClick={() => handlePageChange(currentPage - 1)}>{t('previous')}</button>
                        </li>
                        {Array.from({length: totalPages}, (_, index) => (
                            <li key={index} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
                                <button className="page-link" onClick={() => handlePageChange(index + 1)}>
                                    {index + 1}
                                </button>
                            </li>
                        ))}
                        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                            <button className="page-link"
                                    onClick={() => handlePageChange(currentPage + 1)}>{t('next')}</button>
                        </li>
                    </ul>
                </nav>
            </div>

        </div>
    );
};

export default Products;


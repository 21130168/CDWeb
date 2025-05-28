// src/pages/ProductListDefaultPage.jsx
import React, {useState, useEffect} from "react";
import {MDBContainer, MDBRow, MDBCol} from "mdb-react-ui-kit";
import Navbar from "../../component/Navigation/navbar";
import Footers from "../Footer/Footers";
import "../Styles/ProductListDefaultPage.css";
import {Link} from "react-router-dom";
import {addCart} from "../../store/Action";
import axios from "axios";
import {useDispatch, useSelector} from "react-redux";
import {useTranslation} from "react-i18next";
import Paginations from "../Navigation/Paginations";

function ProductListDefaultPage() {
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedPriceRange, setSelectedPriceRange] = useState("");
    // const [selectedSize, setSelectedSize] = useState("");

    //add to cart
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);

    const [selectSize, setSelectSize] = useState(null);
    const [selectColor, setSelectColor] = useState(null);

    const [filteredProducts, setFilteredProducts] = useState([]);

    const [showPopup, setShowPopup] = useState(false);

    const [selectedProduct, setSelectedProduct] = useState(null);
    const dispatch = useDispatch();
    const [tint, setTint] = useState([]); // hoặc mảng các màu
    const [selectedQuantity, setSelectedQuantity] = useState(1);
    const currentUser = useSelector(state => state.currentUser);

    const { t } = useTranslation();
    const [message, setMessage] = useState("");
    //phan trang
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12;
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const startIdx   = (currentPage - 1) * itemsPerPage;
    const endIdx     = startIdx + itemsPerPage;
    const pageProducts = filteredProducts.slice(startIdx, endIdx);


    const handlePopUp = () => {
        setShowPopup(true);
    };
    const handleClosePopup = () => {
        setShowPopup(false);
    };




    const handleDecrement = () => {
        setSelectedQuantity((prev) => Math.max(1, prev - 1));
    };

    const handleIncrement = () => {
        setSelectedQuantity((prev) => prev + 1);
    };

    const handleChange = (e) => {
        const value = parseInt(e.target.value);
        if (!isNaN(value) && value > 0) {
            setSelectedQuantity(value);
        }
    };
    useEffect(() => {
        if (selectedColor) {
            localStorage.setItem("selectedColor", JSON.stringify(selectedColor));
        }
    }, [selectedColor]);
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

    const handleAddToCart =async ({id, name, img,  price}, selectedSize, selectedColor, selectedQuantity) => {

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
            console.log(selectedSize, product, selectedColor, selectedQuantity);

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

                    alert("Đã thêm sản phẩm vào giỏ hàng");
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
        if (selectedColor && selectedSize) {
            setMessage("");
        }
    }, [selectedColor, selectedSize]);


    useEffect(() => {
        fetch("http://localhost:8080/api/product")
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch((err) => console.error(err));
    }, []);
    useEffect(() => {
        let filtered = products;

        // 1. Category
        if (selectedCategory) {
            filtered = filtered.filter(
                (p) => p.category.category === selectedCategory
            );
        }

        // 2. Price range
        if (selectedPriceRange) {
            filtered = filtered.filter(({price}) => {
                switch (selectedPriceRange) {
                    case "under1m":
                        return price < 1_000_000;
                    case "1m-2m":
                        return price >= 1_000_000 && price <= 2_000_000;
                    case "2m-3m":
                        return price > 2_000_000 && price <= 3_000_000;
                    case "above3m":
                        return price > 3_000_000;
                    default:
                        return true;
                }
            });
        }

        // 3. Size
        if (selectSize) {
            filtered = filtered.filter((p) =>
                p.sizes.some(({value}) => {
                    switch (selectSize) {
                        case "under35":
                            return value < 35;
                        case "35-38":
                            return value >= 35 && value <= 38;
                        case "39-42":
                            return value >= 39 && value <= 42;
                        case "above42":
                            return value > 42;
                        default:
                            return true;
                    }
                })
            );
        }

        setFilteredProducts(filtered);
        setCurrentPage(1);
    }, [products, selectedCategory, selectedPriceRange, selectSize]);




    return (
        <div className="page-wrapper" style={{marginTop: '110px'}}>
            <Navbar/>
            <MDBContainer className="my-5">
                <MDBRow>
                    {/* SIDEBAR – BỘ LỌC */}
                    <MDBCol md="3">
                        <div className="filter-sidebar">
                            {/* CATEGORY */}
                            <h5 className="mb-3 mt-2 fw-bold">{t('category')}</h5>
                            <select
                                className="form-select mb-4"
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                            >
                                <option value="">{t('all')}</option>
                                <option value="Nike">Nike</option>
                                <option value="Adidas">Adidas</option>
                                <option value="Bitis">Bitis</option>
                                <option value="Puma">Puma</option>
                            </select>

                            {/* PRICE */}
                            <h5 className="mb-3 fw-bold">{t('price')}</h5>
                            <div className="d-flex flex-column mb-4" onClick={() => window.scrollTo(0, 0)}>
                                {[
                                    {v: "", label: t('all')},
                                    { v: "under1m", label: t('prices.under1m') },
                                    { v: "1m-2m", label: t('prices.from1to2m') },
                                    { v: "2m-3m", label: t('prices.from2to3m') },
                                    { v: "above3m", label: t('prices.above3m') },
                                ].map(({v, label}) => (
                                    <label key={v} className="form-check mb-2">
                                        <input
                                            type="radio"
                                            className="form-check-input me-2"
                                            name="priceRange"
                                            value={v}
                                            checked={selectedPriceRange === v}
                                            onChange={(e) => setSelectedPriceRange(e.target.value)}
                                        />
                                        {label}
                                    </label>
                                ))}
                            </div>

                            {/* SIZE */}
                            <h5 className="mb-3 fw-bold">{t('size')}</h5>
                            <div className="d-flex flex-column" onClick={() => window.scrollTo(0, 0)}>
                                {[
                                    {v: "", label: t('all')},
                                    {v: "under35", label: t('sizes.under35') },
                                    {v: "35-38", label: t('sizes.from35to38')},
                                    {v: "39-42", label: t('sizes.from39to42')},
                                    {v: "above42", label: t('sizes.above42')},
                                ].map(({v, label}) => (
                                    <label key={v} className="form-check mb-2">
                                        <input
                                            type="radio"
                                            className="form-check-input me-2"
                                            name="sizes"
                                            value={v}
                                            checked={selectSize === v}
                                            onChange={(e) => setSelectSize(e.target.value)}
                                        />
                                        {label}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </MDBCol>

                    {/* PRODUCT LIST */}
                    <MDBCol md="9" style={{marginTop: '-10px'}}>
                        {pageProducts.length === 0 ? (
                            <p style={{marginTop: '50px', textAlign: "center"}}>Không có sản phẩm phù hợp</p>
                        ) : (
                            <MDBRow className="g-4">
                                {pageProducts.map((p) => (
                                    <div className="col-6 col-md-4 col-lg-4" key={p.id}>
                                        <div className="product-card border rounded p-1 h-100">
                                            <Link to={`/product/${p.id}`}><img src={p.img} alt={p.name}
                                                                               className="img-fluid mb-3"/></Link>
                                            <h6 className="fw-bold" style={{fontSize: '14px', height: '30px'}}>{p.name}</h6>
                                            <p className="mb-1">{t('price')}: {p.price.toLocaleString()} ₫</p>
                                            <p className="mb-1">{t('category')}: {p.category.category}</p>
                                            <p className="mb-0">{t('size')}: {p.sizes.map(size => size.value).join(", ")}</p>
                                            <hr/>
                                            <div className="d-flex justify-content-center"
                                                 style={{marginBottom: '-20px', marginTop: '-10px'}}>
                                                <button className="custom-button-pl"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedProduct(p);  // p là sản phẩm đang duyệt map
                                                            setShowPopup(true);
                                                            setSelectedSize(null);   // reset size và màu khi mở popup
                                                            setSelectedColor(null);
                                                            setMessage("");
                                                        }}
                                                >
                                                    {t('add')}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </MDBRow>

                        )}
                    </MDBCol>

                    {showPopup && (
                        <div id="popup" className="popup-overlay w-50">
                            <div className="popup-content  ">
                                {/* Chọn Size */}
                                <button
                                    onClick={() => setShowPopup(false)}
                                    style={{
                                        position: "absolute",
                                        top: "-5px",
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
                                <div className="d-flex align-items-center">
                                    <p className="fw-bold mb-0">{t('size')}: </p>
                                    <div className="ms-3 d-flex flex-wrap" role="group" aria-label="Chọn kích thước">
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
                                <div className="d-flex align-items-center ">
                                    <p className="fw-bold mb-0">{t('color')}: </p>
                                    <div className="ms-3 d-flex flex-wrap" role="group" aria-label="Chọn màu sắc">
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

                                {/* Chọn Số lượng */}
                                <div className="d-flex align-items-center mb-4">
                                    <p className="fw-bold mb-0">{t('quantity')}: </p>
                                    <div className="ms-3 quantity buttons_added">
                                        <input type="button" value="-" className="minus button is-form"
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
                                        <input type="button" value="+" className="plus button is-form"
                                               style={{
                                                   width: '20px',
                                                   textAlign: 'center',
                                                   padding: 0,
                                                   marginLeft: '-8px'
                                               }}
                                               onClick={handleIncrement}/>
                                    </div>
                                </div>

                                {/* Footer với nút Thêm và Đóng */}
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
                </MDBRow>
            </MDBContainer>

            <Paginations
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(page) => {
                    if (page < 1 || page > totalPages) return;
                    setCurrentPage(page);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }}
            />
            <hr/>

            <Footers/>
        </div>
    );
}

export default ProductListDefaultPage;

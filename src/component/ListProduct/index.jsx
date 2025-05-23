// src/pages/ProductListDefaultPage.jsx
import React, {useState, useEffect} from "react";
import {MDBContainer, MDBRow, MDBCol} from "mdb-react-ui-kit";
import Navbar from "../../component/Navigation/navbar";
import Footers from "../Footer/Footers";
import "../Styles/ProductListDefaultPage.css";
import {Link} from "react-router-dom";
import {addCart} from "../../store/Action";
import axios from "axios";
import {useDispatch} from "react-redux";

function ProductListDefaultPage() {
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedPriceRange, setSelectedPriceRange] = useState("");
    // const [selectedSize, setSelectedSize] = useState("");

    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);


    const [filteredProducts, setFilteredProducts] = useState([]);

    const [showPopup, setShowPopup] = useState(false);

    const [selectedProduct, setSelectedProduct] = useState(null);
    const dispatch = useDispatch();
    const [tint, setTint] = useState([]); // hoặc mảng các màu
    const [selectedQuantity, setSelectedQuantity] = useState(1);
    const currentUser = { id: 1, name: "Test" }; // Giả sử bạn có user đăng nhập



    const handlePopUp = () => {
        setShowPopup(true);
    };
    const handleClosePopup = () => {
        setShowPopup(false);
    };


    const handleColorClickSize = (size) => {
        setSelectedSize(size);
    };

    const handleColorClick = (color) => {
        setSelectedColor(color);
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
    const handleAddToCart =async ({id, name, img, des, price}, selectedSize, selectedColor, selectedQuantity) => {

        if (selectedColor !== null && selectedSize !== null) {
            const product = {
                id,
                name,
                img,
                des,
                price,
                size: selectedSize,
                color: selectedColor,
                quantity: selectedQuantity
            };
            dispatch(addCart({
                id, name, img, des, price, size: selectedSize, color: selectedColor, quantity: selectedQuantity
            }));

            try {
                const response = await axios.post('http://localhost:8080/api/cart/add', {
                    username: currentUser.username,
                    product
                });

                if (response.status === 200) {
                    console.log('Thêm sản phẩm vào giỏ hàng thành công');
                    // Các xử lý khác nếu cần
                } else {
                    console.error('Thêm sản phẩm vào giỏ hàng thất bại');
                }
            } catch (error) {
                console.error('Lỗi khi thêm sản phẩm vào giỏ hàng:', error);
            }

            alert("Đã thêm sản phẩm vào giỏ hàng");


        } else {
            alert("Vui lòng chọn đầy đủ kích thước, màu sắc và số lượng trước khi thêm vào giỏ hàng");
        }

    };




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
        if (selectedSize) {
            filtered = filtered.filter((p) =>
                p.sizes.some(({value}) => {
                    switch (selectedSize) {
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
    }, [products, selectedCategory, selectedPriceRange, selectedSize]);


    return (
        <div className="page-wrapper" style={{marginTop: '110px'}}>
            <Navbar/>
            <MDBContainer className="my-5">
                <MDBRow>
                    {/* SIDEBAR – BỘ LỌC */}
                    <MDBCol md="3">
                        <div className="filter-sidebar">
                            {/* CATEGORY */}
                            <h5 className="mb-3 mt-2 fw-bold">Danh mục</h5>
                            <select
                                className="form-select mb-4"
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                            >
                                <option value="">Tất cả</option>
                                <option value="Nike">Nike</option>
                                <option value="Adidas">Adidas</option>
                                <option value="Bitis">Bitis</option>
                                <option value="Puma">Puma</option>
                            </select>

                            {/* PRICE */}
                            <h5 className="mb-3 fw-bold">Khoảng giá</h5>
                            <div className="d-flex flex-column mb-4" onClick={() => window.scrollTo(0, 0)}>
                                {[
                                    {v: "", label: "Tất cả"},
                                    {v: "under1m", label: "Dưới 1.000.000"},
                                    {v: "1m-2m", label: "1.000.000 – 2.000.000"},
                                    {v: "2m-3m", label: "2.000.000 – 3.000.000"},
                                    {v: "above3m", label: "Trên 3.000.000"},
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
                            <h5 className="mb-3 fw-bold">Size</h5>
                            <div className="d-flex flex-column" onClick={() => window.scrollTo(0, 0)}>
                                {[
                                    {v: "", label: "Tất cả"},
                                    {v: "under35", label: "Dưới 35"},
                                    {v: "35-38", label: "35 – 38"},
                                    {v: "39-42", label: "39 – 42"},
                                    {v: "above42", label: "Trên 42"},
                                ].map(({v, label}) => (
                                    <label key={v} className="form-check mb-2">
                                        <input
                                            type="radio"
                                            className="form-check-input me-2"
                                            name="sizes"
                                            value={v}
                                            checked={selectedSize === v}
                                            onChange={(e) => setSelectedSize(e.target.value)}
                                        />
                                        {label}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </MDBCol>

                    {/* PRODUCT LIST */}
                    <MDBCol md="9" style={{marginTop: '-10px'}}>
                        {filteredProducts.length === 0 ? (
                            <p style={{marginTop: '50px', textAlign: "center"}}>Không có sản phẩm phù hợp</p>
                        ) : (
                            <MDBRow className="g-4">
                                {filteredProducts.map((p) => (
                                    <div className="col-6 col-md-4 col-lg-3" key={p.id}>
                                        <div className="product-card border rounded p-1 h-100">
                                            <Link to={`/product/${p.id}`}><img src={p.img} alt={p.name}
                                                                               className="img-fluid mb-3"/></Link>
                                            <h6 className="fw-bold" style={{fontSize: '14px'}}>{p.name}</h6>
                                            <p className="mb-1">Giá: {p.price.toLocaleString()} ₫</p>
                                            <p className="mb-1">Danh mục: {p.category.category}</p>
                                            <p className="mb-0">Size: {p.sizes.map(size => size.value).join(", ")}</p>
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
                                                        }}
                                                >
                                                    Thêm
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
                                    <p className="fw-bold mb-0">Chọn Size:</p>
                                    <div className="ms-3 d-flex flex-wrap" role="group" aria-label="Chọn kích thước">
                                        {selectedProduct.sizes.map((size) => (
                                            <button
                                                key={size.id}
                                                onClick={() => setSelectedSize(size.id)}
                                                className={`btn me-2 mb-2 ${selectedSize === size.id ? "btn-primary" : "btn-outline-dark"}`}
                                            >
                                                {size.value}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Chọn Màu sắc */}
                                <div className="d-flex align-items-center mb-3">
                                    <p className="fw-bold mb-0">Màu sắc:</p>
                                    <div className="ms-3 d-flex flex-wrap" role="group" aria-label="Chọn màu sắc">
                                        {selectedProduct.colors.map((color) => (
                                            <button
                                                key={color.id}
                                                type="button"
                                                className={`btn me-2 mb-2 ${selectedColor === color.id ? "btn-primary" : "btn-outline-dark"}`}
                                                onClick={() => setSelectedColor(color.id)}
                                            >
                                                {color.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Chọn Số lượng */}
                                <div className="d-flex align-items-center mb-4">
                                    <p className="fw-bold mb-0">Số lượng:</p>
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
                                <div className="card-footer d-flex justify-content-center">
                                    <button
                                        className="custom-button-pl" style={{marginBottom: '-10px'}}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (currentUser != null) {
                                                if (selectedSize != null && selectedColor != null) {
                                                    handleAddToCart(selectedProduct, selectedSize, selectedColor, selectedQuantity);
                                                } else {
                                                    alert("Bạn hãy chọn đầy đủ kích thước và màu sắc");
                                                }
                                            } else {
                                                alert("Bạn phải đăng nhập");

                                            }}}
                                    >
                                        Thêm
                                    </button>
                                </div>

                            </div>
                        </div>
                    )}
                </MDBRow>
            </MDBContainer>


            <hr/>


            <Footers/>
        </div>
    );
}

export default ProductListDefaultPage;

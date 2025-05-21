import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {NavLink} from "react-router-dom";

const RandomProductList = () => {
    const [randomProducts, setRandomProducts] = useState([]);

    useEffect(() => {
        const fetchRandomProducts = async () => {
            try {
                const response = await axios.get('http://localhost:8080/api/product/random');
                setRandomProducts(response.data);
            } catch (error) {
                console.error('Lỗi khi gọi API', error);
            }
        };

        fetchRandomProducts();
    }, []);

    return (
        <div className="mb-5">
            <p className="fw-bold fs-5 text-center">CÓ THỂ BẠN CŨNG THÍCH</p>
            <div className="container">
                <div className="row">
                    {randomProducts.map((product) => (
                        <div className="col-3 col-6 col-sm-6 col-lg-3 pb-lg-2 mb-3" key={product.id}>
                            <div className="card ms-3 h-100 border">
                                <div className="bg-image hover-overlay ripple">
                                    <NavLink to={`/product/${product.id}`} style={{ display: 'block', overflow: 'hidden' }}>
                                        <img
                                            src={product.img}
                                            alt={product.name}
                                            className="img-fluid w-100"
                                            style={{ transition: 'transform 0.3s ease' }}
                                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.15)'}
                                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)' }
                                        />
                                    </NavLink>
                                </div>
                                <div className="card-body text-center">
                                    <h5 className="fs-6 h-50">{product.name}</h5>
                                    <div className="d-flex justify-content-center">
                                        <div className="btn-group shadow-0 mt-3 flex-column mb-2" role="group">
                                            <p className="btn btn-outline fs-5 me-md-1 mb-2 mb-md-0">
                                                {product.price.toLocaleString()}₫
                                            </p>
                                            <NavLink to={`/product/${product.id}`} className="w-100 text-center">
                                                <button
                                                    type="button"
                                                    className="btn btn-danger d-flex align-items-center justify-content-center ms-2 mb-2 mb-md-0"
                                                >
                                                    Xem chi tiết
                                                </button>
                                            </NavLink>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RandomProductList;

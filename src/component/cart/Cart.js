import React, { useEffect, useState } from 'react';
import { useDispatch } from "react-redux";
import {Link, useParams} from 'react-router-dom';
import { MDBContainer, MDBRow, MDBCol, MDBCard, MDBCardBody, MDBCardImage, MDBCardTitle, MDBCardText } from 'mdb-react-ui-kit';
import { useSelector } from 'react-redux';
import { delCart, decreasement,increaseCart,selectedProduct} from "../../store/Action";
import Navbar from '../Navigation/navbar';
import Footers from "../Footer/Footers";
import "../Styles/CartInfo.css";
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import {useTranslation} from "react-i18next";

const loadCart=()=>{
    return JSON.parse(localStorage.getItem('cart'))??[];
}
const  loadCurrentUser=() => {
    return JSON.parse(localStorage.getItem('currentUser'));
}

const Cart = () => {
    const dispatch = useDispatch();
    const cart = useSelector(state => state.cart);
    const currentUser = useSelector(state => state.currentUser);
    const navigate = useNavigate();
    const { t } = useTranslation();

    if(currentUser == null){
        return (
        <div className="page-wrapper">
            <Navbar/>
            <div className="" style={{marginTop: '110px'}}>
                <MDBContainer className=""  >
                    <MDBRow className="">
                        <p>{t('youMust')}<Link to="/login">{t('login')}</Link></p>
                    </MDBRow>
                </MDBContainer>
            </div>

            <hr/>
            <Footers></Footers>
        </div>


        );
    }
    const productsOfCart = cart.products;
    const handleRemoveFromCart = async (product) => {
        dispatch(delCart(product));
        const user = JSON.parse(sessionStorage.getItem("currentUser")); // chứa userId
        const token = localStorage.getItem("jwtToken"); // hoặc từ redux store nếu có

        const requestBody = {
            productId: product.id,
            sizeId: product.size.id,    // đảm bảo selectedSize là object { id, name }
            colorId: product.color.id,  // tương tự, { id, name }
            quantity: 1,
            userId: user.id             // hoặc user.userId tuỳ backend
        };
        try {
            const response = await fetch("http://localhost:8080/api/cart/delete", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(requestBody)
            });


            if (response.status === 200) {
                console.log('Xóa sản phẩm thành công');
                // Các xử lý khác nếu cần
            } else {
                console.error('Xóa sản phẩm thất bại');
            }
        } catch (error) {
            console.error('Lỗi khi xóa sản phẩm vào giỏ hàng:', error);
        }

    };

    const handleDecreasement = async (product) => {
        if (product.quantity > 1) {
            dispatch(decreasement(product));
            const user = JSON.parse(sessionStorage.getItem("currentUser")); // chứa userId
            const token = localStorage.getItem("jwtToken"); // hoặc từ redux store nếu có

            const requestBody = {
                productId: product.id,
                sizeId: product.size.id,    // đảm bảo selectedSize là object { id, name }
                colorId: product.color.id,  // tương tự, { id, name }
                quantity: 1,
                userId: user.id             // hoặc user.userId tuỳ backend
            };
            try {
                const response = await fetch("http://localhost:8080/api/cart/decrease", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify(requestBody)
                });

                if (response.status === 200) {
                    console.log('Decrease success');
                    // Các xử lý khác nếu cần
                } else {
                    console.error('Decrease fail');
                }
            } catch (error) {
                console.error('Lỗi:', error);
            }
        }

    };
    const handleIncreasement = async (product) => {
        dispatch(increaseCart(product));
        const user = JSON.parse(sessionStorage.getItem("currentUser")); // chứa userId
        const token = localStorage.getItem("jwtToken"); // hoặc từ redux store nếu có

        const requestBody = {
            productId: product.id,
            sizeId: product.size.id,    // đảm bảo selectedSize là object { id, name }
            colorId: product.color.id,  // tương tự, { id, name }
            quantity: 1,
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
                console.log('Increase success');
                // Các xử lý khác nếu cần
            } else {
                console.error('Increase fail');
            }
        } catch (error) {
            console.error('Lỗi :', error);
        }
    };
    const handleOrder = async (product) => {
        dispatch(selectedProduct(product));
        navigate('/pay');
    };


    return (
        <div className="page-wrapper">
            <Navbar/>
            <MDBContainer className="my-5">
                <MDBRow className="" style={{marginTop:'130px'}}>
                    {productsOfCart.length === 0 ? (
                        <p>{t('cartEmpty')}</p>
                    ) : (
                        productsOfCart.map(product => {
                                const totalPrice = product.price * product.quantity;
                                const formattedPrice = new Intl.NumberFormat('vi-VN', {
                                    style: 'currency',
                                    currency: 'VND'
                                }).format(totalPrice);

                                return (<MDBCol md="4" lg="3"  key={`${product.id}-${product.size.id}-${product.color.id}`}>
                                    <MDBCard className="product-card">
                                        <MDBCardImage src={product.img} alt={product.name} position="top"/>
                                        <MDBCardBody>
                                            {/*<MDBCardTitle className="truncate-name">{product.name}</MDBCardTitle>*/}
                                            <MDBCardTitle className="fs-6 fw-bold pe-2">{product.name}</MDBCardTitle>
                                            {/*<MDBCardText className="truncate-description">{product.des}</MDBCardText>*/}
                                            <div className="detail-product">
                                                <p>{t('color')}: {product.color.name}</p>
                                                <p>{t('price')}: {formattedPrice}</p>
                                                <p>{t('size')}: {product.size.value}</p>

                                            </div>
                                            <div className="container-quantity mt-lg-1">

                                                <button
                                                    className="custom-button-quantity"
                                                    onClick={() => handleDecreasement(product)}>
                                                    -
                                                </button>
                                                <p>{product.quantity}</p>

                                                <button
                                                    className="custom-button-quantity"
                                                    onClick={() => handleIncreasement(product)}
                                                >
                                                    +
                                                </button>

                                                <button
                                                    className="custom-button-remove"
                                                    onClick={() => handleRemoveFromCart(product)}
                                                >
                                                    {t('delete')}
                                                </button>
                                                <button
                                                    className="custom-button-order  "
                                                    onClick={() => handleOrder(product)}
                                                >
                                                    {t('order')}
                                                </button>
                                            </div>

                                        </MDBCardBody>
                                    </MDBCard>
                                </MDBCol>);
                            }
                        )
                    )}
                </MDBRow>
            </MDBContainer>
            <hr/>
            <Footers></Footers>
        </div>


    );

};

export default Cart;


// src/Register.js

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
//import {login,loginSuccess,loginFail} from "../../store/Action";
import {Link, useNavigate} from 'react-router-dom';
import { MDBContainer, MDBRow, MDBCol, MDBCard, MDBCardBody, MDBCardImage, MDBCardTitle, MDBCardText } from 'mdb-react-ui-kit';
import Navbar from "../Navigation/navbar";
import Footers from "../Footer/Footers";
import "../Styles/Register.css"
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import {User} from "../models/User";
import {loginSuccess} from "../../store/Action";
import { useTranslation } from "react-i18next";


const Login = () => {
    const [userForm, setUser] = useState({ username: '', email: '',password: '' });
    const dispatch = useDispatch();
    const logging = useSelector((state) => state.logging);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [messageKey, setMessageKey] = useState(null);

    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const { t, i18n } = useTranslation();

    const handleInvalid = (e) => {
        setCustomValidationMessage(e);

    };

    const handleInput = (e) => {
        setCustomValidationMessage(e);
    };
    const handleInvalid2 = (e) => {
        setCustomValidationMessage2(e);

    };

    const handleInput2 = (e) => {
        setCustomValidationMessage2(e);
    };

    const setCustomValidationMessage = (e) => {
        const validity = e.target.validity;
        //  const value = e.target.value.normalize("NFC");

        if (validity.valid) {
            e.target.setCustomValidity('');
        } else if (validity.valueMissing) {
            e.target.setCustomValidity(t('form.required'));
        } else if (validity.tooShort) {
            e.target.setCustomValidity(t('form.short'));

        }else  if (validity.typeMismatch) {
            e.target.setCustomValidity(t('form.email'));
        }
        else {
            e.target.setCustomValidity('');
        }
    };
    const setCustomValidationMessage2 = (e) => {
        const validity = e.target.validity;
        //  const value = e.target.value.normalize("NFC");

        if (validity.valid) {
            e.target.setCustomValidity('');
        } else if (validity.valueMissing) {
            e.target.setCustomValidity(t('form.required'));
        } else if (validity.tooShort) {
            e.target.setCustomValidity(t('form.passwordShort'));

        } else {
            e.target.setCustomValidity('');
        }
    };
    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser((prevUser) => ({ ...prevUser, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
      //  dispatch(login(user));
        try {
            const response = await fetch("http://localhost:8080/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: userForm.username,
                    password: userForm.password,
                }),
            });
            if (response.ok) {
                const data = await response.json(); // Lấy response trả về
                const { token, user,cart,email } = data;

                const userInfo = {
                    ...user,
                    token
                };

                // Lưu token vào localStorage
             //   localStorage.setItem('user', JSON.stringify(userInfo));
                localStorage.setItem("jwtToken", data.token);
                localStorage.setItem("email", data.email);
              //  localStorage.setItem("cart", JSON.stringify(cart));
                dispatch(loginSuccess(user, cart));
             //   alert("Đăng nhập thành công!");
                setMessage(t(data.message));
                //dispatch(loginSuccess(user, cart));
                navigate('/'); // Redirect tới trang dashboard
            } else {
              //  alert("Đăng nhập thất bại!");
                const errorKey = await response.text();
                setMessageKey(errorKey);
            }
        } catch (error) {
            if (error.response && error.response.data) {
                setMessage(error.response.data.message);
            } else {
             //   setMessage('Đăng nhập thất bại. Vui lòng thử lại.');
            }
        }
    };



    return (
        <div className="page-wrapper">
            <Navbar/>
        <MDBContainer className="my-5">
            <div className="container-register content1">
                <div className="text1">
                    <div className="float-start position-absolute d-flex" style={{width:'650px', height:'300px', marginTop: '14px', marginLeft: '5px'}}>
                        <img className="w-100 h-100" src="https://file.hstatic.net/1000230642/collection/banner-x-shoes_9b30016f237d41ffafa1e6016541b544.jpg" alt=""/>
                    </div>
                    <div className="float-end text-black" style={{ width:'360px', marginTop:'10px'}}>
                        <h2 className="text-center text-uppercase text-reset">{t('login')}</h2>
                        <div className="ms-5">
                            <form onSubmit={handleSubmit}>
                                <div>
                                    <label className="d-flex">{t('username')}</label>
                                    <input
                                        minLength={5}
                                        required
                                        type="text"
                                        name="username"
                                        value={userForm.username}
                                        onChange={handleChange}
                                        onInvalid={handleInvalid}
                                        onInput={handleInput}
                                        title={"Nhập username"}
                                        style={{border: '1px solid'}}
                                    />
                                </div>

                                <div style={{position: "relative"}}>
                                    <label className="d-flex">{t('password')}</label>
                                    <input
                                        minLength={8}
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={userForm.password}
                                        onChange={handleChange}
                                        onInvalid={handleInvalid2}
                                        onInput={handleInput2}
                                        style={{paddingRight: "40px"}}
                                        title={"Nhập password "}
                                        required
                                    />
                                    <i
                                        className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}
                                        onClick={() => setShowPassword(!showPassword)}
                                        style={{
                                            position: "absolute",
                                            top: "70%",
                                            right: "38px",
                                            transform: "translateY(-50%)",
                                            cursor: "pointer",
                                            fontSize: "16px",
                                            color: "#555"
                                        }}
                                        title={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                                    ></i>
                                </div>


                                <button className="button-submit" type="submit">
                                    {t('login')}
                                </button>
                                {message && <p className="error-mess mt-1">{message}</p>}
                                {messageKey && <p className="error-mess mt-1">{t(messageKey)}</p>}

                                <br/>
                                <p style={{textAlign: "center", marginTop: '2px'}}>
                                    <Link to="/forgot-password" className="register-link">{t('forgetPsw')}</Link>
                                </p>
                                <p style={{textAlign: 'center', marginTop: '-12px', marginLeft: '-15px'}}>
                                    {t('newToShop')} <Link to="/register" className="register-link">{t('register')} </Link>
                                </p>
                            </form>
                        </div>

                    </div>
                </div>

            </div>
        </MDBContainer>
            <hr/>
            <Footers></Footers>
        </div>

    );
};

export default Login;

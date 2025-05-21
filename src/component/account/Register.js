import React, { useState } from 'react';
//import { useDispatch, useSelector } from 'react-redux';
//import {registerSuccess,registerFail,register} from "../../store/Action";
 import {Link, useNavigate} from 'react-router-dom';
 import { MDBContainer, MDBRow, MDBCol, MDBCard, MDBCardBody, MDBCardImage, MDBCardTitle, MDBCardText } from 'mdb-react-ui-kit';
 import Navbar from "../Navigation/navbar";
 import Footers from "../Footer/Footers";
 import "../Styles/Register.css"
import { useTranslation } from "react-i18next";

const Register = () => {
    // const [username, setUsername] = useState('');
    // const [email, setEmail] = useState('');
    // const [password, setPassword] = useState('');
    // const [numberphone, setNumberphone] = useState('');
    // const [address, setAddress] = useState('');
    //
    const { t, i18n } = useTranslation();

    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        numberphone: "",
        address: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        const {  username, password, email,numberphone,address } = formData;

        try {
            const response = await fetch("http://localhost:8080/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ username, email, password, numberphone,address }),
            });

            if (response.ok) {
                setMessage('Đăng ký thành công!');
                navigate('/login');
                alert("Đăng ký thành công!");

            } else {
                const errorData = await response.text();
                setMessage(errorData);
            }
        } catch (error) {
            console.error("Lỗi kết nối tới API:", error);
            alert("Lỗi khi kết nối tới API.");
        }
    };

    return (
        <div className="page-wrapper">
                        <Navbar/>
            <MDBContainer className="my-5">
                <div className="container-register content1"
                     style={{ height:'500px'}}>
                    <div className="text1"  >
                        <div className="float-start position-absolute d-flex"
                             style={{width:'650px', height:'450px',marginTop: '14px', marginLeft: '5px'}}>
                            <img className="w-100 h-100"
                                 src="https://insieutoc.vn/wp-content/uploads/2021/03/poster-quang-cao-giay-bitis-1536x1029.jpg"
                                 alt=""/>
                        </div>
                        <div className="float-end text-black font-weight-bold" style={{ width:'360px'}}>
                            <h2 className="text-center text-uppercase mt-1">{t('register')}</h2>
                            <div className="ms-5">

                                <form onSubmit={handleRegister}>
                                    <div>
                                        <label>{t('username')}</label>
                                        <input minLength={5}
                                               name="username"
                                               type="text"
                                               value={formData.username}
                                               onChange={handleChange}
                                               title={"Nhập UserName"}
                                        />
                                    </div>
                                    <div className="email-container">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            title={"Nhập địa chỉ email"}
                                            required
                                        />
                                    </div>
                                    <div className="">
                                        <label>{t('numberPhone')}</label>
                                        <input
                                            type="text"
                                            name="numberphone"
                                            value={formData.numberphone}
                                            onChange={handleChange}
                                            title={"Nhập số điện thoại"}
                                        />
                                    </div>
                                    <div className="">
                                        <label>{t('address')}</label>
                                        <input
                                            type="text"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                            title={"Nhập địa chỉ"}
                                        />
                                    </div>

                                    <div style={{position: "relative"}}>
                                        <label className="">{t('password')}</label>
                                        <input
                                            minLength={8}
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            style={{paddingRight: "40px"}}
                                            title={"Nhập password"}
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


                                    <button className="button-submit" type="submit">{t('register')}</button>
                                    {/*{message && <p>{message}</p>}*/}
                                    {message && <p className="error-mess">{message}</p>}
                                    <p className="text-center mt-3">
                                        {t('haveAccount')} <Link to="/login" className="register-link">{t('login')} </Link>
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

export default Register;


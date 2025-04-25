import React, { useState } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import {registerSuccess,registerFail,register} from "../../store/Action";
 import {Link, useNavigate} from 'react-router-dom';
 import { MDBContainer, MDBRow, MDBCol, MDBCard, MDBCardBody, MDBCardImage, MDBCardTitle, MDBCardText } from 'mdb-react-ui-kit';
 import Navbar from "../Navigation/navbar";
 import Footers from "../Footer/Footers";
 import "../Styles/Register.css"
const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);


    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/api/register', {
                username,
                email,
                password,
            });
            setMessage('Đăng ký thành công!');
            navigate('/login');

            alert("Đăng ký thành công!");
        }  catch (error) {
            if (error.response && error.response.data) {
                setMessage(error.response.data.message);
            } else {
                setMessage('Đăng ký thất bại. Vui lòng thử lại.');
            }
        }
    };

    return (
        <div className="page-wrapper">
                        <Navbar/>
            <MDBContainer className="my-5">
                <div className="container-register content1">
                    <div className="text1">
                        <div className="float-start position-absolute d-flex"
                             style={{width:'650px', height:'300px',marginTop: '14px', marginLeft: '5px'}}>
                            <img className="w-100 h-100"
                                 src="https://bizweb.dktcdn.net/100/449/472/themes/854535/assets/banner1.jpg?1731575865034"
                                 alt=""/>
                        </div>
                        <div className="float-end text-black font-weight-bold" style={{ width:'360px'}}>
                            <h2 className="text-center text-uppercase mt-1">Register</h2>
                            <div className="ms-5">

                                <form onSubmit={handleRegister}>
                                    <div>
                                        <label>Username</label>
                                        <input minLength={5}
                                               type="text"
                                               value={username}
                                               onChange={(e) => setUsername(e.target.value)}
                                               title={"Nhập UserName"}
                                        />
                                    </div>
                                    <div className="email-container">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            title={"Nhập địa chỉ email"}
                                        />
                                    </div>

                                    <div style={{position: "relative"}}>
                                        <label className="">Password</label>
                                        <input
                                            minLength={8}
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            style={{paddingRight: "40px"}}
                                            title={"Nhập password"}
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


                                    <button className="button-submit" type="submit">Đăng ký</button>
                                    {/*{message && <p>{message}</p>}*/}
                                    {message && <p className="error-mess">{message}</p>}
                                    <p className="text-center mt-3">
                                        Bạn đã có tài khoản ? <Link to="/login" className="register-link">Đăng
                                        nhập </Link>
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


import React, {useState, useEffect} from 'react';
import ReactImageMagnify from 'react-image-magnify';
import { useParams } from 'react-router-dom';
import Navbar from "../Navigation/navbar";
import Footers from "../Footer/Footers";
import { FaTimes } from 'react-icons/fa';
import {useDispatch, useSelector} from "react-redux";
import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import { MDBPopover, MDBPopoverBody, MDBPopoverHeader, MDBBtn } from 'mdb-react-ui-kit';
import {NavLink} from "react-router-dom";
import 'font-awesome/css/font-awesome.min.css';
import {Carousel} from "react-bootstrap";
import {addCart} from "../../store/Action";
import '@fortawesome/fontawesome-free/css/all.min.css';
import {flicker} from "../Styles/flicker.css"
import axios from "axios";




const ProductDetails = () => {

    const { id } = useParams();
    const [product, setProduct] = useState([null]);
    const [loading, setLoading] = useState(false);
    const [buttonColors, setButtonColors] = useState({});

    const cart = useSelector(state => state.cart);
    const currentUser = useSelector(state => state.currentUser);
    const imageIndex = 1; // ví dụ lấy ảnh thứ 2
    // const selectedImage = product.additionalImages[imageIndex];

    if(currentUser != null){
        const productsOfCart = cart.products;
    }
    useEffect(() => {
        // Lấy màu sắc từ localStorage khi component được render
        const storedColors = JSON.parse(localStorage.getItem('buttonColors')) || {};
        setButtonColors(storedColors);
    }, []);

    const changeButtonColor = (productId) => {
        if (buttonColors[productId]) {
            // Nếu nút đã được nhấn, hiển thị thông báo
            alert('Sản phẩm này đã có trong giỏ hàng bạn có muốn thêm vào không!');
        } else {
            // Nếu nút chưa được nhấn, thay đổi màu sắc và lưu vào localStorage
            const newColors = {
                ...buttonColors,
                [productId]: 'btn-primary' // Thay đổi màu sắc thành màu
            };
            setButtonColors(newColors);
            localStorage.setItem('buttonColors', JSON.stringify(newColors));
        }
    };
    const [products, setProducts] = useState([]);
      useEffect(() => {
        if (id) {
            getProduct(id);
        } else {
            console.error("ID sản phẩm không hợp lệ");
        }
    }, [id]);

    const getProduct = async (id) => {
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:8080/api/product/${id}`);
            const data = await res.json();

            if (!res.ok) throw new Error(data.message || "Sản phẩm không tồn tại");

            setProduct(data);
        } catch (err) {
            console.error("Lỗi khi lấy dữ liệu sản phẩm:", err.message);
        } finally {
            setLoading(false);
        }
    };




    const Loading = () => {
        return (

            <>
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </>
        );
    }

    const ShowProducts = () => {
        const [showPopover, setShowPopover] = useState(false);
        const formattedPrice = new Intl.NumberFormat('vi-VN',{style:'currency',currency:'VND'}).format(product.price);
        const displayedProducts = products.slice(0, 8);
        const shuffleArray = (array) => {
            let shuffledArray = array.slice(); // Tạo một bản sao của mảng gốc
            for (let i = shuffledArray.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
            }
            return shuffledArray;
        };
        const randomProducts = shuffleArray(products).slice(0, 4);

        const [selectedImage, setSelectedImage] = useState(product.img);

        const handleImageClick = (image) => {
            setSelectedImage(image);
        };
        const [selectedQuantity, setQuantity] = useState(() => {
            // Lấy giá trị ban đầu từ localStorage, nếu không có thì mặc định là 1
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
        const dispatch = useDispatch();

        const [buttonColors, setButtonColors] = useState({});

        const [selectedColor, setSelectedColor] = useState(null);

        const [selectedSize, setSelectedSize] = useState(null);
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

        const [comments, setComments] = useState([]);
        const [commentText, setCommentText] = useState('');

        const handleCommentChange = (e) => {
            setCommentText(e.target.value);
        };

        const handleCommentSubmit = (e) => {
            e.preventDefault();
            if (commentText.trim() !== '') {
                setComments([...comments, commentText]);
                setCommentText('');
            }
        };
        const [rating, setRating] = useState(0); // Đảm bảo bạn đã khai báo state rating tại đây

        const handleClick = (index) => {
            setRating(index + 1);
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

                    console.log(requestBody);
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
                alert("Vui lòng chọn đầy đủ kích thước, màu sắc và số lượng trước khi thêm vào giỏ hàng");
            }

        };
        const [showPopup, setShowPopup] = useState(false);
        const handleClosePopup = () => {
            setShowPopup(false);
            setSelectedSize(null);
            setSelectedColor(null);
            setQuantity(1);
        };
        const handlePopUp = () =>{
            setShowPopup(true);

        }

        


        return(
          <><Navbar></Navbar><>'
              <div className="col-md-4 mt-3">
                  <div className="d-flex justify-content-center" style={{borderBottom: '1px solid', width: '100%'}}>
                      <ReactImageMagnify
                          {...{
                              smallImage: {
                                  alt: product.name,
                                  isFluidWidth: true,
                                  src: selectedImage,
                                  sizes: '(max-width: 576px) 100vw, (max-width: 768px) 50vw, 400px',
                              },
                              largeImage: {
                                  src: selectedImage,
                                  width: 1200,
                                  height: 1200,
                              },
                              enlargedImagePosition: 'over',
                          }}
                          style={{
                              border: '1px solid black',
                              height: '100%',
                              maxHeight: '500px',
                              maxWidth: '500px',
                              width: '100%'
                          }}
                          className="magnify-cursor"
                      />


                      {/*<img src={selectedImage} alt={product.name}*/}
                      {/*     height="400px" width="400px"*/}
                      {/*     className="border border-1"/>*/}
                  </div>

                  <div className="mt-2 d-flex justify-content-center">
                      {Array.isArray(product.additionalImages) && product.additionalImages.map((image, index) => (
                          <img key={index} src={image} alt={`${product.name} ${index + 1}`}
                               style={{width: '100px', margin: '5px', border: '1px solid black'}}
                               onClick={() => handleImageClick(image)}/>
                      ))}
                  </div>
              </div>


              <div className="col-md-7 ms-5 mt-5 ">
                  <h1 className="fw-bold">{product.name}</h1>
                  {/*<p className="lead">*/}
                  {/*    Rating{product.rating && product.rating.rate}*/}
                  {/*    <i className="fa fa-star"></i>*/}
                  {/*</p>*/}
                  <div>
                      <ul className="rating d-flex list-unstyled " data-mdb-rating-init>
                          <li><i className="fa fa-star fa-sm text-warning me-2" title="Bad"></i></li>
                          <li><i className="fa fa-star fa-sm text-warning me-2" title="Poor"></i></li>
                          <li><i className="fa fa-star fa-sm text-warning me-2" title="OK"></i></li>
                          <li><i className="fa fa-star fa-sm text-warning me-2" title="Good"></i></li>
                          {/*<li><i className="fa fa-star fa-sm text-warning" title="Excellent"></i></li>*/}
                      </ul>
                  </div>
                  <div className="d-flex">
                      <h5 className="fw-bold d-flex">Giá bán: <p className="ms-1 blink"
                                                                 style={{color: 'red'}}>{formattedPrice}</p>
                      </h5>
                      <div className="ms-3">
                          <h5 className="fw-bold">Thương hiệu: {product.category?.category} </h5>
                      </div>
                  </div>


                  <div className="">
                      <div className="d-flex">
                          <p className="fw-bold mt-2">Màu Sắc</p>
                          <div className="ms-4" role="group" aria-label="First group">
                              {Array.isArray(product.colors) && product.colors.map((color, index) => (
                                  <button
                                      key={index}
                                      type="button"
                                      className={`btn ${selectedColor?.id === color.id ? "btn-white" : "btn-outline-secondary"} me-2`}
                                      onClick={() => handleColorClick(color)}
                                  >
                                      {color.name}
                                  </button>
                              ))}
                          </div>
                      </div>

                      <div className="d-flex align-items-center mb-2">
                          <p className="fw-bold mb-0 me-3">Chọn Size</p>
                          {Array.isArray(product.sizes) && product.sizes.map((size, index) => (
                              <button
                                  key={index}
                                  type="button"
                                  className={`btn btn-sm ${selectedSize?.id === size.id ? "btn-primary" : "btn-outline-secondary"} me-2`}
                                  onClick={() => handleColorClickSize(size)}
                              >
                                  {size.value}
                              </button>
                          ))}
                      </div>


                      <div className="" style={{marginLeft: '-16px'}}>
                          <div className="quantity buttons_added d-flex">
                              <p className="fw-bold mt-2 ms-3 me-4">Số lượng</p>
                              <input style={{width: '25px', height: '30px'}} type="button" value="-"
                                     className="minus button is-form"
                                     onClick={handleDecrement}/>
                              <input style={{marginLeft: '-1px', width: '40px', height: '30px', textAlign: 'center'}}
                                     type="number"
                                     id="quantity" className="input-text qty text" step="1"
                                     min="1" max="9999" name="quantity" value={selectedQuantity} title="SL" size="4"
                                     inputMode="numeric" onChange={handleChange}/>
                              <input style={{marginLeft: '0px', width: '25px', height: '30px'}} type="button" value="+"
                                     className="plus button is-form"
                                     onClick={handleIncrement}/>
                          </div>
                          <NavLink to="">
                              <button type="button"
                                      className="btn btn-danger d-flex align-items-center ms-2 mb-2 mb-md-0"
                                      data-mdb-color="dark" data-mdb-ripple-init="" onClick={(e) => {
                                  e.stopPropagation();
                                  if (currentUser != null) {
                                      if (selectedSize != null && selectedColor != null) {
                                          handleAddToCart(product, selectedSize, selectedColor, selectedQuantity);
                                      } else {
                                          alert("Bạn hãy chọn đầy đủ kích thước và màu sắc");
                                      }
                                  } else {
                                      alert("Bạn cần đăng nhập")
                                  }

                                  changeButtonColor(product.id)
                              }}>
                                  <i className="fa fa-cart-plus me-2" aria-hidden="true"></i> Thêm vào giỏ hàng

                              </button>
                          </NavLink>


                      </div>
                      <div style={{
                          marginTop: "20px",
                          position: 'relative',
                          display: 'inline-block',
                          cursor: 'pointer',
                          color: 'red'
                      }}>
                          <MDBPopoverBody
                              onClick={() => setShowPopover(!showPopover)}
                          ><span className="blink"><i
                              className="fa fa-bookmark-o me-2 "></i>Hướng dẫn chọn size giày</span>
                              {showPopover && (
                                  <div style={{zIndex: 1, marginTop: '-10px', width: '500px', position: 'relative'}}>
                                      <MDBPopoverBody className="">
                                          <FaTimes
                                              style={{float: 'right', cursor: 'pointer', marginRight: '110px'}}
                                              onClick={() => setShowPopover(false)}
                                          />
                                          <img className="img-fluid"
                                               src="https://cdn.duvis.vn/post/xem-ki-huong-dan-ve-size-giay-312358.jpeg"
                                               alt=""
                                          />
                                      </MDBPopoverBody>
                                  </div>
                              )}
                          </MDBPopoverBody>
                      </div>

                      <div>
                          <span><i className="fa fa-phone me-1"></i>  Hotline: 0973 711 868</span><br/>
                          <span><i className="fa fa-undo me-2"></i>Đổi hàng 30 ngày, bảo hành 6 tháng</span><br/>
                          <span><i className="fa fa-truck me-2"></i>Miễn phí giao hàng với đơn từ 1.000.000Đ</span>
                      </div>
                      {/*<hr/>*/}
                  </div>
              </div>
              <hr/>
              <div className="fs-5 ">
                  <p className="fw-bold">Thông tin</p>
                  <div className="d-flex">
                      <p className="fw-bold mt-2">Màu Sắc: </p>
                      {Array.isArray(product.colors) && product.colors.map((color, index) => (
                          <p className="mt-2 ms-3 pe-2" key={index}>{color.name}</p>
                      ))}
                  </div>

                  <div className="d-flex">
                      <p className="fw-bold">Size:</p>
                      {Array.isArray(product.sizes) && product.sizes.map((size, index) => (
                          <p className="ms-3 pe-2" key={index}>{size.value}</p>
                      ))}
                  </div>
                  <p className="fw-bold">Mô tả</p>
                  <div className="container">
                      <div className="row">
                          <div className="col-12 col-lg-8 mb-3" style={{marginLeft: '-60px'}}>
                              {Array.isArray(product.description) &&
                                  product.description.map((description, index) => (
                                      <p className="ms-3" key={index}>
                                          {description}
                                      </p>
                                  ))}
                              <p className="ms-3">{product.description}</p>
                          </div>
                          <div className="col-12 col-lg-4">
                              <img
                                  src={product.img}
                                  className="img-fluid"
                                  alt=""
                                  style={{maxWidth: '100%', height: 'auto'}}
                              />
                          </div>
                      </div>

                      <div className="row mt-3">
                          <div className="col-12 col-lg-6">
                              {selectedImage && (
                                  <img
                                      src={selectedImage}
                                      alt={`${product.name} ${imageIndex + 1}`}
                                      className="img-fluid mb-3"
                                      style={{ width: '100%', maxHeight: '500px' }}
                                  />
                              )}
                          </div>

                          {/*<div className="col-12 col-lg-6">*/}
                          {/*    {Array.isArray(product.descriptionImgL) &&*/}
                          {/*        product.descriptionImgL.map((descriptionImgL, index) => (*/}
                          {/*            <img*/}
                          {/*                key={index}*/}
                          {/*                src={descriptionImgL}*/}
                          {/*                alt={`${product.name} ${index + 1}`}*/}
                          {/*                className="img-fluid mb-3"*/}
                          {/*                style={{width: '100%', maxHeight: '500px'}}*/}
                          {/*            />*/}
                          {/*        ))}*/}
                          {/*</div>*/}


                          <div className="col-12 col-lg-6">
                              {Array.isArray(product.descriptionImgR) &&
                                  product.descriptionImgR.map((descriptionImgR, index) => (
                                      <img
                                          key={index}
                                          src={descriptionImgR}
                                          alt={`${product.name} ${index + 1}`}
                                          className="img-fluid mb-3"
                                          style={{width: '100%', maxHeight: '500px'}}
                                      />
                                  ))}
                              <div>
                                  <p className="text-danger">Shop Shoes cam kết</p>
                                  <p className="fw-bold">{product.name} CHÍNH HÃNG 100%.</p>
                                  <p>Phát hiện hàng Fake đền tiền gấp 2 lần giá sản phẩm.</p>
                                  <p>
                                      Shop Shoes miễn phí giao hàng toàn quốc (với đơn hàng từ 500.000 vnđ).
                                  </p>
                                  <p>
                                      Đổi hàng trong 30 ngày. (Áp dụng với sản phẩm chưa sử dụng, nguyên
                                      vẹn như khi nhận hàng)
                                  </p>
                                  <p className="text-danger">Cách thức mua hàng</p>
                                  <p>
                                      Khách hàng MUA HÀNG tại các showroom hoặc trên website{' '}
                                      <a href="">https://Shop Shoes.vn</a> hoặc gọi
                                      điện tới Hotline: <span className="blink">0982.997.698</span> để được
                                      tư vấn.
                                  </p>
                              </div>
                          </div>
                      </div>
                  </div>

              </div>
              <hr/>
              <div>
                  <div>
                      <h5 className="fw-bold fs-5 text-center">Bình luận và đánh giá </h5>
                  </div>
                  <div className="d-flex mt-3">
                      <div className="me-3 w-100">
                          <h5 className="fw-bold">Bình luận:</h5>
                          {comments.length > 0 ? (
                              comments.map((comment, index) => (
                                  <div key={index} className="border p-2 mb-2 mt-5">
                                      {comment}
                                  </div>
                              ))
                          ) : (
                              <p>Chưa có bình luận nào.</p>
                          )}
                      </div>
                      <div className="w-100">
                          <div className="d-flex">
                              <h5 className="fw-bold me-3">Đánh giá:</h5>
                              <ul className="rating "
                                  style={{
                                      listStyle: 'none',
                                      display: 'flex',
                                      margin: '0',
                                      padding: '0',
                                      cursor: 'pointer'
                                  }}
                                  data-mdb-rating-init="">
                                  {[...Array(5)].map((star, index) => {
                                      return (
                                          <li key={index} className="me-3">
                                              <i
                                                  className={`fa-star fa-sm ${
                                                      index < rating ? 'fas text-warning' : 'far text-primary'
                                                  }`}
                                                  title={
                                                      index === 0
                                                          ? 'Bad'
                                                          : index === 1
                                                              ? 'Poor'
                                                              : index === 2
                                                                  ? 'OK'
                                                                  : index === 3
                                                                      ? 'Good'
                                                                      : 'Excellent'
                                                  }
                                                  onClick={() => handleClick(index)}
                                                  style={{cursor: 'pointer'}}
                                              ></i>
                                          </li>
                                      );
                                  })}
                              </ul>
                          </div>
                          <form onSubmit={handleCommentSubmit}>
                              <div className="mb-3">
                                  <label htmlFor="comment" className="form-label fw-bold">Viết bình luận của
                                      bạn:</label>
                                  <textarea
                                      id="comment"
                                      className="form-control w-100"
                                      rows="3"
                                      value={commentText}
                                      onChange={handleCommentChange}
                                  ></textarea>
                              </div>
                              <button type="submit" className="btn btn-primary mb-2 float-end">Gửi bình luận</button>
                          </form>
                      </div>
                  </div>
              </div>
              <hr/>
              <div className="mb-5">
                  <p className="fw-bold fs-5 text-center">CÓ THỂ BẠN CŨNG THÍCH</p>
                  <div className="container">
                      <div className="row">
                          {randomProducts.map((product) => (
                              <div className="col-3 col-6 col-sm-6 col-lg-3 pb-lg-2 mb-3" key={product.id}>
                                  <div className="card ms-3 h-100 border">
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
                                      <div className="card-body text-center">
                                          <h5 className=" fs-6 h-50">{product.name}</h5>
                                          <div className="d-flex justify-content-center">
                                              <div className="btn-group shadow-0 mt-3 flex-column"
                                                   role="group"
                                                   aria-label="Basic example">
                                                  <p className="btn btn-outline fs-5 me-md-1 mb-2 mb-md-0"
                                                     data-mdb-color="dark" data-mdb-ripple-init="">{formattedPrice}
                                                  </p>
                                                  <NavLink to={`/product/${product.id}`} className="w-100 text-center">
                                                      <button type="button"
                                                              className="btn btn-danger d-flex align-items-center justify-content-center ms-2 mb-2 mb-md-0"
                                                              data-mdb-color="dark" data-mdb-ripple-init="">Xem chi tiết
                                                          {/*<i className="fa fa-cart-plus me-2" aria-hidden="true"></i>*/}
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
              <hr/>

          </>

              <Footers></Footers></>
        )
    }


    return (
        <>
            <div className="row justify-content-center">
                {loading ? <Loading/> : <ShowProducts/>}
            </div>

        </>
    );

}
export default ProductDetails;
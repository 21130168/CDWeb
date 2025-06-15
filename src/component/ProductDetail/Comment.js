import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {useParams} from "react-router-dom";
import {useTranslation} from "react-i18next";
import {useSelector} from "react-redux";

const Comment = () => {
    const { id: productId } = useParams();
    const { t } = useTranslation();
    // const [product, setProduct] = useState([null]);
    const [product, setProduct] = useState(null);
    const currentUser = useSelector(state => state.currentUser);
    const [comments, setComments] = useState([]);
    const [commentText, setCommentText] = useState('');
    const [editingCommentId, setEditingCommentId] = useState(null);
    const [editedText, setEditedText] = useState('');
    const [editedRating, setEditedRating] = useState(0);
    const [message, setMessage] = useState("");
    // const [selectedImage, setSelectedImage] = useState(product.img);
    const [selectedImage, setSelectedImage] = useState(null);


    useEffect(() => {
        fetch(`http://localhost:8080/api/comment/product/${productId}`)
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch comments');
                return res.json();
            })
            .then(data => setComments(data))
            .catch(err => console.error(err));
    }, [productId]);

    const [visibleCount, setVisibleCount] = useState(3);
    const handleLoadMore = () => {
        setVisibleCount((prev) => prev + 3);
    };
    const handleCommentChange = (e) => {
        setCommentText(e.target.value);
    };

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        const user = JSON.parse(sessionStorage.getItem("currentUser"));
        if (!user) {
            alert("Vui lòng đăng nhập để gửi bình luận."); // hoặc dùng toast, modal, v.v.
            return;
        }

        if (commentText.trim() !== '') {

            // const user = JSON.parse(sessionStorage.getItem("currentUser")); // chứa userId
            const token = localStorage.getItem("jwtToken"); // hoặc từ redux store nếu có
            const commentRequest = {
                userId: user.id,       // thay bằng user id đang đăng nhập
                productId: productId, // thay bằng id sản phẩm hiện tại
                commentText: commentText,
                rating: rating               // giả sử bạn có rating từ state
            };
            console.log(commentRequest);
            try {
                const response = await fetch('http://localhost:8080/api/comment/add', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(commentRequest)
                });

                if (response.ok) {
                    const data = await response.json();
                    console.log(data);
                    setComments(prev => [data, ...prev]); // Thêm comment mới vào danh sách
                    setCommentText('');
                } else {
                    console.error("Submit failed", response.status);
                }
            } catch (error) {
                console.error("Error submitting comment:", error);
            }

        }
    };
    const [rating, setRating] = useState(0); // Đảm bảo bạn đã khai báo state rating tại đây
    useEffect(() => {
        console.log("Rating updated:", rating);
    }, [rating]);

    const handleClick = (index) => {
        const newRating = index + 1;
        setRating(prev => (prev === newRating ? 0 : newRating));

    };
    const handleEdit = (comment) => {
        setEditingCommentId(comment.id);
        setEditedText(comment.commentText);
        setEditedRating(comment.rating);
    };
    const handleSaveEdit = async (comment) => {
        const token = localStorage.getItem("jwtToken");

        try {
            const response = await fetch(`http://localhost:8080/api/comment/update/${comment.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    commentText: editedText,
                    rating: editedRating
                })
            });

            if (response.ok) {
                const updated = await response.json();
                setComments(prev =>
                    prev.map(c => c.id === comment.id ? updated : c)
                );
                setEditingCommentId(null);
            } else {
                alert("Chỉnh sửa thất bại.");
            }
        } catch (err) {
            console.error("Lỗi khi chỉnh sửa:", err);
        }
    };

    const handleDelete = async (comment) => {
        const confirmed = window.confirm("Bạn có chắc muốn xóa bình luận?");
        const token = localStorage.getItem("jwtToken"); // hoặc từ redux store nếu có
        console.log(comment);
        if (confirmed) {
            await fetch(`http://localhost:8080/api/comment/delete/${comment.id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });
            setComments(prev => prev.filter(c => c.id !== comment.id));
        }
    };

    return (
        <div>
            <div>
                <h5 className="fw-bold fs-5 text-center">{t('review.title')} </h5>
            </div>
            <div className="d-flex mt-3">
                <div className="me-3 w-100">
                    <h5 className="fw-bold">{t("review.commentLabel")}</h5>
                    {comments.length > 0 ? (
                        <>
                            {comments.slice(0, visibleCount).map((comment, index) => (
                                <div key={index} className="border p-2 mb-2 mt-2 position-relative">
                                    {comment.userName === currentUser?.username && (
                                        <div className="position-absolute top-0 end-0 mt-2 me-2">
                                            <div className="dropdown">
                                                <i
                                                    className="fas fa-ellipsis-v text-muted"
                                                    role="button"
                                                    id={`dropdownMenu${index}`}
                                                    data-bs-toggle="dropdown"
                                                    aria-expanded="false"
                                                ></i>
                                                <ul className="dropdown-menu" aria-labelledby={`dropdownMenu${index}`}>
                                                    <li>
                                                        <button className="dropdown-item"
                                                                onClick={() => handleEdit(comment)}>
                                                            Chỉnh sửa
                                                        </button>
                                                    </li>
                                                    <li>
                                                        <button className="dropdown-item text-danger"
                                                                onClick={() => handleDelete(comment)}>
                                                            Xóa
                                                        </button>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    )}

                                    <p className="mb-1 fw-bold">{comment.userName}</p>

                                    {editingCommentId === comment.id ? (
                                        <>
                                            {/* Rating input */}
                                            <div className="mb-2 d-flex align-items-center">
                                                {[...Array(5)].map((_, i) => (
                                                    <i
                                                        key={i}
                                                        className={`fa-star fa-sm me-1 ${i < editedRating ? 'fas text-warning' : 'far text-secondary'}`}
                                                        style={{cursor: 'pointer'}}
                                                        onClick={() => setEditedRating(i + 1)}
                                                    ></i>
                                                ))}
                                            </div>

                                            {/* Text input */}
                                            <textarea
                                                className="form-control mb-2"
                                                rows="2"
                                                value={editedText}
                                                onChange={(e) => setEditedText(e.target.value)}
                                            />

                                            {/* Buttons */}
                                            <div className="text-end">
                                                <button className="btn btn-success btn-sm me-2"
                                                        onClick={() => handleSaveEdit(comment)}>
                                                    Lưu
                                                </button>
                                                <button className="btn btn-secondary btn-sm"
                                                        onClick={() => setEditingCommentId(null)}>
                                                    Hủy
                                                </button>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="mb-1 d-flex align-items-center">
                                                {[...Array(5)].map((_, i) => (
                                                    <i
                                                        key={i}
                                                        className={`fa-star fa-sm me-1 ${i < comment.rating ? 'fas text-warning' : 'far text-secondary'}`}
                                                    ></i>
                                                ))}
                                                <small className="text-muted ms-3">{comment.createdAt}</small>
                                            </div>
                                            <p className="mb-1">{comment.commentText}</p>
                                        </>
                                    )}
                                </div>

                            ))}

                            {/* Nút "Xem thêm" chỉ hiện nếu còn comment để xem */}
                            {visibleCount < comments.length && (
                                <div className="text-center">
                                    <button className="btn btn-link p-0" onClick={handleLoadMore}>
                                        {t("review.loadMore")}
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <p>{t("review.noComment")}.</p>
                    )}
                </div>

                <div className="w-100">
                    <div className="d-flex">
                        <h5 className="fw-bold me-3">{t('review.ratingLabel')}</h5>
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
                            <label htmlFor="comment" className="form-label fw-bold">{t('review.writeComment')}:</label>
                            <textarea
                                id="comment"
                                className="form-control w-100"
                                rows="3"
                                value={commentText}
                                onChange={handleCommentChange}
                            ></textarea>
                        </div>
                        <button type="submit"
                                className="btn btn-primary mb-2 float-end">{t('review.sendComment')}</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Comment;

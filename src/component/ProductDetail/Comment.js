import React, {useEffect, useState} from 'react';
import axios from 'axios';
import {NavLink} from 'react-router-dom';

const Comment = ({productId}) => {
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

    return (
        <div>
            <div>
                <h5 className="fw-bold fs-5 text-center">Bình luận và đánh giá </h5>
            </div>
            <div className="d-flex mt-3">
                <div className="me-3 w-100">
                    <h5 className="fw-bold">Bình luận:</h5>
                    {comments.length > 0 ? (
                        comments.map((comment, index) => (
                            <div key={index} className="border p-2 mb-2">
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
    );
};

export default Comment;

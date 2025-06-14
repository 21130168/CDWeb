import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {useParams} from "react-router-dom";

const Comment = () => {
    const { id } = useParams();
    const [comments, setComments] = useState([]);
    const [commentText, setCommentText] = useState('');
    const [rating, setRating] = useState(0);
    const [loading, setLoading] = useState(false);

    const fetchComments = async () => {
            try {
                const { data } = await axios.get(`http://localhost:8080/api/product/${id}`);
                setComments(data.comments || []);
            } catch (err) {
                console.error('Failed to fetch comments', err);
            }
        };


    /** Tải lần đầu & mỗi khi productId đổi */
    useEffect(() => {
        if (id) fetchComments();
    }, [id]);

    /** Submit bình luận */
    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (commentText.trim() === '' || rating === 0) return;

        try {
            setLoading(true);
            await axios.post('http://localhost:8080/api/comment', {
                id,
                commentText,
                rating,
            });
            setCommentText('');
            setRating(0);
            await fetchComments(); // refresh list
        } catch (err) {
            console.error('Failed to post comment', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h5 className="fw-bold fs-5 text-center">Bình luận và đánh giá</h5>

            <div className="d-flex mt-3">
                {/* Cột hiển thị bình luận */}
                <div className="me-3 w-100">
                    <h5 className="fw-bold">Bình luận:</h5>
                    {comments.length > 0 ? (
                        comments.map((c) => (
                            <div key={c.id} className="border p-2 mb-2">
                                <strong>{'★'.repeat(c.rating)}</strong> {/* in số sao */}
                                <div>{c.commentText}</div>
                                <small className="text-muted">
                                    {new Date(c.createdAt).toLocaleString()}
                                </small>
                            </div>
                        ))
                    ) : (
                        <p>Chưa có bình luận nào.</p>
                    )}
                </div>

                {/* Cột gửi bình luận */}
                <div className="w-100">
                    <div className="d-flex">
                        <h5 className="fw-bold me-3">Đánh giá:</h5>
                        <ul
                            className="rating"
                            style={{
                                listStyle: 'none',
                                display: 'flex',
                                margin: 0,
                                padding: 0,
                                cursor: 'pointer',
                            }}
                        >
                            {[...Array(5)].map((_, index) => (
                                <li key={index} className="me-3">
                                    <i
                                        className={`fa-star fa-sm ${
                                            index < rating ? 'fas text-warning' : 'far text-primary'
                                        }`}
                                        onClick={() => setRating(index + 1)}
                                    ></i>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <form onSubmit={handleCommentSubmit}>
                        <div className="mb-3">
                            <label htmlFor="comment" className="form-label fw-bold">
                                Viết bình luận của bạn:
                            </label>
                            <textarea
                                id="comment"
                                className="form-control w-100"
                                rows="3"
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn btn-primary mb-2 float-end"
                            disabled={loading || commentText.trim() === '' || rating === 0}
                        >
                            {loading ? 'Đang gửi…' : 'Gửi bình luận'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Comment;

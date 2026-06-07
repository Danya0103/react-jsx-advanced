import React, { useState, useEffect } from 'react';

function ReviewForm({ onAddReview, editingReview, onUpdateReview }) {
    const [rating, setRating] = useState(5);
    const [text, setText] = useState('');

    useEffect(() => {
        if (editingReview) {
            setRating(editingReview.rating);
            setText(editingReview.text);
        } else {
            setRating(5);
            setText('');
        }
    }, [editingReview]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        if (editingReview) {
            onUpdateReview({ ...editingReview, rating: Number(rating), text });
        } else {
            onAddReview({ id: Date.now(), rating: Number(rating), text });
        }

        setText('');
        setRating(5);
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>Рейтинг:</label>
            <select value={rating} onChange={(e) => setRating(e.target.value)}>
                <option value="1">1 Зірка</option>
                <option value="2">2 Зірки</option>
                <option value="3">3 Зірки</option>
                <option value="4">4 Зірки</option>
                <option value="5">5 Зірок</option>
            </select>

            <textarea
                placeholder="Ваш відгук..."
                rows="3"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <button type="submit" className="btn-primary">
                {editingReview ? "Оновити відгук" : "Залишити відгук"}
            </button>
        </form>
    );
}

export default ReviewForm;
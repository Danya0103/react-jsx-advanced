import React from 'react';

function ReviewList({ reviews, onEdit }) {
    return (
        <div style={{ marginTop: '20px' }}>
            {reviews.length === 0 ? <p>Відгуків ще немає</p> : null}
            {reviews.map(review => (
                <div key={review.id} className="review-item">
                    <div className="stars">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</div>
                    <p>{review.text}</p>
                    <button className="btn-warning" onClick={() => onEdit(review)}>Редагувати</button>
                </div>
            ))}
        </div>
    );
}

export default ReviewList;
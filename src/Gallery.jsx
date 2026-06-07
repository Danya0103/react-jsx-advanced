import React, { useState } from 'react';

function Gallery({ categories, items }) {
    const [selectedCategory, setSelectedCategory] = useState('Всі');

    const filteredItems = selectedCategory === 'Всі'
        ? items
        : items.filter(item => item.category === selectedCategory);

    return (
        <div>
            <div className="gallery-menu">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className="btn-primary"
                        style={{ opacity: selectedCategory === cat ? 1 : 0.6 }}
                        onClick={() => setSelectedCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="gallery-grid">
                {filteredItems.map(item => (
                    <div key={item.id} className="gallery-card">
                        <img src={item.url} alt={item.title} />
                        <p><b>{item.title}</b></p>
                        <p style={{ color: '#888', fontSize: '12px' }}>{item.category}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Gallery;
import React, { useState } from 'react';
import './App.css';
import ContactForm from './ContactForm';
import ContactList from './ContactList';
import Gallery from './Gallery';
import ReviewForm from './ReviewForm';
import ReviewList from './ReviewList';

function App() {
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);

  const galleryCategories = ['Всі', 'Природа', 'Міста', 'Тварини'];
  const galleryItems = [
    { id: 1, category: 'Природа', title: 'Ліс', url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400' },
    { id: 2, category: 'Міста', title: 'Нью-Йорк', url: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400' },
    { id: 3, category: 'Тварини', title: 'Кіт', url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400' },
    { id: 4, category: 'Природа', title: 'Гори', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400' },
    { id: 5, category: 'Міста', title: 'Париж', url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400' }
  ];

  const [reviews, setReviews] = useState([]);
  const [editingReview, setEditingReview] = useState(null);

  const handleAddContact = (newContact) => setContacts([...contacts, newContact]);
  const handleDeleteContact = (id) => {
    setContacts(contacts.filter(c => c.id !== id));
    if (editingContact?.id === id) setEditingContact(null);
  };
  const handleUpdateContact = (updated) => {
    setContacts(contacts.map(c => c.id === updated.id ? updated : c));
    setEditingContact(null);
  };

  const handleAddReview = (newReview) => setReviews([...reviews, newReview]);
  const handleUpdateReview = (updated) => {
    setReviews(reviews.map(r => r.id === updated.id ? updated : r));
    setEditingReview(null);
  };

  return (
      <div className="container">
        <h2>Лабораторна робота: Компоненти та Стани</h2>

        <div className="section">
          <h3>1️⃣ Інтерактивна форма контактів</h3>
          <ContactForm
              onAddContact={handleAddContact}
              editingContact={editingContact}
              onUpdateContact={handleUpdateContact}
          />
          <ContactList
              contacts={contacts}
              onDelete={handleDeleteContact}
              onEdit={setEditingContact}
          />
        </div>

        <div className="section">
          <h3>2️⃣ Галерея з фільтрацією</h3>
          <Gallery categories={galleryCategories} items={galleryItems} />
        </div>

        <div className="section">
          <h3>3️⃣ Рейтинг товару та відгуки</h3>
          <ReviewForm
              onAddReview={handleAddReview}
              editingReview={editingReview}
              onUpdateReview={handleUpdateReview}
          />
          <ReviewList reviews={reviews} onEdit={setEditingReview} />
        </div>
      </div>
  );
}

export default App;
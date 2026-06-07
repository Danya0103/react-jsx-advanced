import React, { useState, useEffect } from 'react';

function ContactForm({ onAddContact, editingContact, onUpdateContact }) {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (editingContact) {
            setName(editingContact.name);
            setPhone(editingContact.phone);
            setEmail(editingContact.email);
        } else {
            setName('');
            setPhone('');
            setEmail('');
        }
        setErrors({});
    }, [editingContact]);

    const validate = () => {
        const newErrors = {};
        if (!name.trim()) newErrors.name = "Ім'я обов'язкове";
        if (!phone.trim()) {
            newErrors.phone = "Телефон обов'язковий";
        } else if (!/^\+?[0-9]{10,14}$/.test(phone.trim())) {
            newErrors.phone = "Некоректний формат телефону";
        }
        if (!email.trim()) {
            newErrors.email = "Email обов'язковий";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Некоректний Email";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        const contactData = { name, phone, email };

        if (editingContact) {
            onUpdateContact({ ...editingContact, ...contactData });
        } else {
            onAddContact({ id: Date.now(), ...contactData });
        }

        setName('');
        setPhone('');
        setEmail('');
        setErrors({});
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Ім'я"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            {errors.name && <div className="error-text">{errors.name}</div>}

            <input
                type="text"
                placeholder="Телефон (напр. 0971234567)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
            />
            {errors.phone && <div className="error-text">{errors.phone}</div>}

            <input
                type="text"
                placeholder="Електронна пошта"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <div className="error-text">{errors.email}</div>}

            <button type="submit" className={editingContact ? "btn-success" : "btn-primary"}>
                {editingContact ? "Зберегти зміни" : "Додати контакт"}
            </button>
        </form>
    );
}

export default ContactForm;
import React from 'react';

function ContactList({ contacts, onDelete, onEdit }) {
    return (
        <div style={{ marginTop: '20px' }}>
            {contacts.length === 0 ? <p>Список контактів порожній</p> : null}
            {contacts.map(contact => (
                <div key={contact.id} className="contact-item">
                    <h4>{contact.name}</h4>
                    <p>📞 {contact.phone}</p>
                    <p>✉️ {contact.email}</p>
                    <button className="btn-warning" onClick={() => onEdit(contact)}>Редагувати</button>
                    <button className="btn-danger" onClick={() => onDelete(contact.id)}>Видалити</button>
                </div>
            ))}
        </div>
    );
}

export default ContactList;
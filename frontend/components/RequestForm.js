import { useState } from 'react';
import axios from 'axios';

export default function RequestForm({ defaultItemTitle }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState(null);

  const submit = async () => {
    try {
      const res = await axios.post('http://localhost:4000/api/requests', { name, phone, city, comment, item_title: defaultItemTitle });
      setMessage(res.data.message || 'Дякуємо!');
    } catch (err) {
      setMessage('Помилка відправки');
    }
  };

  return (
    <div style={{ maxWidth: 480 }}>
      <h3>Ви залишаєте заявку на: {defaultItemTitle}</h3>
      <div>
        <input placeholder="Ім'я" value={name} onChange={e => setName(e.target.value)} />
      </div>
      <div>
        <input placeholder="Телефон" value={phone} onChange={e => setPhone(e.target.value)} />
      </div>
      <div>
        <input placeholder="Місто" value={city} onChange={e => setCity(e.target.value)} />
      </div>
      <div>
        <textarea placeholder="Коментар" value={comment} onChange={e => setComment(e.target.value)} />
      </div>
      <div>
        <button onClick={submit}>Надіслати заявку</button>
      </div>
      {message && <div style={{ marginTop: 12 }}>{message}</div>}
    </div>
  );
}

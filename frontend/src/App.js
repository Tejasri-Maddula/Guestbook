import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000';

function App() {
  const [messages, setMessages] = useState([]);
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');

  const fetchMessages = async () => {
    try {
      const response = await axios.get(`${API_URL}/messages`);
      setMessages(response.data);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!author || !text) {
      alert('Please fill in both fields.');
      return;
    }
    try {
      await axios.post(`${API_URL}/messages`, { author, text });
      setAuthor('');
      setText('');
      fetchMessages(); // Refresh messages after posting
    } catch (error) {
      console.error("Error posting message:", error);
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '600px', margin: 'auto', padding: '20px' }}>
      <h1>Guestbook</h1>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Your Name"
          style={{ display: 'block', width: '95%', padding: '8px', marginBottom: '10px' }}
        />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Your Message"
          style={{ display: 'block', width: '95%', padding: '8px', marginBottom: '10px', height: '60px' }}
        />
        <button type="submit" style={{ padding: '10px 15px' }}>Sign Guestbook</button>
      </form>
      <div>
        <h2>Messages</h2>
        {messages.length > 0 ? (
          messages.map((msg) => (
            <div key={msg.id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px', borderRadius: '5px' }}>
              <p><strong>{msg.author}:</strong></p>
              <p>{msg.text}</p>
              <small>{new Date(msg.created_at).toLocaleString()}</small>
            </div>
          ))
        ) : (
          <p>No messages yet. Be the first!</p>
        )}
      </div>
    </div>
  );
}

export default App;
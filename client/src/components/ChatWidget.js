import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import api from '../services/api';

const SOCKET_URL = process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [useBot, setUseBot] = useState(true);

  const handleSend = async () => {
    if (!input.trim()) return;
    const msg = { text: input, sender: 'user' };
    setMessages((m) => [...m, msg]);
    setInput('');
    if (useBot) {
      try {
        const res = await api.post('/chatbot/chat', { message: input });
        setMessages((m) => [...m, { text: res.data.response, sender: 'bot' }]);
      } catch {
        setMessages((m) => [...m, { text: 'Sorry, I could not process that. Try again.', sender: 'bot' }]);
      }
    }
  };

  const containerStyle = {
    position: 'fixed',
    bottom: 24,
    right: 24,
    zIndex: 999,
    fontFamily: "'DM Sans', sans-serif",
  };
  const btnStyle = {
    width: 56,
    height: 56,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #2d5016, #4a7c23)',
    border: 'none',
    color: '#fff',
    fontSize: 24,
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
  };
  const panelStyle = {
    position: 'absolute',
    bottom: 70,
    right: 0,
    width: 340,
    height: 420,
    background: '#fff',
    borderRadius: 12,
    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  };
  const headerStyle = {
    background: 'linear-gradient(135deg, #2d5016, #4a7c23)',
    color: '#fff',
    padding: 14,
    fontSize: 16,
    fontWeight: 600,
  };
  const msgStyle = {
    flex: 1,
    overflow: 'auto',
    padding: 12,
    fontSize: 14,
  };
  const inputWrap = { display: 'flex', padding: 10, borderTop: '1px solid #eee' };
  const inputStyle = { flex: 1, padding: 10, border: '1px solid #ddd', borderRadius: 8, marginRight: 8 };
  const sendStyle = {
    background: '#2d5016',
    color: '#fff',
    border: 'none',
    padding: '10px 16px',
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 600,
  };

  return (
    <div style={containerStyle}>
      {open && (
        <div style={panelStyle}>
          <div style={headerStyle}>💬 Chat - Ask us anything</div>
          <div style={msgStyle}>
            {messages.length === 0 ? (
              <p style={{ color: '#888', fontSize: 13 }}>Ask about orders, payment, delivery, farmers, or farm visits.</p>
            ) : (
              messages.map((m, i) => (
                <div
                  key={i}
                  style={{
                    marginBottom: 10,
                    textAlign: m.sender === 'user' ? 'right' : 'left',
                    padding: 8,
                    background: m.sender === 'user' ? '#e8f5e9' : '#f5f5f5',
                    borderRadius: 8,
                    marginLeft: m.sender === 'user' ? 40 : 0,
                    marginRight: m.sender === 'user' ? 0 : 40,
                  }}
                >
                  {m.text}
                </div>
              ))
            )}
          </div>
          <div style={inputWrap}>
            <input
              style={inputStyle}
              placeholder="Type your question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} style={sendStyle}>Send</button>
          </div>
        </div>
      )}
      <button onClick={() => setOpen(!open)} style={btnStyle} title="Chat">
        💬
      </button>
    </div>
  );
}

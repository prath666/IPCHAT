// src/components/ChatInput.js
'use client';

import React, { useState, useEffect, useRef } from 'react';

export default function ChatInput({ onSendMessage, onTyping, disabled }) {
    const [text, setText] = useState('');
    const typingTimeoutRef = useRef(null);

    const handleSend = () => {
        if (!text.trim() || disabled) return;
        onSendMessage(text.trim());
        setText('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleChange = (e) => {
        setText(e.target.value);
        if (onTyping) {
            onTyping(true);
            clearTimeout(typingTimeoutRef.current);
            typingTimeoutRef.current = setTimeout(() => onTyping(false), 1500);
        }
    };

    useEffect(() => {
        return () => {
            clearTimeout(typingTimeoutRef.current);
        };
    }, []);

    return (
        <div
            style={{
                padding: '12px 16px',
                display: 'flex',
                gap: '10px',
                alignItems: 'center',
                borderTop: '1px solid var(--border)',
                background: 'var(--bg-secondary)'
            }}
        >
            <textarea
                className="input-field"
                placeholder="Type a message..."
                value={text}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                disabled={disabled}
                rows={1}
                style={{
                    resize: 'none',
                    overflow: 'hidden',
                    paddingTop: '12px'
                }}
            />
            <button
                className="btn-primary"
                onClick={handleSend}
                disabled={!text.trim() || disabled}
                style={{
                    padding: '10px',
                    borderRadius: '50%',
                    width: '42px',
                    height: '42px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                }}
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
            </button>
        </div>
    );
}

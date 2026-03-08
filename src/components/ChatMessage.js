// src/components/ChatMessage.js
'use client';

import React from 'react';

export default function ChatMessage({ message, isOwn }) {
    const timeString = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <div
            className="animate-slide-up"
            style={{
                display: 'flex',
                flexDirection: isOwn ? 'row-reverse' : 'row',
                gap: '8px',
                alignItems: 'flex-end'
            }}
        >
            {!isOwn && (
                <div
                    style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: 'var(--bg-tertiary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1rem',
                        flexShrink: 0
                    }}
                    title={message.identity?.name}
                >
                    {message.identity?.emoji}
                </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: isOwn ? 'flex-end' : 'flex-start', maxWidth: '70%' }}>
                {!isOwn && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px', marginLeft: '4px' }}>
                        {message.identity?.name}
                    </span>
                )}

                <div
                    style={{
                        background: isOwn ? 'var(--bubble-sent)' : 'var(--bubble-received)',
                        padding: '10px 14px',
                        borderRadius: '16px',
                        borderBottomRightRadius: isOwn ? '4px' : '16px',
                        borderBottomLeftRadius: isOwn ? '16px' : '4px',
                        color: 'white',
                        wordBreak: 'break-word',
                        fontSize: '0.95rem',
                        lineHeight: 1.5,
                        border: isOwn ? 'none' : '1px solid var(--border)'
                    }}
                >
                    {message.text}
                </div>

                <span style={{ fontSize: '0.7rem', color: '#666', marginTop: '4px', padding: '0 4px' }}>
                    {timeString}
                </span>
            </div>
        </div>
    );
}

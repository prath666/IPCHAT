// src/components/TypingIndicator.js
'use client';

import React from 'react';

export default function TypingIndicator({ partnerIdentity }) {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--text-secondary)',
            fontSize: '0.85rem',
            padding: '4px 8px'
        }}>
            <span>{partnerIdentity?.emoji}</span>
            <div style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
                {[0, 1, 2].map(i => (
                    <div key={i} style={{
                        width: '4px',
                        height: '4px',
                        backgroundColor: 'var(--text-secondary)',
                        borderRadius: '50%',
                        animation: `pulse 1s infinite ${i * 0.2}s`
                    }}></div>
                ))}
            </div>
            <span style={{ fontStyle: 'italic' }}>
                {partnerIdentity?.name} is typing
            </span>
        </div>
    );
}

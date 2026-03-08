// src/components/RoomHeader.js
'use client';

import React from 'react';

export default function RoomHeader({ code, partnerIdentity, isConnected, onLeave }) {
    return (
        <div
            style={{
                padding: '14px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid var(--border)',
                background: 'var(--bg-secondary)'
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                    style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: isConnected ? 'var(--success)' : 'var(--danger)'
                    }}
                />
                <div>
                    <h3 style={{ margin: 0, fontSize: '1rem', letterSpacing: '1px', fontFamily: 'monospace' }}>
                        {code}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                        {partnerIdentity ? (
                            <span>{partnerIdentity.emoji} {partnerIdentity.name}</span>
                        ) : (
                            'Waiting for partner...'
                        )}
                    </p>
                </div>
            </div>

            <button
                onClick={onLeave}
                style={{
                    background: 'none',
                    color: 'var(--danger)',
                    border: '1px solid var(--border)',
                    padding: '6px 14px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    transition: 'background 0.15s'
                }}
                onMouseOver={e => e.target.style.background = 'rgba(239, 68, 68, 0.1)'}
                onMouseOut={e => e.target.style.background = 'none'}
            >
                Leave
            </button>
        </div>
    );
}

// src/components/RoomDestroyed.js
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function RoomDestroyed() {
    const router = useRouter();

    return (
        <div
            style={{
                position: 'fixed',
                top: 0, left: 0,
                width: '100vw', height: '100vh',
                backgroundColor: 'rgba(0,0,0,0.9)',
                zIndex: 1000,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
            }}
        >
            <div
                className="animate-slide-up"
                style={{ textAlign: 'center', maxWidth: '340px', padding: '2rem' }}
            >
                <h2 style={{ marginBottom: '0.75rem', fontSize: '1.3rem' }}>
                    Room Closed
                </h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.6, fontSize: '0.95rem' }}>
                    The session has ended and all messages have been deleted from memory.
                </p>

                <button
                    className="btn-primary"
                    onClick={() => router.push('/')}
                    style={{ width: '100%' }}
                >
                    Back to Home
                </button>
            </div>
        </div>
    );
}

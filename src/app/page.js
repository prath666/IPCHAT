// src/app/page.js
'use client';

import React from 'react';
import CreateRoom from '../components/CreateRoom';
import JoinRoom from '../components/JoinRoom';

export default function Home() {
    return (
        <main style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            padding: '2rem',
            gap: '2.5rem'
        }}>
            <div className="animate-slide-up" style={{ textAlign: 'center' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem', fontWeight: 700 }}>
                    IPCHAT
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '400px', lineHeight: 1.6 }}>
                    Private conversations that disappear when you leave.
                </p>
            </div>

            <div
                className="animate-slide-up"
                style={{
                    display: 'flex',
                    gap: '1.5rem',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    animationDelay: '0.1s'
                }}
            >
                <CreateRoom />
                <JoinRoom />
            </div>
        </main>
    );
}

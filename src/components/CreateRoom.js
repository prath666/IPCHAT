// src/components/CreateRoom.js
'use client';

import React, { useState, useEffect } from 'react';
import { useSocket } from '../context/SocketContext';
import { useRouter } from 'next/navigation';

export default function CreateRoom() {
    const { socket, isConnected } = useSocket();
    const router = useRouter();
    const [code, setCode] = useState('');
    const [isCopied, setIsCopied] = useState(false);

    useEffect(() => {
        if (!socket) return;

        const handleRoomCreated = (roomCode) => {
            setCode(roomCode);
        };

        const handleRoomActive = () => {
            // Partner joined — navigate to chat
            if (code) {
                router.push(`/chat?code=${code}`);
            }
        };

        socket.on('room-created', handleRoomCreated);
        socket.on('room-active', handleRoomActive);

        return () => {
            socket.off('room-created', handleRoomCreated);
            socket.off('room-active', handleRoomActive);
        };
    }, [socket, code, router]);

    const handleCreate = () => {
        if (!socket || !isConnected) return;
        socket.emit('create-room');
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(code);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        } catch (err) {
            console.error('Copy failed:', err);
        }
    };

    return (
        <div className="card" style={{ padding: '2rem', width: '300px' }}>
            <h2 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>Create Room</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                Generate a code to share with one person.
            </p>

            {!code ? (
                <button
                    className="btn-primary"
                    onClick={handleCreate}
                    disabled={!isConnected}
                    style={{ width: '100%' }}
                >
                    {isConnected ? 'Generate Code' : 'Connecting...'}
                </button>
            ) : (
                <div className="animate-fade-in">
                    <div
                        style={{
                            background: 'var(--bg-tertiary)',
                            padding: '1.25rem',
                            borderRadius: '8px',
                            textAlign: 'center',
                            cursor: 'pointer',
                            border: '1px solid var(--border)',
                            marginBottom: '1rem'
                        }}
                        onClick={handleCopy}
                    >
                        <h1 style={{ letterSpacing: '4px', margin: 0, fontFamily: 'monospace', fontSize: '1.5rem' }}>
                            {code}
                        </h1>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                            {isCopied ? 'Copied ✓' : 'Click to copy'}
                        </p>
                    </div>

                    <div style={{
                        textAlign: 'center',
                        color: 'var(--text-secondary)',
                        fontSize: '0.85rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                    }}>
                        <div style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            background: 'var(--accent)',
                            animation: 'pulse 1.5s infinite'
                        }}></div>
                        Waiting for partner...
                    </div>
                </div>
            )}
        </div>
    );
}

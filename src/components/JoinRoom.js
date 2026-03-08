// src/components/JoinRoom.js
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSocket } from '../context/SocketContext';

export default function JoinRoom() {
    const { socket, isConnected } = useSocket();
    const router = useRouter();
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [isJoining, setIsJoining] = useState(false);

    useEffect(() => {
        if (!socket) return;

        const handleRoomJoined = ({ code: joinedCode }) => {
            router.push(`/chat?code=${joinedCode}`);
        };

        const handleRoomError = (message) => {
            setIsJoining(false);
            setError(message || 'Could not join room');
        };

        socket.on('room-joined', handleRoomJoined);
        socket.on('room-error', handleRoomError);

        return () => {
            socket.off('room-joined', handleRoomJoined);
            socket.off('room-error', handleRoomError);
        };
    }, [socket, router]);

    const handleInputChange = (e) => {
        const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
        setCode(val);
        setError('');
    };

    const handleJoin = (e) => {
        e.preventDefault();
        if (!socket || !isConnected || code.length !== 6) return;

        setIsJoining(true);
        setError('');
        socket.emit('join-room', code);
    };

    return (
        <div className="card" style={{ padding: '2rem', width: '300px' }}>
            <h2 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>Join Room</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                Enter a 6-character code to join.
            </p>

            <form onSubmit={handleJoin} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div>
                    <input
                        type="text"
                        className="input-field"
                        placeholder="A7X9K2"
                        value={code}
                        onChange={handleInputChange}
                        disabled={isJoining || !isConnected}
                        style={{
                            textAlign: 'center',
                            letterSpacing: code.length > 0 ? '4px' : 'normal',
                            fontFamily: 'monospace',
                            fontSize: '1.2rem',
                            fontWeight: 600
                        }}
                    />
                    {error && (
                        <div className="animate-fade-in" style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '0.5rem', textAlign: 'center' }}>
                            {error}
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    className="btn-primary"
                    disabled={code.length !== 6 || isJoining || !isConnected}
                    style={{ width: '100%' }}
                >
                    {isJoining ? 'Joining...' : 'Join'}
                </button>
            </form>
        </div>
    );
}

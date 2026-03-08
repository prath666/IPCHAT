// src/app/chat/page.js
'use client';

import React, { useEffect, useState, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSocket } from '../../context/SocketContext';
import RoomHeader from '../../components/RoomHeader';
import ChatMessage from '../../components/ChatMessage';
import ChatInput from '../../components/ChatInput';
import TypingIndicator from '../../components/TypingIndicator';
import RoomDestroyed from '../../components/RoomDestroyed';

function ChatRoomContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const code = searchParams.get('code');

    const { socket, isConnected, identity } = useSocket();
    const [messages, setMessages] = useState([]);
    const [partnerIdentity, setPartnerIdentity] = useState(null);
    const [partnerTyping, setPartnerTyping] = useState(false);
    const [isDestroyed, setIsDestroyed] = useState(false);

    const messagesEndRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, partnerTyping]);

    useEffect(() => {
        if (!code || !socket || !isConnected) return;

        socket.emit('join-room', code);

        const handleActive = ({ participants }) => { };

        const handleReceiveMessage = (msg) => {
            setMessages(prev => [...prev, msg]);
            if (msg.identity && !partnerIdentity) {
                setPartnerIdentity(msg.identity);
            }
        };

        const handleTyping = (isTyping) => {
            setPartnerTyping(isTyping);
        };

        const handleDestroy = () => {
            setIsDestroyed(true);
            if (containerRef.current) {
                containerRef.current.classList.add('animate-burn');
            }
        };

        socket.on('room-active', handleActive);
        socket.on('receive-message', handleReceiveMessage);
        socket.on('partner-typing', handleTyping);
        socket.on('room-destroyed', handleDestroy);

        const handleBeforeUnload = (e) => {
            e.preventDefault();
            e.returnValue = '';
        };
        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            socket.off('room-active');
            socket.off('receive-message');
            socket.off('partner-typing');
            socket.off('room-destroyed');
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [socket, isConnected, code]);

    const handleSendMessage = (text) => {
        if (!socket || !code || isDestroyed) return;

        const msgObj = { code, message: { text }, identity };
        socket.emit('send-message', msgObj);

        setMessages(prev => [...prev, {
            id: Math.random().toString(36).substr(2, 9),
            senderId: socket.id,
            identity: identity,
            text,
            timestamp: Date.now(),
            isOwn: true
        }]);
    };

    const handleTyping = (isTyping) => {
        if (!socket || !code || isDestroyed) return;
        socket.emit('typing', { code, isTyping });
    };

    const handleLeave = () => {
        if (confirm('Leave room? This will destroy the chat for both people.')) {
            socket.emit('leave-room', code);
            router.push('/');
        }
    };

    if (!code) {
        if (typeof window !== 'undefined') router.push('/');
        return null;
    }

    return (
        <main style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            minHeight: '100vh',
            padding: '1rem',
        }}>
            {isDestroyed && <RoomDestroyed />}

            <div
                ref={containerRef}
                className="card"
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: '100%',
                    maxWidth: '600px',
                    height: 'calc(100vh - 2rem)',
                    overflow: 'hidden'
                }}
            >
                <RoomHeader
                    code={code}
                    partnerIdentity={partnerIdentity}
                    isConnected={isConnected}
                    onLeave={handleLeave}
                />

                <div
                    style={{
                        flex: 1,
                        padding: '1rem',
                        overflowY: 'auto',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                        background: 'var(--bg-primary)'
                    }}
                >
                    {messages.length === 0 ? (
                        <div style={{
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--text-secondary)'
                        }}>
                            <p style={{ textAlign: 'center', fontSize: '0.9rem', lineHeight: 1.6 }}>
                                Session is ready.<br />Messages disappear when you leave.
                            </p>
                        </div>
                    ) : (
                        messages.map((msg) => (
                            <ChatMessage
                                key={msg.id}
                                message={msg}
                                isOwn={msg.isOwn || (socket && msg.senderId === socket.id)}
                            />
                        ))
                    )}

                    {partnerTyping && (
                        <div className="animate-fade-in">
                            <TypingIndicator partnerIdentity={partnerIdentity} />
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <ChatInput
                    onSendMessage={handleSendMessage}
                    onTyping={handleTyping}
                    disabled={isDestroyed || !isConnected}
                />
            </div>
        </main>
    );
}

export default function ChatRoom() {
    return (
        <Suspense fallback={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: '#999' }}>Loading...</div>}>
            <ChatRoomContent />
        </Suspense>
    );
}

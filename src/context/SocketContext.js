// src/context/SocketContext.js
'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { generateIdentity } from '../lib/identityGenerator';

const SocketContext = createContext();

export const useSocket = () => {
    return useContext(SocketContext);
};

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);
    const [isConnected, setIsConnected] = useState(false);
    const [identity, setIdentity] = useState(null);

    useEffect(() => {
        // Generate an identity for this session (ephemeral)
        setIdentity(generateIdentity());

        // Connect to the same host using default namespace
        const socketInstance = io({
            reconnectionAttempts: 5,
            timeout: 10000,
        });

        socketInstance.on('connect', () => {
            setIsConnected(true);
            console.log('Socket connected:', socketInstance.id);
        });

        socketInstance.on('disconnect', () => {
            setIsConnected(false);
            console.log('Socket disconnected');
        });

        setSocket(socketInstance);

        return () => {
            socketInstance.disconnect();
        };
    }, []);

    const value = {
        socket,
        isConnected,
        identity,
    };

    return (
        <SocketContext.Provider value={value}>
            {children}
        </SocketContext.Provider>
    );
};

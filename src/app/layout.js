// src/app/layout.js
import './globals.css';
import { SocketProvider } from '../context/SocketContext';

export const metadata = {
    title: 'IPCHAT | Ephemeral Secret Messenger',
    description: 'Private, zero-login, auto-destructing chat rooms.',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <div className="particle-bg">
                    {/* Animated background particles */}
                    {Array.from({ length: 30 }).map((_, i) => (
                        <div
                            key={i}
                            className="particle"
                            style={{
                                left: `${Math.random() * 100}vw`,
                                top: `${Math.random() * 100}vh`,
                                animationDelay: `${Math.random() * 20}s`,
                                width: `${Math.random() * 3 + 1}px`,
                                height: `${Math.random() * 3 + 1}px`,
                                opacity: Math.random() * 0.5 + 0.1
                            }}
                        />
                    ))}
                </div>

                <SocketProvider>
                    {children}
                </SocketProvider>
            </body>
        </html>
    );
}

'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Settings, Sun, Moon, LogIn, User as UserIcon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { ChatMessage, ChatMessageProps } from '@/components/ChatMessage';
import { TypingIndicator } from '@/components/TypingIndicator';
import { ChatInput } from '@/components/ChatInput';
import { LoginModal } from '@/components/LoginModal';
import { SettingsModal } from '@/components/SettingsModal';
import { LogoutModal } from '@/components/LogoutModal';
import styles from './page.module.css';

export default function Home() {
  const [messages, setMessages] = useState<ChatMessageProps[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<string | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  // Theme toggling
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (content: string) => {
    const newUserMessage: ChatMessageProps = { role: 'user', content };
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: content,
          history: messages,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessages((prev) => [...prev, { role: 'model', content: data.message }]);
      } else {
        setMessages((prev) => [...prev, { role: 'model', content: `**Error**: ${data.error}` }]);
      }
    } catch (error) {
      setMessages((prev) => [...prev, { role: 'model', content: "**Error**: Failed to connect to the AI." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuccessfulLogin = (username: string) => {
    setUser(username);
    // Add welcome login message from CLUTCH-BOT
    setMessages((prev) => [
      ...prev,
      {
        role: 'model',
        content: `🎉 **Welcome back, ${username}!** You have successfully logged in and your session is verified. How can I help you today?`,
      },
    ]);
  };

  const handleConfirmLogout = () => {
    setIsLogoutOpen(false);
    setUser(null);
    setMessages((prev) => [
      ...prev,
      {
        role: 'model',
        content: `👋 You have logged out successfully. Feel free to log in again anytime!`,
      },
    ]);
  };

  const handleClearHistory = () => {
    setMessages([]);
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Top Navigation Bar */}
      <header className={styles.topBar}>
        <div className={styles.leftSection}>
          <img src="/robot_logo.png" alt="CLUTCH-BOT Logo" style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
        </div>
        
        <div className={styles.centerSection}>
          <h1 className={styles.title}>CLUTCH-BOT</h1>
        </div>
        
        <div className={styles.rightSection}>
          {user ? (
            <button className={styles.loginBtn} onClick={() => setIsLogoutOpen(true)} title="Click to Log Out">
              <UserIcon size={16} style={{ display: 'inline', marginRight: '6px' }} />
              {user} (Log Out)
            </button>
          ) : (
            <button className={styles.loginBtn} onClick={() => setIsLoginOpen(true)}>
              <LogIn size={16} style={{ display: 'inline', marginRight: '6px' }} />
              Log In
            </button>
          )}
          
          {mounted && (
            <button 
              className={styles.iconButton} 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}

          <button 
            className={styles.iconButton} 
            onClick={() => setIsSettingsOpen(true)}
            aria-label="Settings"
          >
            <Settings size={20} />
          </button>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className={styles.mainContent}>
        <div className={styles.chatContainer}>
          <div className={styles.chatArea}>
            {messages.length === 0 ? (
              <div className={styles.emptyState}>
                <h2>Welcome to CLUTCH-BOT</h2>
                <p>Start a conversation below.</p>
              </div>
            ) : (
              <>
                {messages.map((msg, index) => (
                  <ChatMessage key={index} role={msg.role} content={msg.content} />
                ))}
                {isLoading && <TypingIndicator />}
              </>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className={styles.inputArea}>
            <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
          </div>
        </div>
      </main>

      {/* Modals */}
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLogin={handleSuccessfulLogin} 
      />

      <LogoutModal
        isOpen={isLogoutOpen}
        onClose={() => setIsLogoutOpen(false)}
        onConfirm={handleConfirmLogout}
      />

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        onClearHistory={handleClearHistory} 
      />
    </div>
  );
}

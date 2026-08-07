import React, { useState, useRef } from 'react';
import { SendHorizonal, Loader2 } from 'lucide-react';
import styles from './ChatInput.module.css';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (message.trim() && !isLoading) {
      onSendMessage(message.trim());
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = '44px';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = '44px';
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = `${Math.min(scrollHeight, 200)}px`;
    }
  };

  return (
    <div className={styles.form}>
      <img src="/robot_logo.png" alt="AI Logo" className={styles.inputLogo} />
      <textarea
        ref={textareaRef}
        className={styles.input}
        placeholder="Type a message..."
        value={message}
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        disabled={isLoading}
        rows={1}
      />
      <button 
        className={styles.sendButton} 
        onClick={handleSubmit}
        disabled={!message.trim() || isLoading}
        aria-label="Send message"
      >
        {isLoading ? (
          <Loader2 className={styles.loadingSpinner} size={20} />
        ) : (
          <SendHorizonal size={20} />
        )}
      </button>
    </div>
  );
}

import React from 'react';
import { User, BrainCircuit } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import styles from './ChatMessage.module.css';

export interface ChatMessageProps {
  role: 'user' | 'model';
  content: string;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ role, content }) => {
  const isUser = role === 'user';
  
  return (
    <div className={`${styles.messageWrapper} ${isUser ? styles.userWrapper : styles.aiWrapper}`}>
      <div className={`${styles.avatar} ${isUser ? styles.userAvatar : styles.aiAvatar}`}>
        {isUser ? <User size={20} /> : <img src="/robot_logo.png" alt="AI" style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} />}
      </div>
      <div className={`${styles.bubble} ${isUser ? styles.userBubble : styles.aiBubble}`}>
        <div className="markdown-body">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}

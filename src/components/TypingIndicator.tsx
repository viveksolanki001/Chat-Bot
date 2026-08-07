import React from 'react';
import { BrainCircuit } from 'lucide-react';
import styles from './TypingIndicator.module.css';

export const TypingIndicator: React.FC = () => {
  return (
    <div className={styles.typingWrapper}>
      <div className={styles.avatar}>
        <img src="/robot_logo.png" alt="AI" style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} />
      </div>
      <div className={styles.bubble}>
        <div className={styles.dot} />
        <div className={styles.dot} />
        <div className={styles.dot} />
      </div>
    </div>
  );
};

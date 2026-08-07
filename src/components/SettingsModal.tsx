import React, { useState } from 'react';
import { X, Trash2 } from 'lucide-react';
import styles from './SettingsModal.module.css';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClearHistory: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, onClearHistory }) => {
  const [isClosing, setIsClosing] = useState(false);

  if (!isOpen && !isClosing) return null;

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 220);
  };

  return (
    <div className={`${styles.overlay} ${isClosing ? styles.overlayClosing : ''}`} onClick={handleClose}>
      <div className={`${styles.modal} ${isClosing ? styles.modalClosing : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Settings</h2>
          <button className={styles.closeBtn} onClick={handleClose}>
            <X size={20} />
          </button>
        </div>

        <div className={styles.section}>
          <div className={styles.optionGroup}>
            <label htmlFor="model">AI Model</label>
            <select id="model" className={styles.select} defaultValue="gemini-3.5-flash">
              <option value="gemini-3.5-flash">Gemini 3.5 Flash (Fast)</option>
              <option value="gemini-3.5-pro">Gemini 3.5 Pro (Advanced)</option>
            </select>
          </div>

          <div className={styles.optionGroup}>
            <label htmlFor="persona">AI Personality</label>
            <select id="persona" className={styles.select} defaultValue="helpful">
              <option value="helpful">Helpful & Friendly</option>
              <option value="code">Coding Specialist</option>
              <option value="concise">Short & Concise</option>
            </select>
          </div>

          <div className={styles.optionGroup}>
            <label>Data Management</label>
            <button 
              className={styles.clearBtn} 
              onClick={() => {
                onClearHistory();
                handleClose();
              }}
            >
              <Trash2 size={16} style={{ display: 'inline', marginRight: '6px' }} />
              Clear Conversation History
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

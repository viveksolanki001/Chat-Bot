import React, { useState } from 'react';
import { LogOut } from 'lucide-react';
import styles from './LogoutModal.module.css';

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const LogoutModal: React.FC<LogoutModalProps> = ({ isOpen, onClose, onConfirm }) => {
  const [isClosing, setIsClosing] = useState(false);

  if (!isOpen && !isClosing) return null;

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 220);
  };

  const handleConfirm = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onConfirm();
    }, 220);
  };

  return (
    <div className={`${styles.overlay} ${isClosing ? styles.overlayClosing : ''}`} onClick={handleClose}>
      <div className={`${styles.modal} ${isClosing ? styles.modalClosing : ''}`} onClick={(e) => e.stopPropagation()}>
        <LogOut size={36} className={styles.icon} />
        <h2 className={styles.title}>Confirm Log Out</h2>
        <p className={styles.subtitle}>Are you sure you want to log out of your session?</p>

        <div className={styles.buttonRow}>
          <button className={styles.cancelBtn} onClick={handleClose}>
            No, Stay
          </button>
          <button className={styles.confirmBtn} onClick={handleConfirm}>
            Yes, Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

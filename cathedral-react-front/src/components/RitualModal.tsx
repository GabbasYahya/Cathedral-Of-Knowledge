import React from 'react';
import './RitualModal.css';

interface RitualModalProps {
    isOpen: boolean;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
    onCancel: () => void;
}

const RitualModal: React.FC<RitualModalProps> = ({ 
    isOpen, 
    title, 
    message, 
    confirmText = "Seal the Pact", 
    cancelText = "Withdraw", 
    onConfirm, 
    onCancel 
}) => {
    if (!isOpen) return null;

    return (
        <div className="ritual-modal-overlay">
            <div className="ritual-modal">
                <div className="ritual-modal-header">
                    <h3 className="gothic-title">{title}</h3>
                </div>
                <div className="ritual-modal-body">
                    <p>{message}</p>
                </div>
                <div className="ritual-modal-footer">
                    <button className="btn-text" onClick={onCancel}>
                        {cancelText}
                    </button>
                    <button className="btn-primary ritual-btn" onClick={onConfirm}>
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RitualModal;

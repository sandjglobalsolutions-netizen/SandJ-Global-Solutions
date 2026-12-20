import React from 'react';

export default function LegalModal({ isOpen, title, text, onClose }) {
  return (
    <div
      className={`modal-overlay${isOpen ? ' open' : ''}`}
      id="legalModal"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div className="modal-head">
          <h3 id="modalTitle">{title}</h3>
          <button
            type="button"
            className="modal-close"
            id="closeModal"
            aria-label="Close modal"
            onClick={onClose}
          >
            &times;
          </button>
        </div>
        <div className="modal-body" id="modalBody">
          <p>{text}</p>
          <p>
            Replace this placeholder notice with your organisation&apos;s reviewed legal document
            before publishing.
          </p>
        </div>
      </div>
    </div>
  );
}

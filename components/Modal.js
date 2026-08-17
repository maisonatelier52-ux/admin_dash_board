'use client';

export default function Modal({ show, onClose, title, children }) {
  if (!show) return null;

  return (
    <div
      className="modal-overlay"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}
      onClick={onClose}
    >
      <div
        className="modal-box"
        style={{
          background: '#fff',
          borderRadius: 10,
          padding: 24,
          minWidth: 400,
          maxWidth: '90vw',
          maxHeight: '85vh',
          overflowY: 'auto'
        }}
        onClick={function (e) {
          e.stopPropagation();
        }}
      >
        <div
          className="modal-head"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16
          }}
        >
          <h2 style={{ margin: 0 }}>{title}</h2>
          <button
            type="button"
            className="btn-close"
            onClick={onClose}
            aria-label="Close"
          ></button>
        </div>
        {children}
      </div>
    </div>
  );
}
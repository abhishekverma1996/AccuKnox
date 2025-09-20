import React from 'react';

const Modal = ({ open, title, children, footer, onClose }) => {
if (!open) return null;
return (
<div className="modal-backdrop" onClick={onClose}>
<div className="modal" onClick={(e) => e.stopPropagation()}>
<div className="modal-header">
<div>{title}</div>
<button className="btn ghost" onClick={onClose}>✖</button>
</div>
<div className="modal-body">{children}</div>
<div className="modal-footer">{footer}</div>
</div>
</div>
);
};

export default Modal;


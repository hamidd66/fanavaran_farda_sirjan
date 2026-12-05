import { FiAlertCircle, FiX } from "react-icons/fi"
import "./confirmModal.css"

function ConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    confirmText = "تأیید",
    cancelText = "انصراف",
    color = "#b60e0e",
    Icon = FiAlertCircle,
    title = "آیا از انجام این عملیات اطمینان دارید؟",
    message,
    primaryInfo,
    note
}) {
    if (!isOpen) return null
    return (
        <div className="admin-modal-overlay" onClick={onClose}>
            <div
                className="admin-modal-box"
                style={{ maxWidth: '420px', borderRadius: '16px', overflow: 'hidden' }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-header-hero" style={{ background: `linear-gradient(135deg, black 0%, ${color} 100%)` }}>
                    <button className="modal-close-btn" onClick={onClose}>
                        <FiX size={20} />
                    </button>
                    <div className="user-hero-info" style={{ justifyContent: 'center' }}>
                        {<Icon fontSize="36px" color="#fff" />}
                    </div>
                </div>

                <div className="modal-body-content delete-confirm-box">
                    <h4 className="delete-warning-text mt-3">
                        {title}
                    </h4>

                    {message && (
                        <div className="mb-3">
                            {message}
                        </div>
                    )}

                    {primaryInfo && (
                        <div className="fw-bold mb-3">
                            « {primaryInfo} »
                        </div>
                    )}

                    {note && (
                        <div className="delete-note-text">
                            {note}
                        </div>
                    )}
                </div>

                <div className="modal-custom-footer" style={{ justifyContent: 'center', gap: '12px' }}>
                    <button className="admin-btn-secondary" onClick={onClose}>
                        {cancelText}
                    </button>
                    <button className="admin-btn-primary" style={{ background: color }} onClick={() => { onConfirm(), onClose() }}>
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ConfirmModal
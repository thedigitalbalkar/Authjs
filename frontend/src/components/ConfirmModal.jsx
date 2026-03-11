// Generic confirmation dialog used for destructive actions.
export default function ConfirmModal({
  open,
  title = 'Confirm Logout',
  message = 'Are you sure you want to logout?',
  confirmText = 'Logout',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
}) {
  if (!open) return null

  return (
    <div className='confirm-modal-overlay' role='dialog' aria-modal='true' aria-label={title}>
      <div className='confirm-modal'>
        <h3>{title}</h3>
        <p>{message}</p>
        <div className='confirm-modal-actions'>
          <button type='button' className='confirm-cancel' onClick={onCancel}>
            {cancelText}
          </button>
          <button type='button' className='confirm-accept' onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}

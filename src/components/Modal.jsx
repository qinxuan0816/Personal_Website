import { useEffect, useRef } from 'react';
import '../styles/modal.css';

function Modal({ isOpen, onClose, displayName, onSave }) {
  const dialogRef = useRef(null);
  const inputRef  = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      dialog.showModal();
      setTimeout(() => inputRef.current && inputRef.current.focus(), 50);
    } else {
      dialog.close();
    }
  }, [isOpen]);

  function handleDialogClick(e) {
    const rect = dialogRef.current.getBoundingClientRect();
    const clickedOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top  ||
      e.clientY > rect.bottom;
    if (clickedOutside) onClose();
  }

  function handleSubmit(e) {
    e.preventDefault();
    const val = inputRef.current.value.trim();
    if (val) {
      onSave(val);
      onClose();
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape') onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="modal-title"
      onClick={handleDialogClick}
      onKeyDown={handleKeyDown}
    >
      <div className="modal__header">
        <h2 className="modal__title" id="modal-title">Edit Display Name</h2>
        <button
          className="modal__close"
          onClick={onClose}
          aria-label="Close dialog"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="modal__body">
          <p className="modal__desc">
            This name will appear in the greeting on the home page.
          </p>
          <div className="form-field">
            <label className="form-label form-label--required" htmlFor="display-name-input">
              Display name
            </label>
            <input
              ref={inputRef}
              id="display-name-input"
              className="form-input"
              type="text"
              defaultValue={displayName}
              maxLength={40}
            />
          </div>
        </div>

        <div className="modal__footer">
          <button
            type="button"
            className="modal__btn-cancel"
            onClick={onClose}
          >
            Cancel
          </button>
          <button type="submit" className="modal__btn-save">
            Save name
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default Modal;
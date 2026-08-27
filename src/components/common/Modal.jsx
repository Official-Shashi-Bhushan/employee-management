const Modal = ({
  show,
  title,
  children,
  onClose,
  onConfirm,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmVariant = "primary",
  loading = false,
}) => {
  if (!show) return null;

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" role="dialog">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow rounded-4">
            <div className="modal-header">
              <h5 className="modal-title fw-bold">{title}</h5>

              <button
                type="button"
                className="btn-close"
                onClick={onClose}
                disabled={loading}
              />
            </div>

            <div className="modal-body">{children}</div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn"
                style={{
                  backgroundColor: "#6c757d",
                  borderColor: "#6c757d",
                  color: "#fff",
                }}
                onClick={onClose}
                disabled={loading}
              >
                {cancelText}
              </button>

              {onConfirm && (
                <button
                  type="button"
                  className="btn text-white"
                  style={{
                    backgroundColor: "#6f42c1",
                    borderColor: "#6f42c1",
                  }}
                  onClick={onConfirm}
                  disabled={loading}
                >
                  {loading ? "Please wait..." : confirmText}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div
        className="modal-backdrop fade show"
        onClick={!loading ? onClose : undefined}
      />
    </>
  );
};

export default Modal;

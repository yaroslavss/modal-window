import Button from "./Button";

function Modal({ title, content, showCloseButton, toggleModal }) {
  return (
    <div className="overlay" onClick={() => toggleModal(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {showCloseButton && (
          <Button variant="close" handleClick={() => toggleModal(false)}>
            &times;
          </Button>
        )}
        <h2 className="modalHeader">{title}</h2>
        <div className="modalBody">{content}</div>
        <div className="modalFooter">
          {showCloseButton && (
            <Button variant="secondary" handleClick={() => toggleModal(false)}>
              Cancel
            </Button>
          )}
          <Button
            variant="primary"
            handleClick={() => {
              toggleModal(false, alert("Ok"));
            }}
          >
            Yes, Continue
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Modal;

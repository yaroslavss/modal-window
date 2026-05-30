import Button from "./Button";

function Modal({ title, content, showCloseButton, setIsModalOpen }) {
  return (
    <div className="overlay" onClick={() => setIsModalOpen(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {showCloseButton && (
          <Button variant="close" onClick={() => setIsModalOpen(false)}>
            &times;
          </Button>
        )}
        <h2 className="modalHeader">{title}</h2>
        <div className="modalBody">{content}</div>
        <div className="modalFooter">
          {showCloseButton && (
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          )}
          <Button
            variant="primary"
            onClick={() => {
              alert("Ok");
              setIsModalOpen(false);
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

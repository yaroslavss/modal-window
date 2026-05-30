import Button from "./Button";

function Modal({ setIsModalOpen }) {
  return (
    <div className="overlay" onClick={() => setIsModalOpen(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <Button variant="close" onClick={() => setIsModalOpen(false)}>
          &times;
        </Button>
        <h2 className="modalHeader">Confirm Your Action</h2>
        <div className="modalBody">
          Are you sure you want to proceed? This action cannot be undone.
        </div>
        <div className="modalFooter">
          <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>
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

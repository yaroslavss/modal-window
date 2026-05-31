import Button from "./Button";
import Modal from "./Modal";

function Main({ isModalOpen, toggleModal }) {
  return (
    <div className="app">
      <h1 className="title">Universal Modal Component</h1>
      <Button variant="primary" handleClick={() => toggleModal(true)}>
        Open Modal
      </Button>

      {isModalOpen && (
        <Modal
          title="Confirm Your Action"
          content="Are you sure you want to proceed? This action cannot be undone."
          showCloseButton={true}
          toggleModal={toggleModal}
        />
      )}
    </div>
  );
}

export default Main;

import Modal from "./Modal";

function Main({ isModalOpen, setIsModalOpen }) {
  return (
    <div className="app">
      <h1 className="title">Universal Modal Component</h1>
      <button className="button" onClick={() => setIsModalOpen(true)}>
        Open Modal
      </button>

      {isModalOpen && <Modal setIsModalOpen={setIsModalOpen} />}
    </div>
  );
}

export default Main;

function Button({ variant, onClick, children }) {
  return (
    <button onClick={onClick} className={`${variant}Button`}>
      {children}
    </button>
  );
}

export default Button;

function Button({ variant, handleClick, children }) {
  return (
    <button onClick={handleClick} className={`${variant}Button`}>
      {children}
    </button>
  );
}

export default Button;

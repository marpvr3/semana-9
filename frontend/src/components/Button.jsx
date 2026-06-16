function Button({ children, isLoading, loadingText = 'Registrando...' }) {
  return (
    <button className="button" type="submit" disabled={isLoading}>
      {isLoading ? loadingText : children}
    </button>
  );
}

export default Button;

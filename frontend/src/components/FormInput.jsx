function FormInput({ label, name, type = 'text', placeholder, value, error, onChange }) {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
      />
      {error && <small className="error-text">{error}</small>}
    </div>
  );
}

export default FormInput;

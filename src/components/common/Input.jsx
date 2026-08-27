const Input = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder = "",
  error = "",
  disabled = false,
  required = false,
  className = "",
}) => {
  return (
    <div className="mb-3">
      {label && (
        <label htmlFor={name} className="form-label fw-semibold">
          {label}
        </label>
      )}

      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className={`form-control ${error ? "is-invalid" : ""} ${className}`}
        style={!error ? { borderColor: "#6f42c1" } : undefined}
      />

      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
};

export default Input;

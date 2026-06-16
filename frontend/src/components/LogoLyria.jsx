function LogoLyria() {
  return (
    <div className="logo-lyria" aria-label="Lyria">
      <span className="logo-badge" aria-hidden="true">
        <svg viewBox="0 0 64 64" role="img" focusable="false">
          <path
            d="M32 6C22.1 6 14 14.1 14 24c0 12.6 14.8 27.3 17.1 29.5a1.3 1.3 0 0 0 1.8 0C35.2 51.3 50 36.6 50 24 50 14.1 41.9 6 32 6Z"
            fill="currentColor"
          />
          <path
            d="M25.5 18.5c6.2-1.8 12.7 1.9 14.5 8.2-6.2 1.8-12.7-1.9-14.5-8.2Z"
            fill="#EBB5B2"
          />
          <path
            d="M36.5 18c-1.8 2-3.1 4.4-3.8 7.1-.8 2.9-.9 5.9-.5 8.7"
            fill="none"
            stroke="#EBB5B2"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M28 18v19" stroke="#F8F4E8" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M31.5 18v19" stroke="#F8F4E8" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M35 18v19" stroke="#F8F4E8" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M26 18h11" stroke="#F8F4E8" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </span>
      <span className="logo-copy">
        <span className="logo-text">Lyria</span>
        <span className="logo-subtitle">comer afuera con tranquilidad</span>
      </span>
    </div>
  );
}

export default LogoLyria;

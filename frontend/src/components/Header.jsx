import { Link, NavLink, useNavigate } from 'react-router-dom';
import LogoLyria from './LogoLyria.jsx';

function Header({ currentUser, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <header className="site-header">
      <Link className="brand-link" to="/" aria-label="Ir al inicio de Lyria">
        <LogoLyria />
      </Link>

      <nav className="main-nav" aria-label="Navegación principal">
        <NavLink to="/">Inicio</NavLink>
        <a href="#restaurantes">Explorar</a>
        <a href="#como-funciona">Cómo funciona</a>
      </nav>

      <div className="user-area">
        {currentUser ? (
          <>
            <Link className="profile-pill" to="/">
              <span className="profile-avatar">{currentUser.name?.charAt(0)?.toUpperCase() || 'U'}</span>
              <span>Hola, {currentUser.name}</span>
            </Link>
            <button className="logout-button" type="button" onClick={handleLogout}>
              Salir
            </button>
          </>
        ) : (
          <Link className="login-icon" to="/login" aria-label="Iniciar sesión">
            <span className="login-icon__circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path
                  d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-3.3 0-6 1.8-6 4v.5c0 .3.2.5.5.5h11c.3 0 .5-.2.5-.5V18c0-2.2-2.7-4-6-4Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="login-icon__text">Ingresar</span>
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;

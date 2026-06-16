import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';
import FeedbackMessage from '../components/FeedbackMessage.jsx';
import FormInput from '../components/FormInput.jsx';
import { loginUser } from '../services/api.js';
import { saveSession } from '../services/session.js';

function Login({ onLogin }) {
  const [user, setUser] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handlerForm = (event) => {
    const { name, value } = event.target;
    setUser({ ...user, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!user.email.trim()) newErrors.email = 'El email es obligatorio.';
    else if (!emailRegex.test(user.email)) newErrors.email = 'Ingresa un email válido.';
    if (!user.password) newErrors.password = 'La contraseña es obligatoria.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const loginSubmit = (event) => {
    event.preventDefault();
    setFeedback({ type: '', text: '' });
    if (!validateForm()) return;

    setIsLoading(true);
    loginUser({ email: user.email.trim().toLowerCase(), password: user.password })
      .then((response) => {
        if (response.status === 'ok') {
          saveSession(response.data);
          onLogin(response.data.user);
          navigate('/');
        } else {
          setFeedback({ type: 'error', text: response.message || 'No pudimos iniciar sesión.' });
        }
      })
      .catch(() => {
        setFeedback({ type: 'error', text: 'Se produjo un error de conexión. Inténtalo nuevamente.' });
      })
      .finally(() => setIsLoading(false));
  };

  return (
    <main className="auth-page">
      <section className="auth-visual login-visual">
        <p className="kicker">Bienvenida de nuevo</p>
        <h1>Entra a tu cuenta y continúa explorando lugares aptos.</h1>
        <p>Accede a tu perfil, revisa tus opciones guardadas y mantén tu experiencia personalizada dentro de Lyria.</p>
      </section>

      <section className="auth-card">
        <p className="kicker">Acceso</p>
        <h2>Iniciar sesión</h2>
        <p className="intro">Usa el email y la contraseña que registraste.</p>

        <form onSubmit={loginSubmit} noValidate>
          <FormInput
            label="Email"
            name="email"
            type="email"
            placeholder="maria@email.com"
            value={user.email}
            error={errors.email}
            onChange={handlerForm}
          />

          <FormInput
            label="Contraseña"
            name="password"
            type="password"
            placeholder="Tu contraseña"
            value={user.password}
            error={errors.password}
            onChange={handlerForm}
          />

          <Button isLoading={isLoading} loadingText="Ingresando...">
            Entrar a Lyria
          </Button>
        </form>

        <FeedbackMessage type={feedback.type} text={feedback.text} />

        <p className="form-helper">
          ¿Todavía no tienes cuenta? <Link to="/register">Crear cuenta</Link>
        </p>
      </section>
    </main>
  );
}

export default Login;

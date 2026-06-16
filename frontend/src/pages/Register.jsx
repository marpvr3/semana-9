import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';
import FeedbackMessage from '../components/FeedbackMessage.jsx';
import FormInput from '../components/FormInput.jsx';
import { registerUser } from '../services/api.js';
import { saveSession } from '../services/session.js';

function Register({ onLogin }) {
  const [user, setUser] = useState({ name: '', email: '', password: '', confirmPassword: '' });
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

    if (!user.name.trim()) newErrors.name = 'El nombre es obligatorio.';
    if (!user.email.trim()) newErrors.email = 'El email es obligatorio.';
    else if (!emailRegex.test(user.email)) newErrors.email = 'Ingresa un email válido.';
    if (!user.password) newErrors.password = 'La contraseña es obligatoria.';
    else if (user.password.length < 6) newErrors.password = 'La contraseña debe tener mínimo 6 caracteres.';
    if (!user.confirmPassword) newErrors.confirmPassword = 'Repite la contraseña.';
    else if (user.confirmPassword !== user.password) newErrors.confirmPassword = 'Las contraseñas no coinciden.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const registerSubmit = (event) => {
    event.preventDefault();
    setFeedback({ type: '', text: '' });
    if (!validateForm()) return;

    setIsLoading(true);
    registerUser({ name: user.name.trim(), email: user.email.trim().toLowerCase(), password: user.password })
      .then((response) => {
        if (response.status === 'ok') {
          saveSession(response.data);
          onLogin(response.data.user);
          navigate('/');
        } else {
          setFeedback({ type: 'error', text: response.message || 'No pudimos crear la cuenta.' });
        }
      })
      .catch(() => {
        setFeedback({ type: 'error', text: 'Se produjo un error de conexión. Inténtalo nuevamente.' });
      })
      .finally(() => setIsLoading(false));
  };

  return (
    <main className="auth-page register-auth-page">
      <section className="auth-visual register-visual">
        <p className="kicker">Únete a Lyria</p>
        <h1>Crea tu perfil para guardar opciones aptas.</h1>
        <p>Regístrate para personalizar tu experiencia, guardar lugares y acceder más rápido a tus opciones favoritas.</p>
      </section>

      <section className="auth-card">
        <p className="kicker">Registro</p>
        <h2>Crear cuenta</h2>
        <p className="intro">Completa tus datos para entrar automáticamente a Lyria.</p>

        <form onSubmit={registerSubmit} noValidate>
          <FormInput
            label="Nombre"
            name="name"
            placeholder="María"
            value={user.name}
            error={errors.name}
            onChange={handlerForm}
          />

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
            placeholder="Mínimo 6 caracteres"
            value={user.password}
            error={errors.password}
            onChange={handlerForm}
          />

          <FormInput
            label="Confirmar contraseña"
            name="confirmPassword"
            type="password"
            placeholder="Repite tu contraseña"
            value={user.confirmPassword}
            error={errors.confirmPassword}
            onChange={handlerForm}
          />

          <Button isLoading={isLoading} loadingText="Creando cuenta...">
            Crear cuenta
          </Button>
        </form>

        <FeedbackMessage type={feedback.type} text={feedback.text} />

        <p className="form-helper">
          ¿Ya tienes cuenta? <Link to="/login">Iniciar sesión</Link>
        </p>
      </section>
    </main>
  );
}

export default Register;

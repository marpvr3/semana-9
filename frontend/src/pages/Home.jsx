import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FeedbackMessage from '../components/FeedbackMessage.jsx';
import { createRecipe, getRecipes } from '../services/api.js';

const heroImage =
  'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=85';

const createDemoRestaurant = {
  title: 'Mesa Verde Palermo',
  description: 'Restaurante con opciones sin TACC, veganas y sin lactosa, ideal para almorzar con más tranquilidad.',
  category: 'Sin TACC',
  restrictions: ['Sin TACC', 'Vegano', 'Sin lactosa'],
  ingredients: ['Menú apto', 'Cocina separada', 'Opciones vegetarianas'],
  preparation: 'Consulta el perfil del lugar, revisa sus etiquetas y guarda la opción en tu cuenta.',
  image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  preparationTime: 15,
};

function Home({ currentUser }) {
  const [restaurants, setRestaurants] = useState([]);
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadRestaurants = () => {
    setIsLoading(true);
    getRecipes()
      .then((response) => {
        if (response.status === 'ok') {
          setRestaurants(response.data || []);
          setFeedback({ type: '', text: '' });
        } else {
          setFeedback({ type: 'error', text: response.message || 'No pudimos cargar la información en este momento.' });
        }
      })
      .catch(() => {
        setFeedback({
          type: 'error',
          text: 'Se produjo un error de conexión. Inténtalo nuevamente en unos minutos.',
        });
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    loadRestaurants();
  }, []);

  const handleCreateRestaurant = () => {
    if (!currentUser) {
      setFeedback({ type: 'error', text: 'Inicia sesión para guardar un restaurante.' });
      return;
    }

    setIsSaving(true);
    createRecipe(createDemoRestaurant)
      .then((response) => {
        if (response.status === 'ok') {
          setRestaurants((currentRestaurants) => [response.data, ...currentRestaurants]);
          setFeedback({ type: 'success', text: 'El restaurante se guardó correctamente.' });
        } else {
          setFeedback({ type: 'error', text: response.message || 'No pudimos guardar la información.' });
        }
      })
      .catch(() => {
        setFeedback({
          type: 'error',
          text: 'Se produjo un error al guardar la información. Inténtalo nuevamente.',
        });
      })
      .finally(() => setIsSaving(false));
  };

  return (
    <main>
      <section className="hero-section">
        <div className="hero-content">
          <p className="kicker">Restaurantes aptos cerca de ti</p>
          <h1>{currentUser ? `Hola, ${currentUser.name}` : 'Descubre lugares para ti'}</h1>
          <p>
            {currentUser
              ? 'Tu sesión está activa. Explora opciones, revisa detalles y guarda lugares para volver a encontrarlos cuando los necesites.'
              : 'Lyria te ayuda a encontrar restaurantes con opciones sin TACC, sin lactosa, veganas o adaptadas a tus restricciones.'}
          </p>

          <div className="hero-actions">
            {currentUser ? (
              <button className="primary-button" type="button" onClick={handleCreateRestaurant} disabled={isSaving}>
                {isSaving ? 'Guardando...' : 'Guardar restaurante'}
              </button>
            ) : (
              <>
                <Link className="primary-button" to="/register">
                  Crear cuenta
                </Link>
                <Link className="secondary-button" to="/login">
                  Iniciar sesión
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="hero-image-card">
          <img src={heroImage} alt="Mesa de restaurante con platos frescos" />
          <div className="floating-card">
            <strong>Encuentra opciones aptas</strong>
            <span>Sin TACC · Vegano · Sin lactosa</span>
          </div>
        </div>
      </section>

      <section className="steps-section" id="como-funciona">
        <div className="section-title">
          <p className="kicker">Cómo funciona</p>
          <h2>Una búsqueda más simple y segura</h2>
        </div>

        <div className="steps-grid">
          <article>
            <span>01</span>
            <h3>Elige tus filtros</h3>
            <p>Selecciona tus restricciones alimentarias y encuentra opciones compatibles.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Revisa cada lugar</h3>
            <p>Mira etiquetas, imágenes reales y datos importantes antes de decidir.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Guarda favoritos</h3>
            <p>Inicia sesión para conservar tus opciones preferidas y acceder a ellas más rápido.</p>
          </article>
        </div>
      </section>

      <section className="restaurants-section" id="restaurantes">
        <div className="section-title section-title-row">
          <div>
            <p className="kicker">Explorar</p>
            <h2>Opciones destacadas</h2>
          </div>
          <p className="soft-note">Descubre restaurantes pensados para que elegir dónde comer sea mucho más fácil.</p>
        </div>

        {isLoading && <p className="empty-text">Cargando opciones...</p>}
        <FeedbackMessage type={feedback.type} text={feedback.text} />

        {!isLoading && restaurants.length === 0 && !feedback.text && (
          <section className="empty-card">
            <h3>Todavía no hay restaurantes cargados</h3>
            <p>Inicia sesión y guarda la primera opción para comenzar.</p>
          </section>
        )}

        <section className="restaurant-grid">
          {restaurants.map((restaurant) => (
            <article className="restaurant-card" key={restaurant._id}>
              <div className="restaurant-image">
                {restaurant.image && <img src={restaurant.image} alt={restaurant.title} />}
              </div>
              <div className="restaurant-body">
                <p className="restaurant-category">{restaurant.category || 'Apto'}</p>
                <h3>{restaurant.title}</h3>
                <p>{restaurant.description}</p>
                <Link className="text-link" to={`/detail/${restaurant._id}`}>
                  Ver detalle
                </Link>
              </div>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}

export default Home;

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import FeedbackMessage from '../components/FeedbackMessage.jsx';
import { getRecipeById } from '../services/api.js';

const fallbackImage =
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80';

function Detail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getRecipeById(id)
      .then((response) => {
        if (response.status === 'ok') {
          setRecipe(response.data);
        } else {
          setFeedback({ type: 'error', text: response.message });
        }
      })
      .catch(() => {
        setFeedback({ type: 'error', text: 'No se pudo cargar el detalle.' });
      })
      .finally(() => setIsLoading(false));
  }, [id]);

  return (
    <main className="page">
      <Link className="text-link" to="/">
        Volver al home
      </Link>

      {isLoading && <p className="empty-text">Cargando detalle...</p>}
      <FeedbackMessage type={feedback.type} text={feedback.text} />

      {recipe && (
        <section className="detail-card">
          <img className="detail-image" src={recipe.image || fallbackImage} alt={recipe.title} />
          <div className="detail-content">
            <p className="kicker">{recipe.category || 'Detalle'}</p>
            <h2>{recipe.title}</h2>
            <p>{recipe.description}</p>

            <div className="detail-info">
              <p>
                <strong>Restricciones:</strong> {formatList(recipe.restrictions)}
              </p>
              <p>
                <strong>Ingredientes:</strong> {formatList(recipe.ingredients)}
              </p>
              <p>
                <strong>Preparación:</strong> {recipe.preparation || 'Sin información.'}
              </p>
              <p>
                <strong>Tiempo:</strong> {recipe.preparationTime || 'Sin información.'}
              </p>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

const formatList = (value) => {
  if (Array.isArray(value) && value.length > 0) return value.join(', ');
  if (typeof value === 'string' && value.trim()) return value;
  return 'Sin información.';
};

export default Detail;

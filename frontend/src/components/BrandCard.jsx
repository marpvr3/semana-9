import LogoLyria from './LogoLyria.jsx';

function BrandCard() {
  return (
    <aside className="brand-panel">
      <LogoLyria />
      <div>
        <p className="kicker">Registro de usuarios</p>
        <h1>Encuentra lugares para comer con más tranquilidad.</h1>
        <p>
          Lyria ayuda a buscar restaurantes con opciones aptas, filtros por necesidad alimentaria
          y reseñas pensadas para decidir mejor antes de salir.
        </p>
      </div>
      <div className="tags">
        <span>Sin TACC</span>
        <span>Vegano</span>
        <span>Sin lactosa</span>
      </div>
    </aside>
  );
}

export default BrandCard;

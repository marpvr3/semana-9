import { useEffect, useState } from 'react';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import AppRoutes from './router/AppRoutes.jsx';
import { clearSession, getStoredUser } from './services/session.js';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    setCurrentUser(getStoredUser());
  }, []);

  const handleLogout = () => {
    clearSession();
    setCurrentUser(null);
  };

  return (
    <>
      <Header currentUser={currentUser} onLogout={handleLogout} />
      <AppRoutes currentUser={currentUser} onLogin={setCurrentUser} />
      <Footer description="Lyria · Restaurantes aptos para elegir con tranquilidad" />
    </>
  );
}

export default App;

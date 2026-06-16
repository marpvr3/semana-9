import { Route, Routes } from 'react-router-dom';
import Detail from '../pages/Detail.jsx';
import Home from '../pages/Home.jsx';
import Login from '../pages/Login.jsx';
import NotFound from '../pages/NotFound.jsx';
import Register from '../pages/Register.jsx';

function AppRoutes({ currentUser, onLogin }) {
  return (
    <Routes>
      <Route path="/" element={<Home currentUser={currentUser} />} />
      <Route path="/login" element={<Login onLogin={onLogin} />} />
      <Route path="/register" element={<Register onLogin={onLogin} />} />
      <Route path="/detail/:id" element={<Detail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;

import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';//style
import 'bootstrap/dist/js/bootstrap.bundle.min.js';//add functionality
import '@fortawesome/fontawesome-free/css/all.min.css';//fontawesome icons
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LandingPage from './components/pages/LandingPage';
import LoginPage from './components/pages/LoginPage';

import AdminDashboard from './components/pages/AdminDashboard';
import ProtectedRoutes from './components/pages/ProtectedRoutes';

function App() {
  return (
   <BrowserRouter>
    <Routes>
        <Route path='/' element={<LandingPage/>}></Route>
        <Route path='/login' element={<LoginPage/>}></Route>
        {/* protected routes */}
        <Route path='/admin' element={
          <ProtectedRoutes requiredRole="admin">
            <AdminDashboard/>
          </ProtectedRoutes>
        }></Route>
    </Routes>
    </BrowserRouter>
  );
}

export default App;

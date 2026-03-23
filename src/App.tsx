import NavRoute from './components/NavRoute';
import './assets/css/style.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <NavRoute />
    </AuthProvider>
  )
}

export default App

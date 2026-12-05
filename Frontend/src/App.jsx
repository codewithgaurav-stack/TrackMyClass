import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';

const AppContent = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="app-shell">
        <Navbar />
        <div className="loading-screen">Loading TrackMyClass...</div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Navbar />
      <div className="app-main">{user ? <Dashboard /> : <AuthPage />}</div>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
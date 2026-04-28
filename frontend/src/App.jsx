import { useAuth } from "./context/AuthContext";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";

const App = () => {
  const { token, bootstrapping } = useAuth();

  if (bootstrapping) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-app bg-hero-radial px-6">
        <div className="glass-panel w-full max-w-md animate-pulse p-8 text-center">
          <div className="theme-soft mx-auto mb-4 h-4 w-24 rounded-full" />
          <div className="theme-soft mx-auto h-12 w-3/4 rounded-3xl" />
        </div>
      </div>
    );
  }

  return token ? <DashboardPage /> : <AuthPage />;
};

export default App;

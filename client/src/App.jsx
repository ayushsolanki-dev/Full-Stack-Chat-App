import { useAuth } from './context/AuthContext.jsx';
import AuthPage from './pages/AuthPage.jsx';
import ChatPage from './pages/ChatPage.jsx';

export default function App() {
  const { session } = useAuth();
  return session ? <ChatPage /> : <AuthPage />;
}

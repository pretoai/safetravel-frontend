
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import HelpChatButton from './components/help/HelpChatButton.tsx'

createRoot(document.getElementById("root")!).render(
  <>
    <App />
    <HelpChatButton />
  </>
);

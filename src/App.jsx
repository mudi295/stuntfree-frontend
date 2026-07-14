// src/App.jsx
import ChatWidget from './features/chat/ChatWidget';

function App() {
  return (
    <div style={{ 
      backgroundColor: '#f0f2f5', 
      minHeight: '100vh', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center' 
    }}>
      <ChatWidget />
    </div>
  );
}

export default App;
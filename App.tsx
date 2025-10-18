import React from 'react';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen flex flex-col items-center justify-center p-4 font-sans">
       <div className="w-full max-w-2xl h-[90vh] flex flex-col">
          <header className="bg-blue-600 dark:bg-blue-800 text-white p-4 rounded-t-xl shadow-lg flex items-center">
              <img src="https://picsum.photos/40/40" alt="logo" className="rounded-full mr-4"/>
              <div>
                  <h1 className="text-xl font-bold">Surabaya Public Transport Finder</h1>
                  <p className="text-sm opacity-90">Your AI assistant for Suroboyo Bus & Wira Wiri feeder routes</p>
              </div>
          </header>
          <ChatInterface />
       </div>
    </div>
  );
};

export default App;
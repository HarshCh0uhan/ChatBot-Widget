import React from 'react';
import ChatbotWidget from './components/ChatbotWidget';

function App() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Embeddable Chatbot Widget Demo
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Click the chat button in the bottom right corner to start a conversation!
          </p>

          {/* <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Features</h2>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-purple-600 mr-2">✓</span>
                <span>Clean and modern UI with smooth animations</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-2">✓</span>
                <span>Interactive quick reply buttons for better UX</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-2">✓</span>
                <span>Conversational flow with user information collection</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-2">✓</span>
                <span>Keyword-based intelligent responses</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-2">✓</span>
                <span>Embeddable into any website with a single script tag</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-2">✓</span>
                <span>Fully responsive and mobile-friendly</span>
              </li>
            </ul>
          </div> */}

          <div className="bg-gray-700 rounded-lg shadow-lg p-8 text-white">
            <h2 className="text-2xl font-semibold mb-4">Try These Prompts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-white/10 rounded-lg p-3">
                <p className="font-medium">"Hello"</p>
                <p className="text-sm text-purple-100">Basic greeting response</p>
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <p className="font-medium">"Get Support"</p>
                <p className="text-sm text-purple-100">Access support options</p>
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <p className="font-medium">"Pricing"</p>
                <p className="text-sm text-purple-100">View pricing plans</p>
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <p className="font-medium">"Talk to Human"</p>
                <p className="text-sm text-purple-100">Information collection flow</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ChatbotWidget />
    </div>
  );
}

export default App;

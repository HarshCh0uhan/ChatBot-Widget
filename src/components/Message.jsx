import React from 'react';

const Message = ({ message }) => {
  const isBot = message.sender === 'bot';

  return (
    <div className={`flex ${isBot ? 'items-start' : 'items-end justify-end'} space-x-2 animate-fadeIn`}>
      {isBot && (
        <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </div>
      )}

      <div className={`max-w-[70%] ${isBot ? 'bg-white rounded-2xl rounded-tl-none' : 'bg-gray-500 text-white rounded-2xl rounded-tr-none'} px-4 py-3 shadow-sm`}>
        <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
        <span className={`text-xs ${isBot ? 'text-gray-400' : 'text-purple-100'} mt-1 block`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
};

export default Message;
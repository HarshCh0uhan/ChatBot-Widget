import React from 'react';

const QuickReplies = ({ replies, onReplyClick }) => {
  return (
    <div className="flex flex-wrap gap-2 ml-10 animate-fadeIn">
      {replies.map((reply, index) => (
        <button
          key={index}
          onClick={() => onReplyClick(reply)}
          className="px-4 py-2 bg-white border-2 border-gray-400 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-400 hover:text-white transition-all transform hover:scale-105 shadow-sm"
        >
          {reply.icon && <span className="mr-1">{reply.icon}</span>}
          {reply.text}
        </button>
      ))}
    </div>
  );
};

export default QuickReplies;
# Embeddable Chatbot Widget

A modern, interactive chatbot widget built with React that can be easily embedded into any website. Features a clean UI, conversational flows, and intelligent response handling.

## Features

-  **Modern UI** - Clean and responsive design with smooth animations
-  **Conversational Flow** - Multi-step conversation handling with context awareness
-  **Quick Replies** - Interactive button-based responses for better UX
-  **Fully Responsive** - Works seamlessly on desktop and mobile devices
-  **User Information Collection** - Built-in forms for collecting user details
-  **Keyword Recognition** - Intelligent response system based on user input
-  **Easy Embedding** - Simple integration into any website
-  **Smooth Animations** - Elegant transitions and typing indicators

## Demo

Click the chat button in the bottom right corner to start a conversation!

### Try These Prompts:
- "Hello" - Basic greeting response
- "Get Support" - Access support options
- "Pricing" - View pricing plans
- "Talk to Human" - Information collection flow

## Tech Stack

- **React 18+** - UI framework
- **Tailwind CSS** - Styling and responsive design
- **Vite** - Build tool and development server

## Installation

### Prerequisites

- Node.js 16+ and npm/yarn installed

### Steps

1. Clone the repository:
```bash
git clone https://github.com/yourusername/chatbot-widget.git
cd chatbot-widget
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── ChatbotWidget.jsx    # Main chatbot component
│   ├── Message.jsx           # Individual message component
│   └── QuickReplies.jsx      # Quick reply buttons component
├── utils/
│   └── constant.js           # Conversation flows and responses
├── App.jsx                   # Main application component
├── main.jsx                  # Application entry point
└── index.css                 # Global styles
```

## Usage

### Basic Implementation

The chatbot widget is already integrated into the main App component:

```jsx
import ChatbotWidget from './components/ChatbotWidget';

function App() {
  return (
    <div>
      <ChatbotWidget />
    </div>
  );
}
```

### Customizing Conversation Flows

Edit `src/utils/constant.js` to customize conversation flows:

```javascript
export const conversationFlow = {
  welcome: {
    message: "Your custom welcome message",
    quickReplies: [
      { text: "Option 1", value: "option1" },
      { text: "Option 2", value: "option2" }
    ]
  },
  // Add more flows...
};
```

### Adding New Responses

Add keyword-based responses in the `keywordResponses` object:

```javascript
const keywordResponses = {
  yourKeyword: "Your custom response here",
  // Add more keywords...
};
```

### Customizing Styles

The widget uses Tailwind CSS. Modify classes in components to customize:

- **Colors**: Change `bg-gray-600` to your brand color
- **Dimensions**: Adjust `w-[380px] h-[600px]` for widget size
- **Position**: Modify `bottom-6 right-6` for button placement

## Conversation Flow Examples

### Support Flow
```
User: "Get Support"
Bot: Offers support categories (Technical, Account, Billing, General)
User: Selects category
Bot: Provides relevant assistance
```

### Human Handoff Flow
```
User: "Talk to Human"
Bot: Requests name
User: Provides name
Bot: Requests email
User: Provides email
Bot: Requests phone (optional)
User: Provides phone
Bot: Confirms information and notifies about follow-up
```

### Product Information Flow
```
User: "Product Info"
Bot: Lists available products with pricing
User: Selects product
Bot: Provides detailed information
```

## Customization Guide

### Changing Brand Colors

1. Update the primary color in `ChatbotWidget.jsx`:
```jsx
// Change from gray-600 to your color
className="bg-your-color-600"
```

2. Update quick reply buttons in `QuickReplies.jsx`:
```jsx
className="border-your-color-400 hover:bg-your-color-400"
```

### Adjusting Widget Size

In `ChatbotWidget.jsx`, modify the dimensions:
```jsx
<div className="w-[380px] h-[600px]">
  {/* Adjust width and height as needed */}
</div>
```

## Features Breakdown

### 1. Message System
- User and bot messages with distinct styling
- Timestamp display
- Smooth animations on message appearance

### 2. Quick Replies
- Clickable button options
- Customizable with icons
- Hover effects and animations

### 3. Typing Indicator
- Animated dots showing bot is "typing"
- Creates natural conversation feel
- Configurable delay

### 4. Information Collection
- Multi-step form flows
- Email validation
- Context-aware prompts

### 5. Conversation State Management
- Tracks current conversation step
- Maintains user information
- Handles conversation context

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Acknowledgments

- Built with React and Vite
- Styled with Tailwind CSS
- Icons from Heroicons

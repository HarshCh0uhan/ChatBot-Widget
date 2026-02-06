export const conversationFlow = {
  welcome: {
    message: "Hi! I'm your virtual assistant. How can I help you today?",
    quickReplies: [
      { text: "Get Support", value: "support", },
      { text: "Product Info", value: "products" },
      { text: "Pricing", value: "pricing" },
      { text: "Talk to Human", value: "human" }
    ]
  },

  support: {
    message: "I'd be happy to help! What kind of support do you need?",
    quickReplies: [
      { text: "Technical Issue", value: "technical" },
      { text: "Account Help", value: "account" },
      { text: "Billing Question", value: "billing" },
      { text: "General Question", value: "general" }
    ]
  },

  products: {
    message: "Great! We offer several products:\n\n Mobile App - $9.99/mo\n Web Platform - $19.99/mo\n Enterprise Suite - Custom pricing\n\nWhich one interests you?",
    quickReplies: [
      { text: "Mobile App", value: "mobile" },
      { text: "Web Platform", value: "web" },
      { text: "Enterprise", value: "enterprise" },
      { text: "Compare All", value: "compare" }
    ]
  },

  pricing: {
    message: "Our pricing plans:\n\n Starter: $9/mo - Perfect for individuals\n Pro: $29/mo - For growing teams\n Enterprise: Custom - Large organizations\n\nWould you like to start a free trial?",
    quickReplies: [
      { text: "Start Free Trial", value: "trial" },
      { text: "Contact Sales", value: "sales" },
      { text: "Learn More", value: "learn_more" }
    ]
  }
};

const keywordResponses = {
  hello: "Hello! How can I assist you today? ",
  hi: "Hi there! What can I help you with?",
  help: "I'm here to help! You can ask me about our products, pricing, support, or talk to a human representative.",
  thanks: "You're welcome! Is there anything else I can help you with?",
  thank: "Happy to help! Let me know if you need anything else. ",
  bye: "Goodbye! Feel free to reach out anytime you need assistance. Have a great day! ",
  pricing: "Our plans start at $9/month. Would you like to see all pricing options?",
  price: "We have flexible pricing starting from $9/month. Want to know more?",
  feature: "Our platform includes chat support, analytics, integrations, and 24/7 monitoring. What specific feature interests you?",
  demo: "I'd love to arrange a demo for you! Could you share your name and email?",
  contact: "You can reach us at support@company.com or call +1-800-123-4567. Would you like me to connect you with our team?",
};

export const collectUserInfo = (step, userMessage, userInfo) => {
  switch(step) {
    case 'collect_name':
      return {
        message: `Nice to meet you, ${userMessage}! What's your email address so we can send you more information?`,
        nextStep: 'collect_email',
        collectInfo: { name: userMessage }
      };

    case 'collect_email':
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailRegex.test(userMessage)) {
        return {
          message: `Perfect, ${userInfo.name}! And what's your phone number? (Optional)`,
          nextStep: 'collect_phone',
          collectInfo: { email: userMessage }
        };
      } else {
        return {
          message: "That doesn't look like a valid email. Could you try again?",
          nextStep: 'collect_email'
        };
      }

    case 'collect_phone':
      return {
        message: `Thank you, ${userInfo.name}! \n\nHere's what I have:\n Email: ${userInfo.email}\n Phone: ${userMessage}\n\nOur team will reach out within 24 hours. Is there anything else I can help with?`,
        nextStep: 'complete',
        collectInfo: { phone: userMessage },
        quickReplies: [
          { text: "Ask Another Question", value: "restart" },
          { text: "No, I'm Good", value: "end" }
        ]
      };

    default:
      return null;
  }
};

export const getResponse = (userMessage, currentStep, userInfo) => {
  const message = userMessage.toLowerCase().trim();

  if (currentStep.startsWith('collect_')) {
    const collectionResponse = collectUserInfo(currentStep, userMessage, userInfo);
    if (collectionResponse) return collectionResponse;
  }

  switch(message) {
    case 'support':
      return {
        message: conversationFlow.support.message,
        quickReplies: conversationFlow.support.quickReplies,
        nextStep: 'support'
      };

    case 'products':
      return {
        message: conversationFlow.products.message,
        quickReplies: conversationFlow.products.quickReplies,
        nextStep: 'products'
      };

    case 'pricing':
      return {
        message: conversationFlow.pricing.message,
        quickReplies: conversationFlow.pricing.quickReplies,
        nextStep: 'pricing'
      };

    case 'human':
    case 'talk to human':
      return {
        message: "I'll connect you with a human agent. First, let me collect some information.\n\nWhat's your name?",
        nextStep: 'collect_name'
      };

    case 'trial':
    case 'start free trial':
      return {
        message: "Awesome! Let's get you started with a 14-day free trial. \n\nWhat's your name?",
        nextStep: 'collect_name'
      };

    case 'technical':
      return {
        message: "I understand you're facing a technical issue. Could you describe the problem you're experiencing?",
        nextStep: 'technical_support'
      };

    case 'account':
      return {
        message: "I can help with account-related questions. What do you need help with?\n\n• Reset password\n• Update profile\n• Delete account\n• Other",
        quickReplies: [
          { text: "Reset Password", value: "reset_pass" },
          { text: "Update Profile", value: "update_profile" },
          { text: "Delete Account", value: "delete_account" }
        ]
      };

    case 'billing':
      return {
        message: "For billing questions, I can help with:\n\n Payment methods\n Invoices\n Subscription changes\n Cancellations\n\nWhat do you need?",
        quickReplies: [
          { text: "View Invoice", value: "invoice" },
          { text: "Update Payment", value: "payment" },
          { text: "Cancel Plan", value: "cancel" }
        ]
      };

    case 'restart':
      return {
        message: "Sure! How can I help you?",
        quickReplies: conversationFlow.welcome.quickReplies,
        nextStep: 'welcome'
      };

    case 'end':
      return {
        message: "Great! Have a wonderful day! Feel free to come back anytime. ",
        nextStep: 'ended'
      };

    default:
      for (const [keyword, response] of Object.entries(keywordResponses)) {
        if (message.includes(keyword)) {
          return {
            message: response,
            quickReplies: [
              { text: "Main Menu", value: "restart" },
              { text: "Talk to Human", value: "human" }
            ]
          };
        }
      }

      return {
        message: "I'm not sure I understand. Could you rephrase that, or choose one of these options?",
        quickReplies: conversationFlow.welcome.quickReplies,
        nextStep: 'welcome'
      };
  }
};
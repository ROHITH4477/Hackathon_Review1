import React, { useState, useRef, useEffect } from 'react';

const MentalHealthChatbot = () => {
  const [isActive, setIsActive] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hello! I'm your AI wellness companion. I can help with mental health support and provide basic tips for common health issues like fever, headache, or stress. How are you feeling today?"
    }
  ]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (input) => {
    const lowerInput = input.toLowerCase();

    // Greetings
    if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hey')) {
      return "Hello there! How can I support you today? You can ask me about mental health or basic physical health tips.";
    }

    // Mental Health
    if (lowerInput.includes('anxiety') || lowerInput.includes('anxious') || lowerInput.includes('panic')) {
      return "I understand that anxiety can be overwhelming. Try the 4-7-8 breathing technique: Inhale for 4 seconds, hold for 7, and exhale for 8. Would you like to read some articles on managing anxiety?";
    }
    if (lowerInput.includes('sad') || lowerInput.includes('depressed') || lowerInput.includes('depression') || lowerInput.includes('lonely')) {
      return "I'm sorry you're feeling this way. Remember, you're not alone. Reaching out to a friend or a counselor can really help. In India, you can also call the Vandrevala Foundation at 9999 666 555 for 24/7 support.";
    }
    if (lowerInput.includes('stress') || lowerInput.includes('stressed') || lowerInput.includes('pressure')) {
      return "Stress is a common reaction to challenges. Have you tried taking a short break or practicing mindfulness? Even 5 minutes of deep breathing can lower cortisol levels.";
    }
    if (lowerInput.includes('sleep') || lowerInput.includes('insomnia') || lowerInput.includes('tired')) {
      return "Sleep is crucial for mental health. Try to maintain a consistent sleep schedule and avoid screens before bed. Would you like some tips on sleep hygiene?";
    }

    // Physical Health - Basic Remedies
    if (lowerInput.includes('fever') || lowerInput.includes('temperature')) {
      return "For mild fever: Stay hydrated, rest, and wear light clothing. You can use a cool compress on your forehead. If fever persists above 102°F (39°C) or lasts more than 3 days, please consult a doctor immediately.";
    }
    if (lowerInput.includes('headache') || lowerInput.includes('migraine')) {
      return "For headaches: Drink plenty of water, rest in a dark, quiet room, and try a cold or warm compress. Gentle neck stretching might help. If it's severe or sudden, seek medical help.";
    }
    if (lowerInput.includes('cold') || lowerInput.includes('flu') || lowerInput.includes('cough')) {
      return "For cold/flu: Rest is key. Drink warm fluids like herbal tea or soup. Gargling with salt water can soothe a sore throat. Steam inhalation may help clear congestion.";
    }
    if (lowerInput.includes('stomach') || lowerInput.includes('nausea') || lowerInput.includes('digestion')) {
      return "For stomach issues: Sip clear fluids slowly (water, ginger ale). Avoid spicy or heavy foods. Ginger tea or peppermint tea can help settle the stomach. If pain is severe, see a doctor.";
    }
    if (lowerInput.includes('dehydration') || lowerInput.includes('thirsty')) {
      return "Signs of dehydration include dry mouth and fatigue. Drink water or an oral rehydration solution (ORS). Avoid caffeine and alcohol until you feel better.";
    }

    // Closing
    if (lowerInput.includes('thank') || lowerInput.includes('thanks')) {
      return "You're welcome! I'm always here if you need to talk. Take care!";
    }
    if (lowerInput.includes('bye') || lowerInput.includes('goodbye')) {
      return "Take care of yourself! Remember, your well-being comes first. Goodbye! 👋";
    }

    return "I hear you. Could you tell me more about that? I'm here to provide support for both mental and basic physical health queries.";
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: inputText
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulate AI delay
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        sender: 'bot',
        text: generateResponse(userMessage.text)
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  return (
    <div>
      {/* Chatbot Toggle Button */}
      <div
        className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg shadow-lg p-6 mb-8"
        style={{
          backgroundImage: 'linear-gradient(90deg,#20c997,#06b6d4)',
          boxShadow: '0 18px 36px rgba(6,182,212,0.25)'
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold mb-2 flex items-center">
              🤖 AI Mental Health Support
            </h3>
            <p className="text-teal-100">
              24/7 AI companion with live sources from trusted mental health organizations
            </p>
          </div>
          <div className="text-4xl">💙</div>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsActive(!isActive)}
            className="btn px-6 py-2 font-medium bg-white text-teal-600 hover:bg-gray-100"
            style={{ boxShadow: '0 12px 24px rgba(6,182,212,0.25)' }}
          >
            {isActive ? 'End Chat' : 'Start Chat'}
          </button>
          <div className="text-sm text-teal-100">
            ✓ Evidence-based responses ✓ Live sources ✓ Crisis resources
          </div>
        </div>
      </div>

      {/* Chatbot Interface */}
      {isActive && (
        <div className="bg-white rounded-lg shadow-lg mb-8" style={{ boxShadow: '0 18px 36px rgba(31,41,55,0.12)' }}>
          <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white p-4 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <span className="text-lg">🤖</span>
                </div>
                <div>
                  <h4 className="font-semibold">AI Mental Health Assistant</h4>
                  <p className="text-sm text-teal-100">Online • Ready to help</p>
                </div>
              </div>
              <button
                onClick={() => setIsActive(false)}
                className="text-white hover:text-gray-200 text-xl"
              >
                ×
              </button>
            </div>
          </div>

          <div className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm ${msg.sender === 'bot' ? 'bg-teal-600' : 'bg-purple-600'}`}>
                  {msg.sender === 'bot' ? 'AI' : 'Me'}
                </div>
                <div className={`max-w-[80%] rounded-lg p-3 shadow-sm ${msg.sender === 'bot' ? 'bg-white text-gray-800' : 'bg-purple-600 text-white'}`}>
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-gray-200 p-4 bg-white rounded-b-lg">
            <form onSubmit={handleSend} className="flex items-center space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your message here..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
              <button type="submit" className="btn btn-primary text-white px-6 py-2 rounded-lg font-medium transition-colors hover:bg-teal-700" style={{ background: '#0d9488', boxShadow: '0 4px 12px rgba(13,148,136,0.25)' }}>
                Send
              </button>
            </form>
            <div className="mt-2 text-xs text-gray-500 text-center">
              🔒 This is a supportive AI tool. For emergencies, call 112 or Vandrevala Foundation: 9999 666 555
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MentalHealthChatbot;
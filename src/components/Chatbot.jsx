import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Mic } from 'lucide-react';

// Mock database mapping books to their physical location and category
const booksDatabase = [
  { title: 'harry potter', category: 'fantasy', stack: 'A3', row: '4' },
  { title: 'the hobbit', category: 'fantasy', stack: 'A3', row: '5' },
  { title: 'design patterns', category: 'technology', stack: 'C1', row: '2' },
  { title: 'clean code', category: 'technology', stack: 'C1', row: '3' },
  { title: 'the pragmatic programmer', category: 'technology', stack: 'C1', row: '4' },
  { title: 'the great gatsby', category: 'fiction', stack: 'F2', row: '1' },
  { title: '1984', category: 'fiction', stack: 'F3', row: '5' },
  { title: 'brave new world', category: 'fiction', stack: 'F3', row: '6' },
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I can help you find books. Which book are you looking for?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support speech recognition.");
      return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => setIsListening(true);
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error', event.error);
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);

    recognition.start();
  };
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const currentInput = input;
    const newMessages = [...messages, { text: currentInput, sender: 'user' }];
    setMessages(newMessages);
    setInput('');

    const query = currentInput.toLowerCase();
    let replyText = "I couldn't find that book. Could you check the spelling?";

    // Check if any known book title is in the user's message
    const foundBook = booksDatabase.find(book => query.includes(book.title));
    
    if (foundBook) {
      replyText = `Yes, we have "${foundBook.title.toUpperCase()}". You can find it in Stack ${foundBook.stack}, Row ${foundBook.row}.`;
      
      // Find recommendations
      const recommendations = booksDatabase.filter(
        b => b.category === foundBook.category && b.title !== foundBook.title
      );

      if (recommendations.length > 0) {
        const recTitles = recommendations.map(b => `"${b.title.toUpperCase()}"`).join(', ');
        replyText += ` Since you are looking for ${foundBook.category} books, we also recommend: ${recTitles}.`;
      }
    } else if (query.includes('hello') || query.includes('hi')) {
      replyText = "Hi there! How can I help you find a book today?";
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(replyText);
      window.speechSynthesis.speak(utterance);
    }

    // Simulate UI delay
    setTimeout(() => {
      setMessages(msgs => [...msgs, { text: replyText, sender: 'bot' }]);
    }, 600);
  };

  return (
    <>
      <button 
        className={`chatbot-fab ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Chatbot"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      {isOpen && (
        <div className="chatbot-window">
          <div className="chat-header">
            <h3><Bot size={20} /> Library Assistant</h3>
            <button 
              className="btn-icon" 
              style={{ color: 'white', padding: 0 }} 
              onClick={() => setIsOpen(false)}
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-input-container" onSubmit={handleSend}>
            <button 
              type="button" 
              className="btn-icon"
              onClick={startListening}
              style={{ color: isListening ? 'var(--danger)' : 'var(--text-secondary)' }}
              title="Voice Input"
            >
              <Mic size={18} />
            </button>
            <input 
              type="text" 
              className="chat-input" 
              placeholder="Search e.g., 1984..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="chat-send" aria-label="Send">
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;

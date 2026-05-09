import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import './FloatingAIBot.css';

export default function FloatingAIBot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        className="floating-bot"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open AI assistant"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {isOpen && (
        <div className="floating-bot-modal">
          <div className="modal-header">
            <h3>Infou AI Assistant</h3>
            <button 
              onClick={() => setIsOpen(false)}
              className="modal-close"
            >
              <X size={20} />
            </button>
          </div>
          <div className="modal-content">
            <p>Hi! I'm here to help you find the right schemes for your business. What would you like to know?</p>
          </div>
          <div className="modal-input">
            <input 
              type="text" 
              placeholder="Ask me anything..." 
              className="modal-input-field"
            />
            <button className="modal-send">Send</button>
          </div>
        </div>
      )}
    </>
  );
}

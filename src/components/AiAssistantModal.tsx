import React, { useState } from 'react';
import { X, Sparkles, Send, Bot, User, ShieldCheck, ShoppingBag, ArrowRight } from 'lucide-react';
import { ViewMode, Product } from '../types';
import { MOCK_PRODUCTS } from '../data/mockData';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewMode) => void;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onNavigate
}) => {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Salam! I am your AI Heritage Shopping Concierge for Global Bangladesh Marketplace. How can I assist you today? I can recommend authentic GI Jamdani sarees, Rajshahi silks, Walton electronics, or Sylhet tea based on your occasion and budget.',
      products: [] as Product[]
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSendQuery = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim()) return;

    const newMsgs = [...messages, { sender: 'user', text: textToSend, products: [] }];
    setMessages(newMsgs);
    setInputQuery('');
    setLoading(true);

    // Smart recommendations matching
    setTimeout(() => {
      let matchedProds = MOCK_PRODUCTS.slice(0, 2);
      let replyText = 'Here are authentic recommended items from our certified artisans:';

      const q = textToSend.toLowerCase();
      if (q.includes('jamdani') || q.includes('saree') || q.includes('wedding')) {
        matchedProds = MOCK_PRODUCTS.filter(p => p.category === 'Heritage GI' || p.category === 'Fashion & Muslin');
        replyText = 'Dhakai Jamdani & Rajshahi Silk are premier UNESCO Intangible Cultural Heritage items. Here are top-rated handwoven sarees:';
      } else if (q.includes('tv') || q.includes('walton') || q.includes('electronics')) {
        matchedProds = MOCK_PRODUCTS.filter(p => p.category === 'Electronics & Gadgets');
        replyText = 'Walton High-Tech Industries produces official 4K Google TVs and smart appliances with 5-year panel warranty:';
      } else if (q.includes('tea') || q.includes('hilsa') || q.includes('food')) {
        matchedProds = MOCK_PRODUCTS.filter(p => p.category === 'Organic Groceries & Tea');
        replyText = 'Our organic foods come directly from Sreemangal tea gardens and Chandpur Padma river fisheries:';
      }

      setMessages(prev => [
        ...prev,
        { sender: 'ai', text: replyText, products: matchedProds }
      ]);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 text-white rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl flex flex-col h-[550px] animate-in zoom-in-95">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-emerald-900 via-slate-900 to-rose-900 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <h3 className="font-serif font-black text-sm text-white">AI Heritage Shopping Concierge</h3>
              <p className="text-[10px] text-amber-300">Powered by Gemini AI • Authentic Bangladesh Advisor</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Suggested Prompts */}
        <div className="p-3 bg-slate-950/80 border-b border-slate-800 flex gap-2 overflow-x-auto text-[11px] font-bold">
          {[
            ' Wedding Jamdani Sarees under ৳15,000',
            ' Walton 4K Google TV specs',
            ' Sreemangal Orthodox Tea details'
          ].map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendQuery(prompt)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-full whitespace-nowrap cursor-pointer transition-colors border border-slate-700"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat History */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
          {messages.map((msg, i) => (
            <div key={i} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`p-3.5 rounded-2xl max-w-[85%] leading-relaxed ${
                msg.sender === 'user' 
                  ? 'bg-rose-600 text-white rounded-br-none font-medium' 
                  : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-bl-none'
              }`}>
                {msg.text}
              </div>

              {/* Render Recommended Products if present */}
              {msg.products && msg.products.length > 0 && (
                <div className="grid grid-cols-2 gap-2 mt-2 max-w-[85%]">
                  {msg.products.map((p) => (
                    <div 
                      key={p.id}
                      onClick={() => {
                        onSelectProduct(p);
                        onClose();
                        onNavigate('product-detail');
                      }}
                      className="bg-slate-800 p-2 rounded-xl border border-slate-700 hover:border-emerald-500 cursor-pointer transition-all space-y-1"
                    >
                      <img src={p.images[0]} alt={p.name} className="w-full h-20 object-cover rounded-lg" />
                      <p className="font-bold text-[11px] text-white line-clamp-1">{p.name}</p>
                      <p className="font-black text-amber-300 text-xs font-serif">৳{p.price.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold animate-pulse">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>AI is searching authentic Bangladeshi collections...</span>
            </div>
          )}
        </div>

        {/* Input */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSendQuery();
          }} 
          className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask about Jamdani, Rajshahi Silk, Walton TV..."
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-emerald-500"
          />
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-xl cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};

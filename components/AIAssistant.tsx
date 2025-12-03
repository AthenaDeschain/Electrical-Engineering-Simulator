import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Sparkles, Loader2 } from 'lucide-react';
import { ChatMessage, CircuitComponent, Wire } from '../types';
import { analyzeCircuit } from '../services/geminiService';

interface AIAssistantProps {
  components: CircuitComponent[];
  wires: Wire[];
}

const AIAssistant: React.FC<AIAssistantProps> = ({ components, wires }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello! I'm your CircuitMind assistant. Build a circuit and ask me to analyze it, or ask for design tips.", timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const responseText = await analyzeCircuit(components, wires, userMsg.text);

    const modelMsg: ChatMessage = { role: 'model', text: responseText, timestamp: Date.now() };
    setMessages(prev => [...prev, modelMsg]);
    setLoading(false);
  };

  return (
    <div className="w-80 bg-slate-900 border-l border-slate-700 flex flex-col h-full">
      <div className="p-4 border-b border-slate-700 flex items-center gap-2 bg-slate-800/50">
        <Sparkles className="text-purple-400 w-5 h-5" />
        <h2 className="font-bold text-slate-200">Circuit Copilot</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-lg p-3 text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-800 text-slate-300 border border-slate-700'
            }`}>
              {msg.role === 'model' && <div className="flex items-center gap-1 mb-1 text-xs text-purple-400 font-bold uppercase"><Bot size={12}/> AI Analysis</div>}
              {msg.text.split('\n').map((line, i) => (
                  <p key={i} className="mb-1 last:mb-0 min-h-[1em]">{line}</p>
              ))}
            </div>
          </div>
        ))}
        {loading && (
             <div className="flex justify-start">
             <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 flex items-center gap-2">
                 <Loader2 className="animate-spin text-purple-400 w-4 h-4" />
                 <span className="text-xs text-slate-400">Thinking...</span>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-slate-700 bg-slate-900">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about your circuit..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-500 text-white rounded-md p-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={18} />
          </button>
        </div>
        <div className="mt-2 text-[10px] text-slate-500 text-center">
            Powered by Gemini 2.5 Flash
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;

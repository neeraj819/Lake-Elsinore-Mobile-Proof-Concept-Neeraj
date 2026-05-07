import { useState, useRef, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Chat() {
  const [messages, setMessages] = useState([
    { id: 1, sender: "host", text: "Hi James. How can the poker desk help you today?", time: "10:42 AM" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    "How long is the 1/2 list?",
    "Can I get a table change?",
    "When does the tournament start?"
  ];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const newMsg = { id: Date.now(), sender: "player", text, time: "Just now" };
    setMessages(prev => [...prev, newMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now(),
        sender: "host",
        text: "I'll check on that for you right away. Give me just a moment.",
        time: "Just now"
      }]);
    }, 1500);
  };

  return (
    <div className="flex flex-col bg-background absolute inset-x-0 top-0 bottom-20 z-10 pt-16">
      <div className="px-5 pb-4 border-b border-border">
        <div className="flex items-center gap-3 mb-2">
          <div className="rule-gold h-[2px] w-6" />
          <p className="eyebrow text-[hsl(var(--gold))]">Direct Line</p>
        </div>
        <h2 className="font-serif text-2xl text-white leading-none">Poker Desk</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-3">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'player' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 ${
              msg.sender === 'player'
                ? 'bg-[hsl(var(--gold))] text-black'
                : 'bg-card border-l-2 border-[hsl(var(--blood))] text-white'
            }`}>
              <p className="text-sm leading-relaxed">{msg.text}</p>
              <p className={`text-[10px] uppercase tracking-wider font-bold mt-1.5 ${msg.sender === 'player' ? 'text-black/60 text-right' : 'text-muted-foreground'}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-card border-l-2 border-[hsl(var(--blood))] p-4 flex gap-1">
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-[hsl(var(--gold))] rounded-full" />
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-[hsl(var(--gold))] rounded-full" />
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-[hsl(var(--gold))] rounded-full" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="p-4 border-t border-border bg-background pb-safe">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-3 pb-1">
          {suggestions.map(s => (
            <button
              key={s}
              onClick={() => handleSend(s)}
              className="whitespace-nowrap px-3 py-2 bg-card text-muted-foreground text-[11px] uppercase tracking-wider font-bold border border-border hover:bg-[hsl(var(--gold))] hover:text-black hover:border-[hsl(var(--gold))] transition-colors"
            >
              {s}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
            placeholder="Message the poker desk..."
            className="flex-1 bg-card border border-border px-4 py-3 text-sm text-white focus:outline-none focus:border-[hsl(var(--gold))] transition-colors"
          />
          <button
            onClick={() => handleSend(input)}
            disabled={!input.trim()}
            className="w-12 h-12 bg-[hsl(var(--gold))] text-black flex items-center justify-center disabled:opacity-40 shrink-0 hover:bg-[hsl(var(--gold))]/90 transition-colors"
            aria-label="Send"
          >
            <ArrowUp className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}

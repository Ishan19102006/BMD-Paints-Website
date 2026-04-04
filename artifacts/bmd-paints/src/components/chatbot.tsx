import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Message = {
  id: string;
  role: "user" | "bot";
  text: string;
};

const predefinedResponses: Record<string, string> = {
  "what is powder coating?": "Powder coating is a dry finishing process. It uses finely ground particles of pigment and resin that are electrostatically charged and sprayed onto electrically grounded parts. The parts are then cured in an oven, resulting in a smooth, durable finish.",
  "what is powder coating": "Powder coating is a dry finishing process. It uses finely ground particles of pigment and resin that are electrostatically charged and sprayed onto electrically grounded parts. The parts are then cured in an oven, resulting in a smooth, durable finish.",
  "how do i apply?": "The application process involves three steps: 1) Part preparation or pre-treatment, 2) The powder application using an electrostatic gun, and 3) Curing in an oven where the powder melts and flows into a continuous liquid film.",
  "how do i apply": "The application process involves three steps: 1) Part preparation or pre-treatment, 2) The powder application using an electrostatic gun, and 3) Curing in an oven where the powder melts and flows into a continuous liquid film.",
  "available colors?": "We offer the complete RAL color palette with over 50+ colors, including various finishes like Matte, Gloss, and Texture. You can view our full catalog on our Colors page.",
  "available colors": "We offer the complete RAL color palette with over 50+ colors, including various finishes like Matte, Gloss, and Texture. You can view our full catalog on our Colors page.",
  "pricing?": "Pricing depends on volume, finish type, and color. For standard colors, prices start at ₹450/kg. For bulk pricing and custom formulations, please contact our sales team.",
  "pricing": "Pricing depends on volume, finish type, and color. For standard colors, prices start at ₹450/kg. For bulk pricing and custom formulations, please contact our sales team.",
  "how long does it last?": "When applied correctly, powder coating can last 15-20 years. Our premium coatings offer excellent resistance to UV rays, corrosion, peeling, and cracking.",
  "how long does it last": "When applied correctly, powder coating can last 15-20 years. Our premium coatings offer excellent resistance to UV rays, corrosion, peeling, and cracking.",
  "can i try colors?": "Yes! You can use our Try-On Visualizer to see how different RAL colors look on 3D objects like wheels, beams, and gates before making a purchase.",
  "can i try colors": "Yes! You can use our Try-On Visualizer to see how different RAL colors look on 3D objects like wheels, beams, and gates before making a purchase."
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", role: "bot", text: "Hi! I'm the BMD Assistant. Ask me about our colors, pricing, or application process." }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    const newUserMsg: Message = { id: Date.now().toString(), role: "user", text: userText };
    
    setMessages(prev => [...prev, newUserMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const lowerText = userText.toLowerCase();
      
      // Basic matching
      let responseText = "Our team will contact you shortly to discuss this further. You can also email us at info@bmdpaints.com.";
      
      for (const [key, val] of Object.entries(predefinedResponses)) {
        if (lowerText.includes(key)) {
          responseText = val;
          break;
        }
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "bot",
        text: responseText
      }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full bg-accent text-accent-foreground shadow-xl hover:scale-105 transition-transform z-50 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 w-[350px] h-[500px] bg-background border border-border rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
          >
            <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-medium text-sm">BMD Assistant</h3>
                  <p className="text-[10px] text-white/70">Online</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-tr-sm'
                        : 'bg-white border border-border text-foreground rounded-tl-sm shadow-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-border p-4 rounded-2xl rounded-tl-sm shadow-sm flex gap-1">
                    <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="p-3 border-t border-border bg-background">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="w-full pl-4 pr-12 py-3 bg-muted/50 border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-shadow"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-accent text-white rounded-full hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

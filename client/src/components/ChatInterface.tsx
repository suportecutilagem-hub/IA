import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Loader2, ArrowLeft } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "manny";
  timestamp: Date;
}

interface ChatInterfaceProps {
  categoryTitle: string;
  categoryIcon: LucideIcon;
  categoryColor: string;
  onBack: () => void;
}

export function ChatInterface({ categoryTitle, categoryIcon: Icon, categoryColor, onBack }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: `Olá! Sou a MANNY e estou aqui para ajudar você com ${categoryTitle}. Como posso te ajudar hoje?`,
      sender: "manny",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulated response - in real app, this would call Gemini API
    setTimeout(() => {
      const mannyMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: `Entendi sua dúvida sobre "${input}". Como mentora, vou te ajudar com isso! 💅 (Aqui a resposta virá da API Gemini quando implementarmos o backend)`,
        sender: "manny",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, mannyMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-screen">
      <div 
        className="p-4 border-b flex items-center gap-3"
        style={{ backgroundColor: `${categoryColor}10` }}
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          data-testid="button-back"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <Icon className="h-6 w-6" style={{ color: categoryColor }} />
        <h2 className="text-xl font-semibold">{categoryTitle}</h2>
      </div>

      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4 max-w-3xl mx-auto">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <Card
                className={`p-4 max-w-[80%] ${
                  message.sender === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card"
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p className={`text-xs mt-2 ${
                  message.sender === "user" 
                    ? "text-primary-foreground/70" 
                    : "text-muted-foreground"
                }`}>
                  {message.timestamp.toLocaleTimeString("pt-BR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </Card>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <Card className="p-4">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <p className="text-sm text-muted-foreground">MANNY está digitando...</p>
                </div>
              </Card>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t">
        <div className="max-w-3xl mx-auto flex gap-2">
          <Input
            placeholder="Digite sua mensagem..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            data-testid="input-message"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            data-testid="button-send"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

import { Card } from "@/components/ui/card";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const quotes = [
  "Seu talento tem valor! Nunca duvide do seu trabalho.",
  "Cada unha que você embeleza é uma obra de arte única.",
  "O sucesso vem para quem acredita e persiste.",
  "Você transforma não só unhas, mas a autoestima de suas clientes.",
  "Sua dedicação é o que diferencia você no mercado.",
  "Invista em você, seu crescimento profissional é seu maior ativo.",
  "Valorize seu tempo, seu conhecimento e sua experiência.",
];

export function MotivationalQuote() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem("quoteDate");
    const savedQuote = localStorage.getItem("dailyQuote");

    if (savedDate === today && savedQuote) {
      setQuote(savedQuote);
    } else {
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setQuote(randomQuote);
      localStorage.setItem("dailyQuote", randomQuote);
      localStorage.setItem("quoteDate", today);
    }
  }, []);

  return (
    <Card className="p-6 bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
      <div className="flex items-start gap-4">
        <Sparkles className="h-6 w-6 text-primary flex-shrink-0 mt-1 animate-pulse-soft" />
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">
            Frase do dia
          </p>
          <p className="text-lg italic text-foreground font-medium">
            "{quote}"
          </p>
        </div>
      </div>
    </Card>
  );
}

import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CategoryCard } from "@/components/CategoryCard";
import { MotivationalQuote } from "@/components/MotivationalQuote";
import { ChatInterface } from "@/components/ChatInterface";
import {
  Scissors,
  TrendingUp,
  DollarSign,
  MessageCircle,
  Heart,
  Calendar,
  Activity,
} from "lucide-react";
import { LucideIcon } from "lucide-react";

interface Category {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

const categories: Category[] = [
  {
    id: "tecnicas",
    title: "Técnicas",
    description: "Ensina cutilagem russa, blindagem, fibra, gel, esmaltação perfeita, etc. Explica passo a passo com segurança.",
    icon: Scissors,
    color: "#F1A7B0",
  },
  {
    id: "marketing",
    title: "Marketing & Vendas",
    description: "Cria estratégias, posts, frases, copies, legendas, ideias de stories, funil de vendas e scripts de mensagens.",
    icon: TrendingUp,
    color: "#FF9AA2",
  },
  {
    id: "financas",
    title: "Finanças & Gestão",
    description: "Calcula precificação, ensina controle de estoque, metas de lucro, fluxo de caixa e promoções inteligentes.",
    icon: DollarSign,
    color: "#FFD700",
  },
  {
    id: "atendimento",
    title: "Atendimento & Relacionamento",
    description: "Ensina como lidar com clientes difíceis, evitar cancelamentos e criar scripts prontos para WhatsApp e Instagram.",
    icon: MessageCircle,
    color: "#E4C1F9",
  },
  {
    id: "autoestima",
    title: "Autoestima & Motivação",
    description: "Frases diárias, conselhos, motivação e ajuda emocional para quem está desanimada ou insegura.",
    icon: Heart,
    color: "#C7B8EA",
  },
  {
    id: "organizacao",
    title: "Organização & Rotina",
    description: "Cria agendas semanais, ajuda com horários, lembra de pausas e dá dicas de produtividade.",
    icon: Calendar,
    color: "#B5EAD7",
  },
  {
    id: "saude",
    title: "Saúde & Bem-estar",
    description: "Ensina alongamento das mãos, posturas corretas, pausas, prevenção de dores nas costas e tendinite.",
    icon: Activity,
    color: "#C9E4CA",
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  if (selectedCategory) {
    return (
      <ChatInterface
        categoryId={selectedCategory.id}
        categoryTitle={selectedCategory.title}
        categoryIcon={selectedCategory.icon}
        categoryColor={selectedCategory.color}
        onBack={() => setSelectedCategory(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <HeroSection onThemeToggle={<ThemeToggle />} />

      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="mb-8 md:mb-12">
          <MotivationalQuote />
        </div>

        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Como posso te ajudar hoje?
            </h2>
            <p className="text-muted-foreground">
              Escolha uma área e vamos conversar!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div
                key={category.id}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <CategoryCard
                  title={category.title}
                  description={category.description}
                  icon={category.icon}
                  color={category.color}
                  onClick={() => setSelectedCategory(category)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

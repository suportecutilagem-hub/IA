import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  onClick: () => void;
}

export function CategoryCard({ title, description, icon: Icon, color, onClick }: CategoryCardProps) {
  return (
    <Card
      className="p-6 hover-elevate active-elevate-2 cursor-pointer transition-all duration-300 hover:scale-105 animate-fade-in-up overflow-visible"
      onClick={onClick}
      data-testid={`card-category-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="flex flex-col items-center text-center gap-4">
        <div 
          className="p-4 rounded-2xl transition-all duration-300"
          style={{ 
            backgroundColor: `${color}15`,
            color: color
          }}
        >
          <Icon className="h-12 w-12" strokeWidth={1.5} />
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-3">{description}</p>
        </div>
      </div>
    </Card>
  );
}

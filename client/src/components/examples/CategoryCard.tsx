import { CategoryCard } from "../CategoryCard";
import { Scissors } from "lucide-react";

export default function CategoryCardExample() {
  return (
    <CategoryCard
      title="Técnicas"
      description="Ensina cutilagem russa, blindagem, fibra, gel, esmaltação perfeita"
      icon={Scissors}
      color="#F1A7B0"
      onClick={() => console.log("Técnicas clicked")}
    />
  );
}

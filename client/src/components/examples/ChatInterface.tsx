import { ChatInterface } from "../ChatInterface";
import { Scissors } from "lucide-react";

export default function ChatInterfaceExample() {
  return (
    <ChatInterface
      categoryId="tecnicas"
      categoryTitle="Técnicas"
      categoryIcon={Scissors}
      categoryColor="#F1A7B0"
      onBack={() => console.log("Back clicked")}
    />
  );
}

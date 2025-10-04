import { HeroSection } from "../HeroSection";
import { ThemeToggle } from "../ThemeToggle";

export default function HeroSectionExample() {
  return <HeroSection onThemeToggle={<ThemeToggle />} />;
}

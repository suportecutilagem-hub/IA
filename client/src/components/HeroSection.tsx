interface HeroSectionProps {
  onThemeToggle?: React.ReactNode;
}

export function HeroSection({ onThemeToggle }: HeroSectionProps) {
  return (
    <div className="relative w-full bg-gradient-to-br from-primary/10 via-primary/5 to-background border-b">
      <div className="absolute top-4 right-4 z-10">
        {onThemeToggle}
      </div>
      
      <div className="max-w-4xl mx-auto px-4 py-16 md:py-20 text-center">
        <div className="space-y-6">
          <div className="animate-float">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Olá, eu sou a MANNY
            </h1>
            <p className="text-2xl md:text-3xl font-medium text-primary mt-2">
              Sua mentora de manicure!
            </p>
          </div>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Vamos cuidar do seu sucesso juntas?
          </p>
        </div>
      </div>
    </div>
  );
}

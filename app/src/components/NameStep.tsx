import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NameStepProps {
  onSubmit: (name: string) => void;
}

const NameStep = ({ onSubmit }: NameStepProps) => {
  const [name, setName] = useState("");
  const trimmed = name.trim();
  const isValid = trimmed.length >= 3 && trimmed.includes(" ");

  return (
    <div className="w-full max-w-lg mx-auto text-center space-y-8 animate-reveal">
      <div className="space-y-3">
        <h2 className="text-2xl sm:text-3xl font-display text-foreground">
          Qual é o seu nome completo de nascimento?
        </h2>
        <p className="text-muted-foreground font-ui text-sm">
          Use exatamente como consta na sua certidão de nascimento, com todos os acentos.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (isValid) onSubmit(trimmed);
        }}
        className="space-y-6"
      >
        <input
          autoFocus
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Maria Aparecida da Silva"
          className="w-full h-14 px-5 rounded-full bg-card border border-border text-center text-lg font-display text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:shadow-gold transition-all"
        />

        <Button type="submit" size="lg" disabled={!isValid} className="w-full sm:w-auto">
          Continuar
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </form>
    </div>
  );
};

export default NameStep;

import { useEffect, useState } from "react";
import StarAccent from "@/components/StarAccent";

interface CalculatingScreenProps {
  onComplete: () => void;
}

const MESSAGES = [
  "Convertendo seu nome na Tabela Caldeu-Hebraica...",
  "Somando as vogais da sua alma...",
  "Calculando seu Número de Destino...",
  "Verificando Dívidas e Lições Cármicas...",
  "Ativando seu DNA Financeiro...",
];

const CalculatingScreen = ({ onComplete }: CalculatingScreenProps) => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const stepMs = 700;
    const interval = setInterval(() => {
      setMessageIndex((i) => Math.min(i + 1, MESSAGES.length - 1));
    }, stepMs);

    const timeout = setTimeout(onComplete, stepMs * MESSAGES.length);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <div className="text-center space-y-8 animate-reveal">
      <div className="relative mx-auto w-24 h-24 flex items-center justify-center shape-arch">
        <span className="absolute inset-0 rounded-full border-2 border-primary/30 animate-ping" />
        <StarAccent className="h-9 w-9 text-primary relative z-10" />
      </div>
      <p className="font-display text-lg text-foreground min-h-[1.75rem]">
        {MESSAGES[messageIndex]}
      </p>
    </div>
  );
};

export default CalculatingScreen;

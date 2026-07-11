import { Link } from "react-router-dom";
import { RotateCcw, ShieldAlert, Gem } from "lucide-react";
import { Button } from "@/components/ui/button";
import StarAccent from "@/components/StarAccent";
import type { NumerologyResult } from "@/lib/numerology";
import {
  MOTIVACAO_TEXT,
  IMPRESSAO_TEXT,
  EXPRESSAO_TEXT,
  DESTINO_TEXT,
  ANO_PESSOAL_TEXT,
  KARMIC_DEBT_TEXT,
  KARMIC_LESSON_TEXT,
  HIDDEN_TENDENCY_TEXT,
  CRYSTAL_GUIDE,
  AFFIRMATIONS,
} from "@/lib/numerology-content";

interface ResultsPanelProps {
  result: NumerologyResult;
  name: string;
  onReset: () => void;
}

function NumberCard({ label, value, text }: { label: string; value: number; text?: string }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 text-left space-y-2">
      <div className="flex items-baseline gap-3">
        <span className="text-4xl font-display text-gold-gradient">{value}</span>
        <span className="text-sm font-ui uppercase tracking-widest text-muted-foreground">{label}</span>
      </div>
      {text && <p className="text-sm font-ui text-secondary-foreground leading-relaxed">{text}</p>}
    </div>
  );
}

const ResultsPanel = ({ result, name, onReset }: ResultsPanelProps) => {
  const firstName = name.split(" ")[0];
  const affirmation = AFFIRMATIONS[result.destino.value % AFFIRMATIONS.length];
  const anoPessoal = ANO_PESSOAL_TEXT[result.anoPessoal];

  const karmicDebts = [
    result.motivacao.karmicDebt,
    result.impressao.karmicDebt,
    result.expressao.karmicDebt,
    result.destino.karmicDebt,
  ].filter((v): v is number => v !== null);
  const uniqueKarmicDebts = [...new Set(karmicDebts)];

  const crystalTargets = result.licoesCarmicas.length > 0 ? result.licoesCarmicas : [result.destino.value];

  return (
    <div className="w-full max-w-3xl mx-auto space-y-10 animate-reveal pb-16">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5">
          <StarAccent className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs font-ui uppercase tracking-widest text-primary">Seu mapa está pronto</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display text-gold-gradient">
          O Mapa de Abundância de {firstName}
        </h1>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <NumberCard label="Motivação" value={result.motivacao.value} text={MOTIVACAO_TEXT[result.motivacao.value]} />
        <NumberCard label="Impressão" value={result.impressao.value} text={IMPRESSAO_TEXT[result.impressao.value]} />
        <NumberCard label="Expressão" value={result.expressao.value} text={EXPRESSAO_TEXT[result.expressao.value]} />
        <NumberCard label="Destino" value={result.destino.value} text={DESTINO_TEXT[result.destino.value]} />
      </div>

      {anoPessoal && (
        <div className="bg-secondary/60 border border-primary/20 rounded-2xl p-6 space-y-2">
          <p className="text-xs font-ui uppercase tracking-widest text-primary">
            Seu momento agora — Ano Pessoal {result.anoPessoal}
          </p>
          <p className="font-display text-xl text-foreground">{anoPessoal.titulo}</p>
          <p className="text-sm font-ui text-secondary-foreground leading-relaxed">{anoPessoal.texto}</p>
        </div>
      )}

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-2xl font-display text-primary">{result.cicloFormativo}</p>
          <p className="text-xs font-ui text-muted-foreground mt-1">Ciclo Formativo</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-2xl font-display text-primary">{result.cicloProdutivo}</p>
          <p className="text-xs font-ui text-muted-foreground mt-1">Ciclo Produtivo</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-2xl font-display text-primary">{result.cicloColheita}</p>
          <p className="text-xs font-ui text-muted-foreground mt-1">Ciclo da Colheita</p>
        </div>
      </div>

      {uniqueKarmicDebts.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <ShieldAlert className="h-4 w-4" />
            <p className="text-xs font-ui uppercase tracking-widest">Dívidas Cármicas identificadas</p>
          </div>
          {uniqueKarmicDebts.map((debt) => {
            const entry = KARMIC_DEBT_TEXT[debt];
            if (!entry) return null;
            return (
              <div key={debt} className="bg-card border border-border rounded-2xl p-6 space-y-2">
                <p className="font-display text-lg text-foreground">{entry.titulo}</p>
                <p className="text-sm font-ui text-secondary-foreground leading-relaxed">{entry.texto}</p>
              </div>
            );
          })}
        </div>
      )}

      {result.licoesCarmicas.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-ui uppercase tracking-widest text-primary">Lições Cármicas no seu nome</p>
          <div className="space-y-3">
            {result.licoesCarmicas.map((n) => (
              <div key={n} className="bg-card border border-border rounded-2xl p-5 flex gap-4">
                <span className="text-2xl font-display text-gold-gradient shrink-0">{n}</span>
                <p className="text-sm font-ui text-secondary-foreground leading-relaxed">{KARMIC_LESSON_TEXT[n]}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {result.tendenciasOcultas.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-ui uppercase tracking-widest text-primary">Tendências Ocultas</p>
          <div className="space-y-3">
            {result.tendenciasOcultas.map((n) => (
              <div key={n} className="bg-card border border-border rounded-2xl p-5 flex gap-4">
                <span className="text-2xl font-display text-gold-gradient shrink-0">{n}</span>
                <p className="text-sm font-ui text-secondary-foreground leading-relaxed">{HIDDEN_TENDENCY_TEXT[n]}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-primary">
          <Gem className="h-4 w-4" />
          <p className="text-xs font-ui uppercase tracking-widest">Cores e cristais para você</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {crystalTargets.map((n) => {
            const guide = CRYSTAL_GUIDE[n];
            if (!guide) return null;
            return (
              <div key={n} className="bg-card border border-border rounded-2xl p-5 space-y-1">
                <p className="font-display text-foreground">{guide.cor} · {guide.cristal}</p>
                <p className="text-sm font-ui text-secondary-foreground leading-relaxed">{guide.uso}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-secondary/60 border border-primary/20 rounded-2xl p-6 text-center space-y-2">
        <p className="text-xs font-ui uppercase tracking-widest text-primary">Afirmação para hoje</p>
        <p className="font-quote italic text-lg text-foreground leading-relaxed">"{affirmation}"</p>
      </div>

      <div className="bg-gradient-to-br from-primary/15 to-transparent border border-primary/30 rounded-2xl p-8 text-center space-y-4 shadow-gold">
        <p className="font-display text-2xl text-gold-gradient">Isso é só o começo do seu mapa</p>
        <p className="text-sm font-ui text-secondary-foreground max-w-md mx-auto leading-relaxed">
          No Código da Abundância completo você calcula seu Número de Missão, seus Anos e Meses Pessoais
          futuros, sua Assinatura de Poder e faz o Ritual dos 21 Dias de ancoragem — com Margarete Faccioli.
        </p>
        <Link to="/estudo">
          <Button size="lg" className="shadow-gold">
            Continuar lendo o Código da Abundância
          </Button>
        </Link>
      </div>

      <div className="text-center">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 text-sm font-ui text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Refazer o quiz
        </button>
      </div>
    </div>
  );
};

export default ResultsPanel;

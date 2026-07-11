import { useState, useCallback } from 'react';
import { calculateAll, NumerologyResult } from '@/lib/numerology';
import ResultsPanel from '@/components/ResultsPanel';
import QuizQuestion from '@/components/QuizQuestion';
import NameStep from '@/components/NameStep';
import DateStep from '@/components/DateStep';
import CalculatingScreen from '@/components/CalculatingScreen';
import StepIndicator from '@/components/StepIndicator';
import heroBg from '@/assets/hero-bg.jpg';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TOTAL_STEPS = 6;

const Index = () => {
  const [step, setStep] = useState(0);
  const [userName, setUserName] = useState('');
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [result, setResult] = useState<NumerologyResult | null>(null);

  const goNext = () => {
    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNameSubmit = (name: string) => {
    setUserName(name);
    goNext();
  };

  const handleDateSubmit = (date: Date) => {
    setBirthDate(date);
    const res = calculateAll(userName, date);
    setResult(res);
    goNext();
  };

  const handleCalcComplete = useCallback(() => {
    setStep((s) => s + 1);
  }, []);

  const handleReset = () => {
    setStep(0);
    setUserName('');
    setBirthDate(null);
    setResult(null);
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        // Welcome
        return (
          <div className="text-center space-y-8 max-w-2xl mx-auto animate-reveal">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-ui uppercase tracking-widest text-primary">
                Numerologia Cabalística
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display leading-tight text-gold-gradient">
              Descubra Seu Perfil de Abundância
            </h1>

            <p className="text-lg md:text-xl text-secondary-foreground font-body leading-relaxed max-w-xl mx-auto">
              A Numerologia Cabalística é uma ciência antiga que estuda o simbolismo dos números e sua relação mística com a vida.
              Vamos decifrar o seu <em className="text-primary">DNA Celeste</em> para identificar bloqueios financeiros e ativar o seu fluxo de prosperidade.
            </p>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground font-ui">
              <span>🚀 Líder</span>
              <span className="w-1 h-1 rounded-full bg-primary" />
              <span>🏗️ Organizador</span>
              <span className="w-1 h-1 rounded-full bg-primary" />
              <span>👑 Executivo</span>
            </div>

            <div className="pt-4">
              <Button
                onClick={goNext}
                className="h-14 px-10 text-lg font-display tracking-wide bg-primary text-primary-foreground hover:bg-gold-dark transition-all duration-300 shadow-gold"
              >
                Iniciar o Quiz
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <p className="text-xs text-muted-foreground font-ui pt-4">
              ⏱ Leva menos de 2 minutos · Seus dados não são armazenados
            </p>
          </div>
        );

      case 1:
        return (
          <QuizQuestion
            question="O que a prosperidade significa para você?"
            subtitle="Não existe resposta errada — siga sua intuição."
            options={[
              { emoji: '🏠', label: 'Segurança e estabilidade', description: 'Ter uma base sólida para mim e minha família.' },
              { emoji: '🚀', label: 'Liberdade e independência', description: 'Poder fazer o que quiser, quando quiser.' },
              { emoji: '💡', label: 'Impacto e propósito', description: 'Fazer a diferença no mundo com meu trabalho.' },
              { emoji: '✨', label: 'Abundância em tudo', description: 'Riqueza material, espiritual e emocional.' },
            ]}
            onSelect={goNext}
          />
        );

      case 2:
        return (
          <QuizQuestion
            question="Como você lida com dinheiro hoje?"
            subtitle="Isso ajuda a contextualizar suas energias financeiras."
            options={[
              { emoji: '📊', label: 'Planejo tudo com cuidado', description: 'Sou organizado e gosto de ter controle.' },
              { emoji: '🎲', label: 'Vivo o momento', description: 'Prefiro aproveitar do que guardar.' },
              { emoji: '📈', label: 'Invisto e multiplico', description: 'Sempre buscando crescimento.' },
              { emoji: '🤔', label: 'Tenho dificuldade com isso', description: 'Sinto bloqueios e não sei por quê.' },
            ]}
            onSelect={goNext}
          />
        );

      case 3:
        return <NameStep onSubmit={handleNameSubmit} />;

      case 4:
        return <DateStep name={userName} onSubmit={handleDateSubmit} />;

      case 5:
        // Calculating
        return <CalculatingScreen onComplete={handleCalcComplete} />;

      case 6:
        // Results
        return result ? (
          <ResultsPanel result={result} name={userName} onReset={handleReset} />
        ) : null;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-celestial relative overflow-hidden">
      {/* Background */}
      <div
        className="fixed inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-16">
        {/* Step indicator - show for steps 1-5 */}
        {step >= 1 && step <= 5 && (
          <div className="mb-10 animate-slide-up">
            <StepIndicator current={step - 1} total={TOTAL_STEPS - 1} />
          </div>
        )}

        {renderStep()}
      </div>
    </div>
  );
};

export default Index;

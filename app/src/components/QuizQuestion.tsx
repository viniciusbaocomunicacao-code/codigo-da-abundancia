interface QuizOption {
  emoji: string;
  label: string;
  description: string;
}

interface QuizQuestionProps {
  question: string;
  subtitle?: string;
  options: QuizOption[];
  onSelect: (label: string) => void;
}

const QuizQuestion = ({ question, subtitle, options, onSelect }: QuizQuestionProps) => {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-8 animate-reveal">
      <div className="text-center space-y-3">
        <h2 className="text-2xl sm:text-3xl font-display text-foreground">{question}</h2>
        {subtitle && <p className="text-muted-foreground font-ui text-sm">{subtitle}</p>}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {options.map((option) => (
          <button
            key={option.label}
            onClick={() => onSelect(option.label)}
            className="group text-left bg-card border border-border rounded-2xl p-5 transition-all duration-300 hover:border-primary/50 hover:shadow-gold cursor-pointer"
          >
            <span className="text-2xl">{option.emoji}</span>
            <p className="mt-3 font-display text-lg text-foreground group-hover:text-primary transition-colors">
              {option.label}
            </p>
            <p className="mt-1 text-sm text-muted-foreground font-ui">{option.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizQuestion;

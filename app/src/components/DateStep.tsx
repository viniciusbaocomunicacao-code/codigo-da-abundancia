import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DateStepProps {
  name: string;
  onSubmit: (date: Date) => void;
}

const MONTHS = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 110 }, (_, i) => currentYear - i);

const daysInMonth = (month: number, year: number) => new Date(year, month, 0).getDate();

const DateStep = ({ name, onSubmit }: DateStepProps) => {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  const firstName = name.split(" ")[0];
  const isValid = day !== "" && month !== "" && year !== "";

  const days = month && year
    ? Array.from({ length: daysInMonth(Number(month), Number(year)) }, (_, i) => i + 1)
    : Array.from({ length: 31 }, (_, i) => i + 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    onSubmit(new Date(Number(year), Number(month) - 1, Number(day)));
  };

  return (
    <div className="w-full max-w-lg mx-auto text-center space-y-8 animate-reveal">
      <div className="space-y-3">
        <h2 className="text-2xl sm:text-3xl font-display text-foreground">
          {firstName}, qual é sua data de nascimento?
        </h2>
        <p className="text-muted-foreground font-ui text-sm">
          É a partir dela que calculamos seu Destino e seus ciclos de vida.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-3 gap-3">
          <select
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className="h-14 rounded-xl bg-card border border-border text-center font-ui text-foreground focus:outline-none focus:border-primary/60"
          >
            <option value="">Dia</option>
            {days.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>

          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="h-14 rounded-xl bg-card border border-border text-center font-ui text-foreground focus:outline-none focus:border-primary/60"
          >
            <option value="">Mês</option>
            {MONTHS.map((m, i) => (
              <option key={m} value={i + 1}>{m}</option>
            ))}
          </select>

          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="h-14 rounded-xl bg-card border border-border text-center font-ui text-foreground focus:outline-none focus:border-primary/60"
          >
            <option value="">Ano</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>

        <Button type="submit" size="lg" disabled={!isValid} className="w-full sm:w-auto">
          Calcular meu mapa
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </form>
    </div>
  );
};

export default DateStep;

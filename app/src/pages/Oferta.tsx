import { Link } from "react-router-dom";
import { Check, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import StarAccent from "@/components/StarAccent";
import { HOTMART_CHECKOUT_URL } from "@/lib/config";

const PARTES = [
  { titulo: "Parte 1 — O Despertar do Código", texto: "A metodologia e a simbologia dos números na sua vida financeira." },
  { titulo: "Parte 2 — Identificando Bloqueios", texto: "Dívidas Cármicas, Lições Cármicas e Tendências Ocultas que drenam sua energia." },
  { titulo: "Parte 3 — As Chaves da Ativação", texto: "Calcule seu DNA Financeiro: Motivação, Impressão, Expressão e mais." },
  { titulo: "Parte 4 — O Tempo da Abundância", texto: "Seu Número de Missão, Ciclos de Vida, Anos e Meses Pessoais." },
  { titulo: "Parte 5 — Prática e Harmonização", texto: "Faxina da Prosperidade, sua Assinatura, Nome de Realização e o Ritual dos 21 Dias." },
];

const BONUS = [
  "Bônus 1 — Guia de Cores e Cristais para cada número",
  "Bônus 2 — Calendário Estratégico com os 9 tipos de mês",
  "Bônus 3 — As 7 Afirmações do Código para os 21 dias de ancoragem",
];

const FAQ = [
  { p: "Preciso saber alguma coisa de numerologia antes?", r: "Não. O guia ensina passo a passo, desde a tabela de conversão de letras até a interpretação de cada número. Você só precisa do seu nome completo de nascimento e da sua data de nascimento." },
  { p: "Em quanto tempo eu vejo resultado?", r: "O material é para ser vivido, não só lido. Muitas pessoas relatam as primeiras percepções entre o 7º e o 14º dia do Ritual dos 21 Dias." },
  { p: "É um conteúdo religioso?", r: "Não. É um sistema simbólico de autoconhecimento baseado na tradição numerológica cabalística, tratado aqui como ferramenta prática de autoconhecimento e planejamento financeiro." },
  { p: "Recebo o material na hora?", r: "Sim. O acesso é liberado imediatamente após a confirmação da compra, em formato digital." },
];

const Oferta = () => {
  return (
    <div className="min-h-screen bg-celestial">
      <section className="px-4 py-20 max-w-3xl mx-auto text-center space-y-8 relative z-10">
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5">
          <StarAccent className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs font-ui uppercase tracking-widest text-primary">Guia Prático de Numerologia Cabalística</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display leading-tight text-gold-gradient">
          Código da Abundância
        </h1>

        <p className="text-lg md:text-xl text-secondary-foreground font-body leading-relaxed max-w-xl mx-auto">
          O mapa completo do seu DNA Financeiro: identifique os bloqueios que drenam sua energia e ative,
          número por número, o seu fluxo de prosperidade — com Margarete Faccioli.
        </p>

        <div className="space-y-3">
          <a href={HOTMART_CHECKOUT_URL}>
            <Button size="lg" className="shadow-gold">
              Quero meu Código da Abundância
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </a>
          <p className="text-sm font-ui text-muted-foreground">
            <span className="text-foreground font-semibold">R$ 27,90</span> · acesso digital imediato
          </p>
        </div>

        {/* Mockup de capa — trocar por arte final quando houver */}
        <div className="mx-auto w-56 aspect-[3/4] rounded-2xl border border-primary/30 shadow-gold shape-arch flex flex-col items-center justify-center gap-3 p-6">
          <StarAccent className="h-6 w-6 text-primary" />
          <p className="font-display text-2xl leading-tight text-gold-gradient text-center">
            Código da<br />Abundância
          </p>
          <p className="text-[11px] font-ui uppercase tracking-widest text-foreground/80">Margarete Faccioli</p>
        </div>
      </section>

      <section className="px-4 py-12 max-w-2xl mx-auto space-y-6 relative z-10">
        <h2 className="text-2xl font-display text-center text-foreground">
          Você não está sem prosperidade por falta de esforço
        </h2>
        <p className="text-secondary-foreground font-ui leading-relaxed text-center">
          Está sem ela porque nunca havia ninguém para mostrar onde estavam os vazamentos de energia —
          os padrões mentais, os bloqueios simbólicos, os ciclos que se repetiam sem que você conseguisse
          identificar o porquê. Este guia é uma metodologia completa, direta e acolhedora para você olhar
          para o seu próprio mapa e encontrar ali ferramentas — muitas delas que já estavam no seu nome
          desde o dia em que você nasceu.
        </p>
      </section>

      <section className="px-4 py-12 max-w-2xl mx-auto space-y-4 relative z-10">
        <h2 className="text-2xl font-display text-center text-foreground mb-6">O que você vai receber</h2>
        {PARTES.map((parte) => (
          <div key={parte.titulo} className="bg-card border border-border rounded-2xl p-5 flex gap-3">
            <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="font-display text-lg text-foreground">{parte.titulo}</p>
              <p className="text-sm font-ui text-secondary-foreground mt-1">{parte.texto}</p>
            </div>
          </div>
        ))}

        <div className="pt-4 space-y-3">
          {BONUS.map((bonus) => (
            <div key={bonus} className="bg-secondary/60 border border-primary/20 rounded-xl p-4 flex gap-3">
              <StarAccent className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <p className="text-sm font-ui text-secondary-foreground">{bonus}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-12 max-w-2xl mx-auto text-center space-y-4 relative z-10">
        <h2 className="text-2xl font-display text-foreground">Sobre Margarete Faccioli</h2>
        <p className="text-secondary-foreground font-ui leading-relaxed">
          Ao longo de anos trabalhando com Numerologia Cabalística, Margarete percebeu algo que se repetia
          em todas as consultas: as pessoas não estavam sem prosperidade por falta de esforço — estavam
          sem ela porque nunca havia ninguém para mostrar onde estavam os vazamentos de energia.
        </p>
        <p className="font-quote italic text-xl text-primary">"O Universo não pune. Ele orienta."</p>
      </section>

      <section className="px-4 py-10 max-w-2xl mx-auto relative z-10">
        <div className="bg-card border border-border rounded-2xl p-6 flex items-center gap-4">
          <ShieldCheck className="h-8 w-8 text-primary shrink-0" />
          <div>
            <p className="font-display text-lg text-foreground">Garantia incondicional</p>
            <p className="text-sm font-ui text-secondary-foreground mt-1">
              Se em até 7 dias você sentir que o material não é para você, devolvemos 100% do seu investimento — sem perguntas.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 max-w-xl mx-auto text-center space-y-6 bg-gradient-to-b from-primary/10 to-transparent rounded-3xl relative z-10">
        <h2 className="text-2xl font-display text-gold-gradient">Ative seu DNA Financeiro agora</h2>
        <a href={HOTMART_CHECKOUT_URL}>
          <Button size="lg" className="shadow-gold">
            Quero meu Código da Abundância — R$ 27,90
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </a>
      </section>

      <section className="px-4 py-12 max-w-2xl mx-auto space-y-4 relative z-10">
        <h2 className="text-2xl font-display text-center text-foreground mb-6">Perguntas frequentes</h2>
        {FAQ.map((item) => (
          <div key={item.p} className="bg-card border border-border rounded-2xl p-5">
            <p className="font-display text-foreground">{item.p}</p>
            <p className="text-sm font-ui text-secondary-foreground mt-2 leading-relaxed">{item.r}</p>
          </div>
        ))}
      </section>

      <footer className="px-4 py-10 text-center space-y-3 relative z-10">
        <Link to="/" className="text-sm font-ui text-muted-foreground hover:text-foreground transition-colors">
          ← Voltar para a calculadora
        </Link>
        <p className="text-xs font-ui text-muted-foreground">
          © Margarete Faccioli — Código da Abundância. Todos os direitos reservados.
        </p>
      </footer>
    </div>
  );
};

export default Oferta;

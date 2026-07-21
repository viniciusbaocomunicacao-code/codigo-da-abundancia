import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import StarAccent from "@/components/StarAccent";
import { HOTMART_CHECKOUT_URL } from "@/lib/config";

interface AccessGateProps {
  status: "checking" | "denied";
}

const AccessGate = ({ status }: AccessGateProps) => {
  return (
    <div className="min-h-screen bg-celestial flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="shape-arch mx-auto w-24 h-24 flex items-center justify-center">
          <StarAccent className="h-9 w-9 text-primary" />
        </div>

        {status === "checking" ? (
          <p className="font-display text-lg text-foreground">Verificando seu acesso...</p>
        ) : (
          <>
            <h1 className="font-display text-2xl text-gold-gradient">Conteúdo exclusivo</h1>
            <p className="text-sm font-ui text-secondary-foreground leading-relaxed">
              O Código da Abundância — calculadora e estudo completo — é liberado para quem
              adquiriu o produto. Se você já comprou e caiu aqui por engano, volte à página de
              confirmação da Hotmart ou fale com o suporte.
            </p>
            <a href={HOTMART_CHECKOUT_URL}>
              <Button size="lg" className="shadow-gold">
                Quero acessar o Código da Abundância
              </Button>
            </a>
            <div>
              <Link to="/oferta" className="text-sm font-ui text-muted-foreground hover:text-foreground transition-colors">
                ← Saiba mais sobre o produto
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AccessGate;

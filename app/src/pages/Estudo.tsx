import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Menu, X, ArrowLeft, ArrowRight } from "lucide-react";
import { EBOOK_SECTIONS, getSectionIndex } from "@/lib/ebook-content";
import { useReadingProgress } from "@/lib/reading-progress";
import { useAccessGate } from "@/lib/useAccessGate";
import ChapterView from "@/components/study/ChapterView";
import TableOfContents from "@/components/study/TableOfContents";
import AccessGate from "@/components/study/AccessGate";
import { Button } from "@/components/ui/button";

const TOTAL = EBOOK_SECTIONS.length;

const Estudo = () => {
  const { sectionId } = useParams();
  const navigate = useNavigate();
  const progress = useReadingProgress();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const access = useAccessGate();

  useEffect(() => {
    if (access !== "granted") return;
    if (!sectionId) {
      const target = progress.lastSection && getSectionIndex(progress.lastSection) >= 0 ? progress.lastSection : EBOOK_SECTIONS[0].id;
      navigate(`/estudo/${target}`, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionId, access]);

  const index = sectionId ? getSectionIndex(sectionId) : -1;
  const section = index >= 0 ? EBOOK_SECTIONS[index] : null;

  useEffect(() => {
    if (section) {
      progress.setLastSection(section.id);
      window.scrollTo({ top: 0 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section?.id]);

  if (access !== "granted") {
    return <AccessGate status={access === "checking" ? "checking" : "denied"} />;
  }

  if (!section) return null;

  const goTo = (id: string) => {
    setDrawerOpen(false);
    navigate(`/estudo/${id}`);
  };

  const goNext = () => {
    progress.markCompleted(section.id);
    if (index < TOTAL - 1) navigate(`/estudo/${EBOOK_SECTIONS[index + 1].id}`);
  };

  const goPrev = () => {
    if (index > 0) navigate(`/estudo/${EBOOK_SECTIONS[index - 1].id}`);
  };

  const completedCount = progress.completed.length;
  const pct = Math.round((completedCount / TOTAL) * 100);

  return (
    <div className="min-h-screen bg-celestial">
      {/* Top bar */}
      <div className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden text-foreground cursor-pointer"
              aria-label="Abrir sumário"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link to="/" className="font-display text-sm text-gold-gradient">
              Código da Abundância
            </Link>
          </div>
          <div className="flex items-center gap-3 flex-1 max-w-xs ml-6">
            <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
              <div className="h-full bg-primary transition-all duration-500" style={{ width: `${pct}%` }} />
            </div>
            <span className="text-xs font-ui text-muted-foreground tabular-nums shrink-0">
              {completedCount}/{TOTAL}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto flex">
        {/* Sidebar desktop */}
        <aside className="hidden lg:block w-72 shrink-0 border-r border-border px-5 py-8 sticky top-[57px] h-[calc(100vh-57px)] overflow-y-auto">
          <TableOfContents activeId={section.id} isCompleted={progress.isCompleted} onSelect={goTo} />
        </aside>

        {/* Mobile drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-30 lg:hidden">
            <div className="absolute inset-0 bg-black/70" onClick={() => setDrawerOpen(false)} />
            <div className="absolute inset-y-0 left-0 w-80 max-w-[85vw] bg-background border-r border-border px-5 py-6 overflow-y-auto">
              <button onClick={() => setDrawerOpen(false)} className="mb-6 text-foreground cursor-pointer" aria-label="Fechar sumário">
                <X className="h-5 w-5" />
              </button>
              <TableOfContents activeId={section.id} isCompleted={progress.isCompleted} onSelect={goTo} />
            </div>
          </div>
        )}

        {/* Content */}
        <main className="flex-1 px-4 sm:px-8 py-10 sm:py-14 min-w-0">
          <ChapterView section={section} isTipChecked={progress.isTipChecked} toggleTip={progress.toggleTip} />

          <div className="max-w-2xl mx-auto flex items-center justify-between mt-14 pt-6 border-t border-border">
            <Button variant="outline" onClick={goPrev} disabled={index === 0}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Anterior
            </Button>
            <Button onClick={goNext} disabled={index === TOTAL - 1}>
              Próximo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Estudo;

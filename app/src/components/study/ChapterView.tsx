import { Check } from "lucide-react";
import StarAccent from "@/components/StarAccent";
import type { EbookSection } from "@/lib/ebook-content";
import { CRYSTAL_GUIDE_ROWS, AFFIRMATIONS_LIST } from "@/lib/ebook-content";

const ROMAN = ["", "I", "II", "III", "IV", "V"];

interface ChapterViewProps {
  section: EbookSection;
  isTipChecked: (id: string) => boolean;
  toggleTip: (id: string) => void;
}

const ChapterView = ({ section, isTipChecked, toggleTip }: ChapterViewProps) => {
  return (
    <article className="max-w-2xl mx-auto animate-reveal">
      {section.partTitle && (
        <div className="mb-10 shape-arch flex flex-col items-center justify-center text-center py-10 px-6">
          <span className="font-display text-3xl text-primary">{ROMAN[section.partNumber ?? 0]}</span>
          <span className="text-[11px] font-ui uppercase tracking-widest text-gold-light mt-2">
            Parte {section.partNumber}
          </span>
          <h2 className="font-display text-xl text-foreground mt-2">{section.partTitle}</h2>
          {section.partSubtitle && (
            <p className="font-quote italic text-sm text-secondary-foreground mt-1">{section.partSubtitle}</p>
          )}
        </div>
      )}

      <p className="text-xs font-ui uppercase tracking-widest text-primary mb-2">{section.label}</p>
      <h1 className="font-display text-3xl sm:text-4xl text-foreground mb-8 leading-tight">{section.title}</h1>

      <div className="space-y-5">
        {section.blocks.map((block, i) => {
          switch (block.type) {
            case "lead":
              return (
                <p key={i} className="text-lg font-body text-foreground leading-relaxed">
                  {block.text}
                </p>
              );
            case "p":
              return (
                <p key={i} className="text-[15px] font-ui text-secondary-foreground leading-relaxed whitespace-pre-line">
                  {block.text}
                </p>
              );
            case "quote":
              return (
                <blockquote key={i} className="border-l-2 border-primary pl-5 py-1">
                  <p className="font-quote italic text-lg text-gold-light leading-relaxed">"{block.text}"</p>
                  {block.attr && (
                    <p className="text-[11px] font-ui uppercase tracking-widest text-muted-foreground mt-2">
                      — {block.attr}
                    </p>
                  )}
                </blockquote>
              );
            case "example":
              return (
                <div key={i} className="bg-card border border-border rounded-xl px-5 py-4 font-mono text-sm text-gold-light">
                  {block.text}
                </div>
              );
            case "list":
              return (
                <ul key={i} className="space-y-3">
                  {block.items.map((item, j) => (
                    <li key={j} className="flex gap-4 text-[15px]">
                      <span className="font-display font-semibold text-gold-dark w-7 shrink-0">{item.n}</span>
                      <span className="text-secondary-foreground leading-relaxed">{item.text}</span>
                    </li>
                  ))}
                </ul>
              );
            case "tip": {
              const checked = isTipChecked(block.id);
              return (
                <button
                  key={i}
                  onClick={() => toggleTip(block.id)}
                  className={`w-full text-left bg-secondary/60 border rounded-2xl p-5 flex gap-3 transition-colors cursor-pointer ${
                    checked ? "border-primary/50" : "border-primary/20"
                  }`}
                >
                  <span
                    className={`mt-0.5 h-5 w-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      checked ? "bg-primary border-primary" : "border-primary/40"
                    }`}
                  >
                    {checked && <Check className="h-3 w-3 text-primary-foreground" />}
                  </span>
                  <span>
                    <span className="flex items-center gap-2 text-xs font-ui uppercase tracking-widest text-primary mb-1">
                      <StarAccent className="h-3 w-3" />
                      Aplicação Prática
                    </span>
                    <span className={`text-sm font-ui leading-relaxed block ${checked ? "text-muted-foreground line-through" : "text-secondary-foreground"}`}>
                      {block.text}
                    </span>
                  </span>
                </button>
              );
            }
            case "crystalGrid":
              return (
                <div key={i} className="grid sm:grid-cols-2 gap-3">
                  {CRYSTAL_GUIDE_ROWS.map((row) => (
                    <div key={row.n} className="bg-card border border-border rounded-xl p-4">
                      <p className="font-display text-foreground text-sm">
                        <span className="text-gold-dark font-semibold mr-1">{row.n}</span> {row.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{row.text}</p>
                    </div>
                  ))}
                </div>
              );
            case "affirmations":
              return (
                <div key={i} className="space-y-3">
                  {AFFIRMATIONS_LIST.map((text) => (
                    <div key={text} className="bg-secondary/60 border border-primary/20 rounded-xl p-5 text-center">
                      <p className="font-quote italic text-foreground">"{text}"</p>
                    </div>
                  ))}
                </div>
              );
            default:
              return null;
          }
        })}
      </div>
    </article>
  );
};

export default ChapterView;

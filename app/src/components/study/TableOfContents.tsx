import { Check } from "lucide-react";
import { EBOOK_SECTIONS, type EbookSection } from "@/lib/ebook-content";

interface Group {
  title: string;
  sections: EbookSection[];
}

function buildGroups(): Group[] {
  const groups: Group[] = [];
  let currentPartTitle: string | null = null;
  let currentGroup: Group | null = null;

  for (const section of EBOOK_SECTIONS) {
    let groupTitle: string;
    if (section.kind === "intro") {
      groupTitle = "Introdução";
    } else if (section.kind === "closing") {
      groupTitle = "Fechamento";
    } else if (section.kind === "bonus") {
      groupTitle = "Bônus";
    } else {
      if (section.partTitle) currentPartTitle = `Parte ${section.partNumber} — ${section.partTitle}`;
      groupTitle = currentPartTitle ?? "";
    }

    if (!currentGroup || currentGroup.title !== groupTitle) {
      currentGroup = { title: groupTitle, sections: [] };
      groups.push(currentGroup);
    }
    currentGroup.sections.push(section);
  }
  return groups;
}

const GROUPS = buildGroups();

interface TableOfContentsProps {
  activeId: string;
  isCompleted: (id: string) => boolean;
  onSelect: (id: string) => void;
}

const TableOfContents = ({ activeId, isCompleted, onSelect }: TableOfContentsProps) => {
  return (
    <nav className="space-y-7">
      {GROUPS.map((group) => (
        <div key={group.title}>
          <p className="text-[10.5px] font-ui uppercase tracking-widest text-muted-foreground mb-2 px-1">
            {group.title}
          </p>
          <ul className="space-y-0.5">
            {group.sections.map((section) => {
              const active = section.id === activeId;
              const done = isCompleted(section.id);
              return (
                <li key={section.id}>
                  <button
                    onClick={() => onSelect(section.id)}
                    className={`w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-ui transition-colors cursor-pointer ${
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-secondary-foreground hover:bg-secondary/60"
                    }`}
                  >
                    <span
                      className={`h-4 w-4 rounded-full border flex items-center justify-center shrink-0 ${
                        done ? "bg-primary border-primary" : "border-border"
                      }`}
                    >
                      {done && <Check className="h-2.5 w-2.5 text-primary-foreground" />}
                    </span>
                    <span className="truncate">{section.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
};

export default TableOfContents;

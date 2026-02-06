import { useState } from "react";
import { BookOpen, Rocket, Briefcase, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import SkillsTab from "./SkillsTab";
import InnovXTab from "./InnovXTab";
import HiringRoundsTab from "./HiringRoundsTab";
import type { CompanyFull } from "@/data/companies";
import { parseDelimited } from "@/data/companies";

interface DetailCardPanelProps {
  company: CompanyFull;
}

type PanelKey = "skills" | "innovx" | "hiring" | null;

const cards = [
  {
    key: "skills" as const,
    title: "Skills & Learning",
    icon: BookOpen,
    getSummary: (c: CompanyFull) => {
      const stack = parseDelimited(c.tech_stack).slice(0, 4);
      return stack.length > 0 ? stack.join(", ") : "View required skills";
    },
  },
  {
    key: "innovx" as const,
    title: "InnovX & Impact",
    icon: Rocket,
    getSummary: (c: CompanyFull) => {
      const items = parseDelimited(c.innovation_roadmap).slice(0, 3);
      return items.length > 0 ? items.join(", ") : "View innovation details";
    },
  },
  {
    key: "hiring" as const,
    title: "Hiring Rounds",
    icon: Briefcase,
    getSummary: (c: CompanyFull) => {
      const roles = parseDelimited(c.hiring_velocity).slice(0, 3);
      return roles.length > 0 ? `${roles.length}+ open roles` : "View hiring details";
    },
  },
];

const dialogTitles: Record<Exclude<PanelKey, null>, string> = {
  skills: "Skills & Learning",
  innovx: "InnovX & Impact",
  hiring: "Hiring Rounds",
};

export default function DetailCardPanel({ company }: DetailCardPanelProps) {
  const [activePanel, setActivePanel] = useState<PanelKey>(null);

  return (
    <>
      <div className="flex flex-col gap-3">
        {cards.map((card) => (
          <button
            key={card.key}
            onClick={() => setActivePanel(card.key)}
            className="group text-left rounded-xl border border-border bg-card p-4 shadow-card transition-all hover:shadow-md hover:border-primary/30 hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/5 group-hover:bg-primary/10 transition-colors">
                <card.icon className="h-4 w-4 text-primary" />
              </div>
              <h4 className="text-sm font-semibold text-foreground">{card.title}</h4>
            </div>
            <p className="text-xs text-muted-foreground line-clamp-2 pl-11">
              {card.getSummary(company)}
            </p>
          </button>
        ))}
      </div>

      <Dialog open={activePanel !== null} onOpenChange={(open) => !open && setActivePanel(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{activePanel ? dialogTitles[activePanel] : ""}</DialogTitle>
          </DialogHeader>
          {activePanel === "skills" && <SkillsTab company={company} />}
          {activePanel === "innovx" && <InnovXTab company={company} />}
          {activePanel === "hiring" && <HiringRoundsTab company={company} />}
        </DialogContent>
      </Dialog>
    </>
  );
}

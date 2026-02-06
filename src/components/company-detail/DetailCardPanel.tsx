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
      <div className="flex flex-col gap-2">
        {cards.map((card) => (
          <button
            key={card.key}
            onClick={() => setActivePanel(card.key)}
            className="group text-left rounded-lg border border-border bg-secondary/50 px-3 py-2.5 transition-all hover:bg-secondary hover:border-primary/30"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/5 group-hover:bg-primary/10 transition-colors shrink-0">
                <card.icon className="h-3.5 w-3.5 text-primary" />
              </div>
              <h4 className="text-xs font-semibold text-foreground">{card.title}</h4>
            </div>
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

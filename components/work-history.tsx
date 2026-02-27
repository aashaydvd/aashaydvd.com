interface WorkItem {
  period: string
  role: string
  company: string
  description: string
}

const workHistory: WorkItem[] = [
  {
    period: "2025 — present",
    role: "Founder",
    company: "InstaLearn (Quantamania Technologies Pvt. Ltd.)",
    description:
      "InstaLearn aims to combine AI-driven microlearning with social learning, so training spreads through teams the way information spreads on WhatsApp.",
  },
  {
    period: "2025 — present",
    role: "Partner",
    company: "SkyForge System Solutions LLP",
    description:
      "An IT products and services company, with a focus on human-centric design based and AI-enabled enterprise transformation.",
  },
  {
    period: "2024 — 2025",
    role: "Founder, Computational Neuroscientist",
    company: "Maya-Connectomics",
    description:
      "Non-invasive Neuro-Wearables that track how your brain responds to how you live.",
  },
  {
    period: "2023-2025",
    role: "Co-Founder, CTO",
    company: "Thothica Pvt. Ltd.",
    description:
      "Ed-tech and language solutions for universities, publishers.",
  },
  {
    period: "2023-2024",
    role: "Research Fellow",
    company: "IIT Indore Drishti CPS Foundation",
    description:
      "R&D for commericial AI Digital Twin projects at IIT Indore",
  },
  {
    period: "2022-2023",
    role: "Deep Learning and ML Research",
    company: "Manupatra",
    description:
      "Built vectordbs and semantic search engines for scale to power RAG for Manupatra's legal database",
  },
  
]

export function WorkHistory() {
  return (
    <section aria-labelledby="work-heading">
      <h2
        id="work-heading"
        className="font-mono text-sm font-medium text-muted-foreground mb-4"
      >
        ## work
      </h2>

      <div className="flex flex-col gap-6">
        {workHistory.map((item) => (
          <div
            key={`${item.company}-${item.role}`}
            className="group flex flex-col gap-1"
          >
            <span className="font-mono text-xs text-muted-foreground">
              {item.period}
            </span>

            <div className="flex flex-col gap-0.5">
              <h3 className="text-sm font-medium text-foreground">
                {item.role}
                <span className="text-muted-foreground font-normal">
                  {" · "}
                  {item.company}
                </span>
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

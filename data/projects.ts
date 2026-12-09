// Projects shown in Work. The home always shows WORK_SLOTS cards: slots without a project show a Coming soon card.

export type Project = {
  slug: string;
  title: string;
  /** Small label above the title, after the slot number. */
  label: string;
  summary: string;
  tags: string[];
  /** True once the case-study page at /work/<slug> exists; until then the card is not a link. */
  hasCaseStudy: boolean;
};

export const WORK_SLOTS = 3;

export const projects: Project[] = [
  {
    slug: "ai-operations-platform",
    title: "AI Operations Platform",
    label: "AI platform · GFT",
    summary:
      "An internal platform for Managed Services teams: a Streamlit monolith migrated to FastAPI and LangGraph, intent routing across 10+ agents, RAG with Qdrant and tracing with Langfuse.",
    tags: ["LangGraph", "FastAPI", "Qdrant", "Langfuse"],
    hasCaseStudy: false,
  },
];

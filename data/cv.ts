// The CV, as text for the /cv page. Source: content/site-content.md (from the CV PDF, December 2026), with the title "AI Engineer".
// The downloadable PDF is public/alan-goncalves-cv.pdf: the same CV without the phone number.

export const CV_PDF = "/alan-goncalves-cv.pdf";

export const profile = [
  "AI Engineer with three years in backend and AI engineering. 5x AWS Certified.",
  "I design and build LLM applications, from agent workflows with LangGraph and RAG over internal knowledge to LLM tracing for cost and latency. I also work on TypeScript/NestJS APIs on AWS in a regulated environment, from releases to production observability.",
  "Degree in Applied Artificial Intelligence (PUCPR), currently doing a postgraduate program in AI and Data Science.",
];

export const skills = [
  "Python", "Large Language Models (LLMs)", "AI Agents", "LangGraph", "Retrieval-Augmented Generation (RAG)",
  "Vector Databases", "Qdrant", "Langfuse", "LLM Observability", "Machine Learning", "scikit-learn", "FastAPI",
  "REST APIs", "TypeScript", "Node.js", "NestJS", "React", "AWS (Lambda, ECS, API Gateway)", "Dynatrace", "SQL",
  "Git", "Docker", "Claude Code",
];

export type Job = {
  role: string;
  company: string;
  period: string;
  location: string;
  intro: string;
  highlights: string[];
};

export const experience: Job[] = [
  {
    role: "Backend & AI Engineer",
    company: "GFT Technologies",
    period: "05/2024 – Present",
    location: "Remote",
    intro:
      "Working across two fronts: an internal AI platform for GFT's Managed Services teams, and Open Insurance APIs for an insurance client.",
    highlights: [
      "Designed and built an internal AI operations platform used by GFT's Managed Services (AMS) teams, migrating a Streamlit monolith to a FastAPI + LangGraph architecture with a React chat frontend, with key design decisions documented as ADRs.",
      "Designed intent routing across 10+ specialized LangGraph agents and workflows, RAG over internal knowledge with Qdrant, and LLM tracing (tokens, cost, latency) with Langfuse, on Azure OpenAI; contributed to a multi-provider LLM layer.",
      "Built a chat interface that renders structured agent outputs (tables, reports, code, diagrams) inline, and implemented Azure AD (Entra ID) SSO.",
      "Work across Open Insurance APIs on TypeScript/NestJS and AWS, handling incidents, updating APIs and delivering releases under regulatory deadlines.",
      "Built a production Dynatrace observability dashboard for Open Insurance covering AWS services (ALB, NLB, Lambda, DynamoDB, DocumentDB, RDS), ECS health checks, synthetic monitors, and ~40 third-party APIs across two providers.",
    ],
  },
];

export type Course = { title: string; school: string; period: string; location: string };

export const education: Course[] = [
  {
    title: "Post-Graduate Specialization, AI and Data Science",
    school: "PUCPR, Pontifical Catholic University of Paraná",
    period: "05/2026 – Present",
    location: "Curitiba, Brazil",
  },
  {
    title: "Applied Artificial Intelligence (Undergraduate Degree)",
    school: "PUCPR, Pontifical Catholic University of Paraná",
    period: "01/2023 – 07/2025",
    location: "Curitiba, Brazil",
  },
];

export const languages = [
  { language: "English", level: "C1" },
  { language: "Portuguese", level: "Native" },
];

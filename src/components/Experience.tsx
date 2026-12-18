import { SectionTitle } from "./ui/SectionTitle";
import { SectionBackground } from "./ui/SectionBackground";
import { ExperienceCard } from "./ui/ExperienceCard";

const experiences = [
  {
    title: "Software Development Engineer Intern, AI Products",
    company: "TCG Digital",
    period: "May 2026 - July 2026",
    description: `Built an AI Control Tower prototype for supply-chain operations: a LangGraph agent that classifies a KPI breach and proposes three scored recovery plans, then executes the chosen one a single tool call at a time, pausing before every step with interrupt_before and a SQLite checkpointer so an operator approves each write.
Execution runs through decoupled FastMCP servers over stdio, each tool tagged with a mutates flag that the code enforces, so the read-only assistant cannot change anything.
Separately, built a retrieval evaluation harness for the SOP and contract documents: structure-aware chunking, dense retrieval with BM25 and reciprocal rank fusion, a cross-encoder reranker, and recall@k, precision@k and MRR scored against a labelled set.
Also built an enterprise research engine that plans a report, writes its sections in parallel and cites every claim to a source or a document page.`,
    skills: ["LangGraph", "LangChain", "FastMCP", "Gemini", "RAG", "FastAPI", "Python"],
  },

  {
    title: "Founding Full-Stack Engineer",
    company: "Crack NCET",
    period: "August 2025 - April 2026",
    description: `Built the computer-based test engine: sectioned papers, server-side timing and automatic submission at the deadline.
Answers save on the device and sync in the background, so a dropped connection does not cost the student progress.
Razorpay payments confirmed by webhook, session-based login on one device, and dashboards for four roles.
Teachers upload questions as Markdown, and Gemini translates them to Hindi with maths and diagrams protected.
Large lecture videos upload in parts to object storage and stream as HLS after an external transcoder converts them.`,
    skills: ["Next.js", "TypeScript", "PostgreSQL", "Razorpay", "Gemini API", "Vercel"],
  },
];

export function Experience() {
  return (
    <SectionBackground>
      <section id="experience">
        <div className="container mx-auto px-8">
          <SectionTitle subtitle="Two roles: AI products at TCG Digital, and the founding engineering seat at Crack NCET">Experience</SectionTitle>
          <div className="relative border-l-2 border-blue-600 dark:border-blue-500 max-w-5xl mx-auto space-y-10">
            {experiences.map((exp, index) => (
              <ExperienceCard key={index} {...exp} />
            ))}
          </div>
        </div>
      </section>
    </SectionBackground>
  );
}
import { User2, Code2, Lightbulb } from "lucide-react";
import { GoGoal } from "react-icons/go";
import { SectionTitle } from "./ui/SectionTitle";
import { SectionBackground } from "./ui/SectionBackground";

const aboutSections = [
  {
    icon: User2,
    title: "What I Work On",
    description: [
      "Agents that are allowed to propose but not to act: the model gets propose-only tools, and a write needs a human click.",
      "Retrieval that is measured, not assumed: recall@k, precision@k and MRR against a labelled set.",
      "Backends where correctness matters: money in a balance matrix, a test engine that submits on time.",
    ],
    color: "bg-blue-600",
  },
  {
    icon: Code2,
    title: "How I Build",
    description: [
      "Read the failure mode first. Most agent bugs are a missing guard, not a missing prompt.",
      "Keep the state machine in code: the model picks the words, Python or TypeScript picks the transition.",
      "Write the test that would have caught it, then commit.",
    ],
    color: "bg-purple-600",
  },
  {
    icon: GoGoal,
    title: "What I Am Looking For",
    description: [
      "AI engineer or backend roles where the system has to work, not just demo.",
      "Teams shipping LLM features with real users and real consequences.",
      "Work where I can own a component end to end, from schema to deploy.",
    ],
    color: "bg-green-600",
  },
  {
    icon: Lightbulb,
    title: "Outside Work",
    description: [
      "Codeforces Expert, peak 1614. LeetCode Knight, peak 1968, 600+ problems solved.",
      "Reliance Foundation Scholar 2023, selected from 58,000+ applicants.",
      "Usually reading about systems I have no reason to need yet.",
    ],
    color: "bg-orange-600",
  },
];

export function About() {
  return (
    <SectionBackground>
      <section id="about">
        <div className="container mx-auto px-6">
          <SectionTitle subtitle="Final-year at IIT Kharagpur, building AI applications and the backend systems behind them">About Me</SectionTitle>

          {/* Introduction */}
          <div className="max-w-5xl mx-auto mb-10 text-center">
            {/* <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I'm a final-year <span className="text-blue-600 font-semibold">B.S. (Hons.) Chemistry</span> student at IIT Kharagpur, with a micro-specialisation in AI and Applications. Most of what I build sits between a model and a real system: an agent that has to be stopped before it writes, a retrieval pipeline that has to be measured, a ledger that has to stay correct when two people edit it at once.

              I interned at TCG Digital on AI products, where I built a supply-chain control tower agent with step-by-step human approval, and a retrieval evaluation harness for the SOP and contract documents. Before that I was the founding full-stack engineer at Crack NCET, building the exam engine, the payments and the video pipeline.

              My own projects are TripMate, an AI trip planner whose assistant can propose ledger changes but never commit them, MockMate AI, an interviewer that runs your code and grills you on your own resume, Smart Mess, which is in daily use at Patel Hall, and a Redis-like key-value store in C++17.

              I'm looking for AI engineer and backend roles. The resume is one click away and the code is on GitHub.
            </p> */}
            <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
I'm a final-year <span className="text-blue-600 font-semibold">B.S. (Hons.) Chemistry</span> student at IIT Kharagpur, with a micro-specialisation in AI and Applications. Most of what I build sits between a model and a real system: an agent that has to be stopped before it writes, a retrieval pipeline that has to be measured, a ledger that has to stay correct when two people edit it at once.
</p>

<p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
I interned at TCG Digital on AI products, where I built a supply-chain control tower agent with step-by-step human approval, and a retrieval evaluation harness for the SOP and contract documents. Before that I was the founding full-stack engineer at Crack NCET, building the exam engine, the payments and the video pipeline.
</p>

<p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
My own projects are TripMate, an AI trip planner whose assistant can propose ledger changes but never commit them, MockMate AI, an interviewer that runs your code and grills you on your own resume, Smart Mess, which is in daily use at Patel Hall, and a Redis-like key-value store in C++17.
</p>

<p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
I'm looking for AI engineer and backend roles. The resume is one click away and the code is on GitHub.
</p>
            {/* <div className="mt-6 flex justify-center">
              <span className="text-sm sm:text-base inline-block bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 px-4 py-2 rounded-lg shadow">
                🔗 Resume, GitHub and LinkedIn are in the header and the footer
              </span>
            </div> */}
          </div>

          {/* About Section Cards */}
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {aboutSections.map(({ icon: Icon, title, description, color }) => (
              <div key={title} className="relative group">
                {/* Background Effect */}
                <div className={`absolute inset-0 ${color} rounded-xl blur-xl opacity-20 group-hover:opacity-60 transition-opacity duration-300 pointer-events-none`} />

                {/* Card Content */}
                <div className="relative bg-white dark:bg-gray-900 p-6 border border-gray-200 dark:border-gray-700 rounded-xl shadow-md hover:shadow-lg transition-transform duration-300 transform hover:-translate-y-1">
                  <div className="flex items-center mb-4 space-x-4">
                    {/* Icon */}
                    <div className={`p-3 ${color} rounded-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">{title}</h3>
                  </div>
                  <ul className="text-sm sm:text-base list-disc pl-6 text-gray-600 dark:text-gray-300 space-y-1">
                    {description.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SectionBackground>
  );
}
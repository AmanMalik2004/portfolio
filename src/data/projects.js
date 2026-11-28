// `name` + `kind` are what the index shows; `art` picks the little drawing in components/ProjectArt.jsx.
export const projects = [
  {
    name: "Nexus",
    kind: "autonomous coding agent",
    art: "loop",
    summary:
      "An autonomous coding agent that understands codebases, plans multi-step tasks, edits files, runs shell commands, and verifies its own changes before it calls a task done. Semantic code search, repository indexing, persistent memory, parallel subagents, Git checkpoint/rollback, and a web IDE that replays real benchmark runs.",
    metric: "Live web IDE",
    stack: ["Python", "Claude / OpenAI / Gemini", "FastAPI", "Next.js", "Semantic search", "VS Code extension"],
    github: "https://github.com/AmanMalik2004/Nexus",
    demo: "https://amanmalik2004.github.io/Nexus/",
  },
  {
    name: "Tollgate",
    kind: "cost-aware RAG gateway",
    art: "gate",
    summary:
      "A gateway in front of RAG that serves repeat questions from an LLM-verified semantic cache, routes the rest to a small or large model by complexity, isolates tenants, and tracks cost and latency per request. Similarity-only caching served wrong answers on near-miss questions, so I added a verification stage.",
    metric: "68% lower LLM spend",
    stack: ["Python", "FastAPI", "ChromaDB", "Sentence-Transformers", "Groq", "Streamlit"],
    github: "https://github.com/AmanMalik2004/tollgate",
  },
  {
    name: "ResumeLens",
    kind: "AI resume analyzer",
    art: "lens",
    summary:
      "Compares a resume against a job description and returns a match score, matched and missing skills, experience gaps, and specific fixes. Gemini returns Pydantic-validated JSON, so the UI renders it with no text parsing.",
    metric: "Structured output",
    stack: ["React", "FastAPI", "Gemini API", "Pydantic", "Python"],
    github: "https://github.com/AmanMalik2004/ResumeLens",
    demo: "https://resume-analyzer-er-ten.vercel.app",
  },
  {
    name: "LingoBridge",
    kind: "200-language translator",
    art: "bridge",
    summary:
      "Translation across 200+ languages using Meta NLLB-200 through Hugging Face Transformers, with model caching for fast inference behind a Streamlit interface.",
    metric: "200+ languages",
    stack: ["Hugging Face", "NLLB-200", "Streamlit", "Python"],
    github: "https://github.com/AmanMalik2004/LingoBridge",
  },
  {
    name: "GridPilot",
    kind: "Q-learning navigation agent",
    art: "grid",
    summary:
      "Q-Learning agent built from scratch in NumPy (epsilon-greedy exploration, Bellman updates, reward shaping) with a Tkinter GUI that visualizes training, learned policies, and Q-value heatmaps.",
    metric: "Q-Learning",
    stack: ["Python", "NumPy", "Q-Learning", "Tkinter"],
    github: "https://github.com/AmanMalik2004/GridPilot",
  },
  {
    name: "Equilibra",
    kind: "ML load balancer",
    art: "fan",
    summary: "A load balancer that uses ML to route traffic intelligently rather than relying on static rules.",
    metric: "Systems + ML",
    stack: ["Python", "ML"],
    github: "https://github.com/AmanMalik2004/Equilibra",
  },
  // Parked for now:
  // { name: "Document Q&A", kind: "RAG assistant", github: "https://github.com/AmanMalik2004/document-qa-assistant" }
  // { name: "Face Emotion Detection", kind: "CNN on FER2013, 67.6% test acc", github: "https://github.com/AmanMalik2004/Face-Emotion-Detection" }
];

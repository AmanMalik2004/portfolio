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
      "A gateway in front of RAG that reuses answers from a semantic cache and routes the rest to a small or large model. Similarity alone served wrong answers to near-miss questions, so a reused answer must pass a rule-based guard and an LLM check: 0 wrong answers on 19 trap questions with real models. Per-tenant API keys and budgets, an OpenAI-compatible API, and a live UI that prints a cost receipt for every request.",
    metric: "0 wrong cache hits",
    stack: ["Python", "FastAPI", "SQLite FTS5", "Sentence-Transformers", "Groq", "JavaScript"],
    github: "https://github.com/AmanMalik2004/Tollgate",
    demo: "https://amanmalik2004.github.io/Tollgate/",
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
    name: "TerraVision",
    kind: "satellite land-cover classifier",
    art: "tiles",
    summary:
      "Classifies Sentinel-2 satellite tiles into ten land-cover types. I trained a small CNN from scratch and compared it with fine-tuned ResNet18 and Vision Transformer models on 4,050 held-out tiles. Retraining the same network with augmentation and a better schedule took it from 80.4% to 96.0% test accuracy, level with the transformer at 1/200th of its size, and temperature scaling made its confidence trustworthy. It runs in the browser with ONNX Runtime Web, including a view of which parts of the tile it relied on.",
    metric: "80% → 96% accuracy",
    stack: ["PyTorch", "CNN", "ResNet18 / ViT", "ONNX Runtime Web", "Python"],
    github: "https://github.com/AmanMalik2004/TerraVision",
    demo: "https://amanmalik2004.github.io/TerraVision/",
  },
  {
    name: "GridPilot",
    kind: "reinforcement learning agents",
    art: "grid",
    summary:
      "Five tabular RL agents written from scratch (Q-learning, SARSA, Expected SARSA, Double Q, Dyna-Q), each checked against the true optimum from BFS and value iteration. Potential-based reward shaping cut the episodes needed to find the shortest route from 30 to 10, and exact solving showed the original distance-penalty reward made never arriving optimal on 8 of 220 mazes. The cockpit UI runs the same Python in the browser.",
    metric: "Live in-browser demo",
    stack: ["Python", "NumPy", "Reinforcement learning", "Pyodide", "Canvas"],
    github: "https://github.com/AmanMalik2004/GridPilot",
    demo: "https://amanmalik2004.github.io/GridPilot/",
  },
  {
    name: "Equilibra",
    kind: "load-balancing simulator",
    art: "fan",
    summary:
      "A discrete-event simulator that runs eight load-balancing strategies, from round robin to Peak EWMA, on identical traffic. Its learned router fits an online model per server (recursive least squares, from scratch in NumPy) to infer each server's speed from latency alone: 22% lower p95 latency than least connections on a mixed fleet over 20 seeds. It ties elsewhere and loses on heavy-tailed requests. Replayed on a mixing-desk console in the browser.",
    metric: "22% lower p95 latency",
    stack: ["Python", "NumPy", "Online learning", "Simulation", "Pyodide"],
    github: "https://github.com/AmanMalik2004/Equilibra",
    demo: "https://amanmalik2004.github.io/Equilibra/",
  },
  // Parked for now:
  // { name: "LingoBridge", kind: "offline translator (NLLB-200)", github: "https://github.com/AmanMalik2004/LingoBridge" }
  // { name: "Document Q&A", kind: "RAG assistant", github: "https://github.com/AmanMalik2004/document-qa-assistant" }
  // { name: "Face Emotion Detection", kind: "CNN on FER2013, 67.6% test acc", github: "https://github.com/AmanMalik2004/Face-Emotion-Detection" }
];

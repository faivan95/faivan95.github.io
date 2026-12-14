// Thesis and selected projects (from the CV). Each card links to its repo.
export const thesisProjects = [
  {
    title: 'Scalable Python Toolkit for Locally-Hosted LLMs',
    type: "Master's Thesis",
    domain: 'Applied AI · LLMs · MLOps',
    description:
      'A scalable Python toolkit for running large language models locally, combining LangChain-based retrieval-augmented generation with CUDA GPU acceleration and containerized Docker pipelines. The toolkit achieved 80% user retention after evaluation.',
    functions: [
      'Runs LLMs on local hardware instead of a hosted API.',
      'Retrieval-augmented generation (RAG) built on LangChain.',
      'CUDA GPU acceleration for inference.',
      'Containerized Docker pipelines for reproducible deployment.',
      'Evaluated with users — 80% retention post-evaluation.',
    ],
    links: [],
    tags: ['Python', 'LangChain', 'RAG', 'CUDA', 'Docker'],
  },
  {
    title: 'FinTech Agent Engine',
    type: 'Project',
    domain: 'Agentic AI · Multi-Agent Systems',
    description:
      'A Docker-containerized multi-agent AI system built with LangGraph, with a Human-in-the-Loop Streamlit UI, PostgreSQL state checkpointing and deterministic prompt sandboxing.',
    functions: [
      'Multi-agent orchestration with LangGraph.',
      'Human-in-the-Loop review through a Streamlit UI.',
      'Agent state checkpointed in PostgreSQL (pgvector).',
      'Deterministic prompt sandboxing.',
      'Traced and evaluated with LangSmith.',
    ],
    links: [{ label: 'GitHub Source', url: 'https://github.com/faivan95/Fintech-Agent-Engine' }],
    tags: ['Python', 'LangGraph', 'LangChain', 'LangSmith', 'PostgreSQL', 'Docker', 'Streamlit'],
  },
  {
    title: 'RAG-Pipeline Microservice',
    type: 'Project',
    domain: 'Applied AI · Retrieval',
    description:
      'A containerized Retrieval-Augmented Generation microservice using hybrid retrieval and chunking optimization, improving answer relevance by 12%.',
    functions: [
      'Hybrid retrieval over a FAISS vector index.',
      'Chunking optimization for better context.',
      'Runs DeepSeek-R1 8B with CUDA acceleration.',
      'Packaged as a Docker microservice.',
      '+12% answer relevance.',
    ],
    links: [{ label: 'GitHub Source', url: 'https://github.com/faivan95/RAG-Pipeline' }],
    tags: ['Python', 'LangChain', 'FAISS', 'DeepSeek-R1', 'Docker', 'CUDA'],
  },
  {
    title: 'Walking-Isochrones (Munich Geospatial)',
    type: 'Project',
    domain: 'Geospatial Analytics',
    description:
      'A local geospatial analytics tool that visualizes pedestrian reachability across Munich street networks in under 20 seconds.',
    functions: [
      'Loads Munich street networks with OSMnx.',
      'Computes walking isochrones with GeoPandas.',
      'Renders maps with Matplotlib and Contextily basemaps.',
      'Results in under 20 seconds on a local machine.',
    ],
    links: [{ label: 'GitHub Source', url: 'https://github.com/faivan95/Walking-Isochrones' }],
    tags: ['Python', 'OSMnx', 'GeoPandas', 'Matplotlib', 'Contextily'],
  },
  {
    title: 'BookWorm (.NET Full-Stack)',
    type: 'Project',
    domain: 'Full-Stack Web',
    description:
      'A full-stack C# ASP.NET MVC web application backed by Entity Framework for document management, user authentication, reading, commenting and bookmarking.',
    functions: [
      'Document management.',
      'User authentication.',
      'Reading, commenting and bookmarking.',
      'Data layer built on Entity Framework and SQL.',
    ],
    links: [{ label: 'GitHub Source', url: 'https://github.com/faivan95/BookWorm' }],
    tags: ['C#', 'ASP.NET MVC', 'Entity Framework', 'SQL'],
  },
  {
    title: 'Matrix-Template-Cpp',
    type: 'Project',
    domain: 'Systems Programming',
    description:
      'A generic C++17 matrix library supporting numeric and string types via templates, achieving up to 30% faster matrix computations than standard STL equivalents.',
    functions: [
      'Generic matrix type built on C++17 templates.',
      'Supports numeric and string element types.',
      'Up to 30% faster than STL equivalents.',
      'Built with CMake and Visual Studio.',
    ],
    links: [{ label: 'GitHub Source', url: 'https://github.com/faivan95/Matrix_Template_Cpp' }],
    tags: ['C++17', 'Templates', 'CMake'],
  },
];

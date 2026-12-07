export type VerticalSlug = 'sde' | 'esp' | 'ai-ml' | 'creatives'
export type VerticalPath = `/${VerticalSlug}`

export interface VerticalProject {
  title: string
  summary: string
  tag: string
}

export interface VerticalCardData {
  id: VerticalSlug
  number: string
  title: string
  to: VerticalPath
  ctaLabel: string
  items: [string, string, string, string, string]
  heroLine: string
  featuredProjects: VerticalProject[]
}

export const verticalCards: VerticalCardData[] = [
  {
    id: 'sde',
    number: '01',
    title: 'SDE',
    to: '/sde',
    ctaLabel: 'Open SDE projects',
    items: [
      'Full-stack web',
      'Systems in C++',
      'API design',
      'Testing',
      'Deployment',
    ],
    heroLine:
      'Production-ready web apps, backend services, and open-source tools built for real-world impact.',
    featuredProjects: [
      {
        title: 'Club Event & Registration Platform',
        summary:
          'Full-stack TypeScript frontend paired with an Express and MongoDB registration API.',
        tag: 'Full-stack',
      },
      {
        title: 'Low-Latency Task Scheduler',
        summary:
          'Concurrent worker queue and memory-safe scheduling primitives written in modern C++.',
        tag: 'Systems C++',
      },
      {
        title: 'API Gateway & Test Harness',
        summary:
          'Schema-validated REST endpoints with automated integration checks and CI deployment.',
        tag: 'API & DevOps',
      },
    ],
  },
  {
    id: 'esp',
    number: '02',
    title: 'ESP',
    to: '/esp',
    ctaLabel: 'Open ESP projects',
    items: [
      'Environment',
      'Society',
      'Planet & ESG',
      'Impact audits',
      'Policy & strategy',
    ],
    heroLine:
      'Environment, Society & Planet — researching ESG frameworks, sustainability strategy, and measurable campus impact.',
    featuredProjects: [
      {
        title: 'Campus Energy & Carbon Audit',
        summary:
          'Tracking hostel electricity patterns and modeling actionable conservation targets across campus.',
        tag: 'Environment',
      },
      {
        title: 'Circular E-Waste Initiative',
        summary:
          'Student-led collection, sorting, and responsible recycling drives across residential blocks.',
        tag: 'Planet',
      },
      {
        title: 'ESG Case Studies & Impact Reports',
        summary:
          'Structured sustainability assessments balancing economic, social, and environmental outcomes.',
        tag: 'Society & ESG',
      },
    ],
  },
  {
    id: 'ai-ml',
    number: '03',
    title: 'AI / ML',
    to: '/ai-ml',
    ctaLabel: 'Open AI/ML projects',
    items: [
      'Agentic systems',
      'LangGraph',
      'RAG pipelines',
      'LLM apps',
      'Evaluation',
    ],
    heroLine:
      'Stateful agent workflows, retrieval pipelines, and rigorous evaluation harnesses for applied AI.',
    featuredProjects: [
      {
        title: 'Multi-Step Research Agent',
        summary:
          'Stateful LangGraph workflow coordinating tool calls, retries, and structured synthesis.',
        tag: 'Agentic Systems',
      },
      {
        title: 'Hybrid Document RAG Engine',
        summary:
          'Semantic and keyword retrieval pipeline with citation grounding and latency tracking.',
        tag: 'RAG Pipeline',
      },
      {
        title: 'Automated LLM Eval Suite',
        summary:
          'Regression benchmarks measuring accuracy, hallucination rate, and prompt robustness.',
        tag: 'Evaluation',
      },
    ],
  },
  {
    id: 'creatives',
    number: '04',
    title: 'Creatives',
    to: '/creatives',
    ctaLabel: 'Open creative work',
    items: [
      'Branding',
      'UI / UX',
      'Graphics',
      'Motion',
      'Illustration',
    ],
    heroLine:
      'Visual identity systems, interactive interfaces, and motion pieces crafted with clarity.',
    featuredProjects: [
      {
        title: 'Event Identity & Poster System',
        summary:
          'Cohesive typography, color direction, and print-to-social templates for flagship events.',
        tag: 'Branding',
      },
      {
        title: 'Interactive Web Storytelling',
        summary:
          'High-contrast editorial layouts, micro-interactions, and responsive design systems.',
        tag: 'UI / UX',
      },
      {
        title: 'Motion & Vector Artwork',
        summary:
          'Custom SVG compositions, animated reveals, and promotional visual assets.',
        tag: 'Motion & Graphics',
      },
    ],
  },
]

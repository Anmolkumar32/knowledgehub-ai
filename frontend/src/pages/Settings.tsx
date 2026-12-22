
import {
  Settings as SettingsIcon,
  Bot,
  Database,
  Layers3,
  Cpu,
  HardDrive,
  CheckCircle2,
  Info,
} from 'lucide-react'

function Settings() {
  const sections = [
    {
      title: 'Application',
      description: 'General information about KnowledgeHub AI.',
      icon: SettingsIcon,
      items: [
        { label: 'Application Name', value: 'KnowledgeHub AI' },
        { label: 'Environment', value: 'Local Development' },
        { label: 'Backend', value: 'FastAPI' },
        { label: 'Frontend', value: 'React + TypeScript' },
      ],
    },
    {
      title: 'AI Configuration',
      description: 'Local language model and embedding configuration.',
      icon: Bot,
      items: [
        { label: 'LLM Provider', value: 'Ollama' },
        { label: 'Language Model', value: 'Qwen 2.5 0.5B' },
        {
          label: 'Embedding Model',
          value: 'all-MiniLM-L6-v2',
        },
        { label: 'Embedding Dimensions', value: '384' },
      ],
    },
    {
      title: 'RAG Configuration',
      description: 'Document processing and retrieval settings.',
      icon: Layers3,
      items: [
        { label: 'Chunk Size', value: '1000 characters' },
        { label: 'Chunk Overlap', value: '200 characters' },
        { label: 'Retrieval Limit', value: '5 chunks' },
        { label: 'Similarity Metric', value: 'Cosine Similarity' },
      ],
    },
    {
      title: 'Database & Storage',
      description: 'Services used to store documents and embeddings.',
      icon: Database,
      items: [
        { label: 'Primary Database', value: 'PostgreSQL 17' },
        { label: 'Vector Database', value: 'Qdrant' },
        { label: 'Vector Database Port', value: '6333' },
        { label: 'File Storage', value: 'Local Storage' },
      ],
    },
  ]

  const services = [
    { name: 'FastAPI Backend', detail: 'Port 8000' },
    { name: 'PostgreSQL', detail: 'Port 5432' },
    { name: 'Qdrant', detail: 'Port 6333' },
    { name: 'Ollama', detail: 'Port 11434' },
    { name: 'React Frontend', detail: 'Port 5173' },
  ]

  return (
    <div className="space-y-8 text-white">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="mt-2 text-slate-400">
          Application configuration and system information.
        </p>
      </div>

      <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-5">
        <div className="flex items-start gap-3">
          <Info className="mt-1 text-blue-400" size={21} />
          <div>
            <h2 className="font-semibold text-blue-300">
              Local AI Environment
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-400">
              KnowledgeHub AI runs using locally hosted AI models and
              databases. Your documents and AI processing remain within
              your local development environment.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {sections.map((section) => {
          const Icon = section.icon

          return (
            <div
              key={section.title}
              className="rounded-xl border border-slate-800 bg-slate-900 p-6"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-lg bg-blue-500/10 p-3">
                  <Icon className="text-blue-400" size={22} />
                </div>

                <div>
                  <h2 className="font-semibold">{section.title}</h2>
                  <p className="mt-1 text-xs text-slate-400">
                    {section.description}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {section.items.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-1 border-b border-slate-800 pb-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="text-sm text-slate-400">
                      {item.label}
                    </span>
                    <span className="text-sm font-medium text-slate-200">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-lg bg-emerald-500/10 p-3">
            <Cpu className="text-emerald-400" size={22} />
          </div>

          <div>
            <h2 className="font-semibold">System Components</h2>
            <p className="mt-1 text-xs text-slate-400">
              Local services used by the application.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {services.map((service) => (
            <div
              key={service.name}
              className="flex items-center justify-between rounded-lg bg-slate-950/60 p-4"
            >
              <div className="flex items-center gap-3">
                <HardDrive size={18} className="text-slate-400" />
                <span className="text-sm font-medium">
                  {service.name}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-400" />
                <span className="text-xs text-slate-400">
                  {service.detail}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-slate-500">
          Service indicators show configured endpoints, not live
          connection health.
        </p>
      </div>

      <div className="border-t border-slate-800 pt-5 text-center">
        <p className="text-sm text-slate-500">
          KnowledgeHub AI · Local Document Intelligence Platform
        </p>
      </div>
    </div>
  )
}

export default Settings


import { useCallback, useEffect, useState } from 'react'
import { FileText } from 'lucide-react'
import UploadDocument from './UploadDocument'
import { getDocuments } from '../services/api'
import type { Document } from '../types/document'

function Dashboard() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadDocuments = useCallback(async () => {
    try {
      setError('')
      const data = await getDocuments()
      setDocuments(data)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadDocuments()
  }, [loadDocuments])

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          Dashboard
        </h1>
        <p className="mt-2 text-slate-400">
          Welcome back! Here's your knowledge overview.
        </p>
      </div>

      {/* Upload Document */}
      <UploadDocument onUploadSuccess={loadDocuments} />

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

        <div className="rounded-xl bg-slate-900 p-6">
          <p className="text-slate-400">Total Documents</p>
          <h2 className="mt-3 text-3xl font-bold text-white">
            {loading ? '...' : documents.length}
          </h2>
        </div>

        <div className="rounded-xl bg-slate-900 p-6">
          <p className="text-slate-400">Processed Documents</p>
          <h2 className="mt-3 text-3xl font-bold text-green-400">
            {loading
              ? '...'
              : documents.filter(
                  (doc) => doc.status === 'completed'
                ).length}
          </h2>
        </div>

        <div className="rounded-xl bg-slate-900 p-6">
          <p className="text-slate-400">
            AI Questions Asked (Coming Soon)
          </p>
          <h2 className="mt-3 text-3xl font-bold text-blue-400">
            0
          </h2>
        </div>

      </div>

      {/* Recent Documents */}
      <div className="rounded-xl bg-slate-900 p-6">

        <h2 className="text-xl font-semibold text-white">
          Recent Documents
        </h2>

        {loading && (
          <p className="mt-4 text-slate-400">
            Loading documents...
          </p>
        )}

        {error && (
          <p className="mt-4 text-red-400">{error}</p>
        )}

        {!loading && !error && documents.length === 0 && (
          <p className="mt-4 text-slate-400">
            No documents uploaded yet.
          </p>
        )}

        {!loading && !error && documents.length > 0 && (
          <div className="mt-5 space-y-3">

            {documents.slice(0, 5).map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between rounded-lg bg-slate-800 p-4"
              >
                <div className="flex items-center gap-3">

                  <FileText
                    className="text-blue-400"
                    size={22}
                  />

                  <div>
                    <p className="font-medium text-white">
                      {doc.title}
                    </p>

                    <p className="text-sm text-slate-400">
                      Document ID: {doc.id}
                    </p>
                  </div>

                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    doc.status === 'completed'
                      ? 'bg-green-500/10 text-green-400'
                      : doc.status === 'failed'
                      ? 'bg-red-500/10 text-red-400'
                      : 'bg-yellow-500/10 text-yellow-400'
                  }`}
                >
                  {doc.status}
                </span>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  )
}

export default Dashboard

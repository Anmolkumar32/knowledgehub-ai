
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  FileText,
  Search,
  RefreshCw,
  Trash2,
  Files,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react'

import { getDocuments, deleteDocument } from '../services/api'
import UploadDocument from '../components/UploadDocument'
import type { Document } from '../types/document'

function Documents() {
  const [documents, setDocuments] = useState<Document[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const loadDocuments = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const data = await getDocuments()
      setDocuments(data)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load documents'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadDocuments()
  }, [loadDocuments])

  const filteredDocuments = useMemo(() => {
    return documents.filter((document) =>
      document.title.toLowerCase().includes(search.toLowerCase())
    )
  }, [documents, search])

  const handleDelete = async (document: Document) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${document.title}"?`
    )

    if (!confirmed) return

    try {
      setDeletingId(document.id)
      setError('')
      await deleteDocument(document.id)
      setDocuments((current) =>
        current.filter((item) => item.id !== document.id)
      )
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to delete document'
      )
    } finally {
      setDeletingId(null)
    }
  }

  const completedCount = documents.filter(
    (document) => document.status === 'completed'
  ).length

  const processingCount = documents.filter(
    (document) => document.status === 'processing' ||
      document.status === 'pending'
  ).length

  const failedCount = documents.filter(
    (document) => document.status === 'failed'
  ).length

  const getStatusStyle = (status: Document['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-500/10 text-emerald-400'
      case 'processing':
      case 'pending':
        return 'bg-amber-500/10 text-amber-400'
      case 'failed':
        return 'bg-red-500/10 text-red-400'
      default:
        return 'bg-slate-700 text-slate-300'
    }
  }

  return (
    <div className="space-y-8 text-white">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Documents</h1>
          <p className="mt-2 text-slate-400">
            Manage your uploaded documents and their processing status.
          </p>
        </div>

        <button
          onClick={() => void loadDocuments()}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 disabled:opacity-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">Total Documents</p>
            <Files className="text-blue-400" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold">{documents.length}</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">Completed</p>
            <CheckCircle2 className="text-emerald-400" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold">{completedCount}</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">Processing / Failed</p>
            <Clock className="text-amber-400" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold">
            {processingCount + failedCount}
          </p>
        </div>
      </div>

      <UploadDocument onUploadSuccess={loadDocuments} />

      <div className="rounded-xl border border-slate-800 bg-slate-900">
        <div className="flex flex-col gap-4 border-b border-slate-800 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">All Documents</h2>
            <p className="mt-1 text-sm text-slate-400">
              {filteredDocuments.length} document(s) found
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search documents..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
            />
          </div>
        </div>

        {error && (
          <div className="m-5 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {loading ? (
          <div className="p-12 text-center text-slate-400">
            Loading documents...
          </div>
        ) : filteredDocuments.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="mx-auto mb-3 text-slate-600" size={36} />
            <p className="font-medium text-slate-300">
              {search ? 'No matching documents found' : 'No documents uploaded yet'}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Upload a document to get started.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-950/60 text-slate-400">
                <tr>
                  <th className="px-5 py-4 font-medium">Document</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 text-right font-medium">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-800">
                {filteredDocuments.map((document) => (
                  <tr
                    key={document.id}
                    className="transition hover:bg-slate-800/40"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-blue-500/10 p-2">
                          <FileText className="text-blue-400" size={20} />
                        </div>
                        <div>
                          <p className="font-medium text-slate-200">
                            {document.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            Document #{document.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getStatusStyle(document.status)}`}
                      >
                        {document.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => void handleDelete(document)}
                        disabled={deletingId === document.id}
                        title="Delete document"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Documents

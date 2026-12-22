import { useState } from 'react'
import { UploadCloud, FileText, X } from 'lucide-react'
import { uploadDocument } from '../services/api'

interface UploadDocumentProps {
  onUploadSuccess: () => void
}

function UploadDocument({ onUploadSuccess }: UploadDocumentProps) {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0]

    setMessage('')
    setError('')

    if (selectedFile) {
      setFile(selectedFile)
    }
  }

  function removeFile() {
    setFile(null)
    setMessage('')
    setError('')
  }

  async function handleUpload() {
    if (!file) return

    setLoading(true)
    setMessage('')
    setError('')

    try {
      const response = await uploadDocument(file)

      setMessage(response.message || 'Upload successful!')
      setFile(null)
      setMessage(response.message || 'Upload successful!')
    setFile(null)
    onUploadSuccess()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Upload failed'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-xl bg-slate-900 p-6">
      <h2 className="mb-5 text-xl font-semibold text-white">
        Upload Document
      </h2>

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-700 p-10 text-center hover:border-blue-500">

        <UploadCloud size={40} className="mb-4 text-blue-400" />

        <p className="font-medium text-white">
          Click to select a document
        </p>

        <p className="mt-2 text-sm text-slate-400">
          PDF or DOCX files supported
        </p>

        <input
          type="file"
          accept=".pdf,.docx"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>

      {file && (
        <div className="mt-5 flex items-center justify-between rounded-lg bg-slate-800 p-4">

          <div className="flex items-center gap-3">
            <FileText className="text-blue-400" />

            <div>
              <p className="text-sm font-medium text-white">
                {file.name}
              </p>

              <p className="text-xs text-slate-400">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>

          <button
            onClick={removeFile}
            disabled={loading}
            className="text-slate-400 hover:text-red-400 disabled:opacity-50"
          >
            <X size={20} />
          </button>

        </div>
      )}

      {file && (
        <button
          onClick={handleUpload}
          disabled={loading}
          className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? 'Uploading...' : 'Upload Document'}
        </button>
      )}

      {message && (
        <p className="mt-4 text-sm text-green-400">
          {message}
        </p>
      )}

      {error && (
        <p className="mt-4 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

export default UploadDocument